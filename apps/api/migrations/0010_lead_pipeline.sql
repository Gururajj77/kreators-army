-- (lead pipeline, founder answer 24) Enquiries move through stages: new, contacted, qualified, trial, won, lost, spam, test.
-- Additive only, like 0009: an older Worker keeps working on this schema (its INSERTs get the defaults), so the founder applies this
-- BEFORE deploying the Worker that reads it.
--
-- Why a new `stage` column and not a wider `status`: status has its own CHECK (new, contacted, archived) from 0005, and widening it needs a
-- table rebuild. The API keeps status in step with the stage (packages/shared leadStatusFor: new -> new; contacted, qualified, trial ->
-- contacted; won, lost, spam, test -> archived), so `pnpm leads --status` and a rolled-back Worker still read a sensible inbox.
--
-- Old rows: new -> new, contacted -> contacted, archived -> 'archived'. The old Archive meant "done with it": it could have been a client,
-- a no or spam, and we can't tell which. Mapping it to Lost would invent an outcome, so 'archived' stays as one extra stage the admin shows
-- (and lets the founder move on from) but never offers again.
ALTER TABLE leads ADD COLUMN stage TEXT NOT NULL DEFAULT 'new'
  CHECK (stage IN ('new', 'contacted', 'qualified', 'trial', 'won', 'lost', 'spam', 'test', 'archived'));
-- When the enquiry first moved from New into contacted, qualified, trial, won or lost. Set once by the API; spam and test never set it.
ALTER TABLE leads ADD COLUMN contacted_at TEXT;
-- The deal value in whole rupees (ex-GST), entered when it is won. At most 10 crore, a typo guard.
ALTER TABLE leads ADD COLUMN won_inr INTEGER
  CHECK (won_inr IS NULL OR (typeof(won_inr) = 'integer' AND won_inr BETWEEN 0 AND 100000000));
-- 'form' for the site's form; the rest are enquiries the founder adds by hand in the admin ("Add enquiry").
ALTER TABLE leads ADD COLUMN source TEXT NOT NULL DEFAULT 'form'
  CHECK (source IN ('form', 'whatsapp', 'phone', 'email', 'other'));

-- Existing rows. Guarded, so running these again changes nothing.
UPDATE leads SET stage = status WHERE stage = 'new' AND status IN ('contacted', 'archived');
-- status_at is when the row was last moved; for a row still in Contacted that is the best record of when it was contacted. Archived rows
-- keep NULL: we can't tell whether they were ever contacted.
UPDATE leads SET contacted_at = status_at WHERE contacted_at IS NULL AND status = 'contacted' AND status_at IS NOT NULL;

CREATE INDEX idx_leads_stage ON leads (stage, created_at DESC);
