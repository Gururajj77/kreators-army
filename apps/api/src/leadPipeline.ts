/**
 * (lead pipeline, migration 0010) The SQL the enquiry stages share, and the daily housekeeping the cron trigger runs (wrangler.jsonc
 * "triggers"; src/index.ts scheduled).
 *
 * stage is what the founder moves; status (0005) is kept in step with it by leadStatusFor (packages/shared), so a Worker rolled back to
 * before 0010 still shows a sensible inbox. Every write that changes the stage writes both.
 */
import { ALL_LEAD_STAGES, leadStatusFor } from '@kreators/shared';

/** A partial lead nobody touched is deleted this many days after its last save. */
export const PARTIAL_LEAD_TTL_DAYS = 180;

/** SQL for the old status of a stage held in `column`: CASE WHEN stage = 'new' THEN 'new' ... END. Built from leadStatusFor, so the two never drift. */
export function statusOfStageSql(column = 'stage'): string {
  return `CASE ${ALL_LEAD_STAGES.map((s) => `WHEN (${column}) = '${s}' THEN '${leadStatusFor(s)}'`).join(' ')} ELSE 'new' END`;
}

/**
 * Untouched partial leads past their time: the visitor saved some answers and never sent them, and the founder never moved the lead
 * (stage and status still new, never moved at all, never contacted), never wrote a note and never added it by hand. Counted from the last save.
 * Safe to run any number of times.
 */
export const CLEANUP_PARTIAL_SQL = `DELETE FROM leads
 WHERE completion = 'partial' AND source = 'form'
   AND stage = 'new' AND status = 'new' AND status_at IS NULL AND contacted_at IS NULL
   AND note = '' AND won_inr IS NULL
   AND COALESCE(updated_at, created_at) < datetime('now', '-${PARTIAL_LEAD_TTL_DAYS} days')`;

/**
 * Repairs the stage of a row an older Worker moved (it writes status only): between applying 0010 and deploying, or after a rollback.
 * A row whose status is not the status of its stage takes its stage from the status (new, contacted or archived). With this Worker the
 * two always match, so this changes nothing. Safe to run any number of times.
 */
export const SYNC_LEGACY_STATUS_SQL = `UPDATE leads
   SET stage = status,
       contacted_at = CASE WHEN status = 'contacted' AND contacted_at IS NULL THEN COALESCE(status_at, datetime('now')) ELSE contacted_at END
 WHERE status IN ('new', 'contacted', 'archived') AND status != ${statusOfStageSql('stage')}`;

export interface HousekeepingResult {
  deletedPartials: number;
  syncedStages: number;
}

/** The daily job: repair stages an older Worker left behind, then delete untouched partial leads past PARTIAL_LEAD_TTL_DAYS. */
export async function runLeadHousekeeping(db: D1Database): Promise<HousekeepingResult> {
  const [synced, deleted] = await db.batch([db.prepare(SYNC_LEGACY_STATUS_SQL), db.prepare(CLEANUP_PARTIAL_SQL)]);
  return { syncedStages: synced?.meta.changes ?? 0, deletedPartials: deleted?.meta.changes ?? 0 };
}
