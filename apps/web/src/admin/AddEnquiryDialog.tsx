// Owner: B3 (growth round 2, founder answer 24). "Add enquiry": a lead that came by WhatsApp, a call, email or anything else, added by hand so the
// pipeline holds every enquiry, not only the form's. A side sheet like the video drawer (Modal + adm-drawer), single column. The checks mirror
// POST /api/admin/leads: at least a name, a brand, an email or a phone; a valid email and phone when given; a deal value only when Won; "came in"
// not in the future. A server error that names a field shows under that field. Esc or Cancel with something typed asks first.
import {
  isPhone,
  LEAD_EMAIL,
  LEAD_SOURCE_LABELS,
  LEAD_STAGE_LABELS,
  LEAD_STAGES,
  MAX_WON_INR,
  PACKAGE_LABELS,
  type AdminLead,
  type AdminLeadCreate,
  type LeadKind,
  type LeadPipelineStage,
} from '@kreators/shared';
import { Plus, X } from 'lucide-react';
import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { Segment } from '../components/tabs';
import { Seo } from '../components/ui';
import { AdminApiError, adminApi } from './api';
import { ConfirmDialog, Modal } from './bits';

type Source = AdminLeadCreate['source'];
type Field = 'name' | 'brand' | 'email' | 'phone' | 'service' | 'message' | 'note' | 'stage' | 'wonInr' | 'receivedAt' | 'source' | 'kind';

interface Form {
  source: Source;
  kind: LeadKind;
  name: string;
  brand: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  stage: LeadPipelineStage;
  won: string;
  received: string;
  note: string;
}

const EMPTY: Form = { source: 'whatsapp', kind: 'question', name: '', brand: '', phone: '', email: '', service: '', message: '', stage: 'new', won: '', received: '', note: '' };
const SOURCES: Source[] = ['whatsapp', 'phone', 'email', 'other'];

/** "85,000" or "₹85000" to 85000; null for empty; NaN when it is not whole rupees. */
export function rupees(value: string): number | null {
  const v = value.replace(/[₹,\s]/g, '');
  if (!v) return null;
  return /^\d{1,9}$/.test(v) ? Number(v) : Number.NaN;
}

/** The local date and time now, as a datetime-local input wants it ("2026-11-30T15:04"). */
function localNow(): string {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
}

function check(f: Form): Partial<Record<Field, string>> {
  const e: Partial<Record<Field, string>> = {};
  if (!f.name.trim() && !f.brand.trim() && !f.email.trim() && !f.phone.trim()) e.name = 'Add a name, a brand, an email or a phone number.';
  if (f.email.trim() && !LEAD_EMAIL.test(f.email.trim())) e.email = 'That email address does not look right.';
  if (f.phone.trim() && !isPhone(f.phone)) e.phone = 'That phone number does not look right (7 to 15 digits).';
  if (f.stage === 'won') {
    const won = rupees(f.won);
    if (won !== null && (Number.isNaN(won) || won > MAX_WON_INR)) e.wonInr = 'Whole rupees, up to 10,00,00,000.';
  }
  if (f.received && new Date(f.received).getTime() > Date.now() + 60_000) e.receivedAt = 'This cannot be in the future.';
  return e;
}

export function AddEnquiryDialog({ onClose, onAdded }: { onClose: () => void; onAdded: (lead: AdminLead) => void }) {
  const uid = useId();
  const [form, setForm] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [formError, setFormError] = useState('');
  const [busy, setBusy] = useState(false);
  const [confirmClose, setConfirmClose] = useState(false);
  const firstField = useRef<HTMLInputElement>(null);
  const dirty = JSON.stringify(form) !== JSON.stringify(EMPTY);

  // The dialog opens on the name, after showModal() has placed its own focus.
  useEffect(() => firstField.current?.focus(), []);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k as Field] || (k === 'won' && errors.wonInr) || (k === 'received' && errors.receivedAt)) setErrors((e) => ({ ...e, [k]: undefined, ...(k === 'won' ? { wonInr: undefined } : {}), ...(k === 'received' ? { receivedAt: undefined } : {}) }));
  };
  const askClose = () => (dirty && !busy ? setConfirmClose(true) : !busy && onClose());

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const found = check(form);
    setErrors(found);
    setFormError('');
    const firstBad = (Object.keys(found) as Field[])[0];
    if (firstBad) {
      document.getElementById(`${uid}-${firstBad}`)?.focus();
      return;
    }
    const won = form.stage === 'won' ? rupees(form.won) : null;
    const body: AdminLeadCreate = {
      source: form.source,
      kind: form.kind,
      name: form.name,
      brand: form.brand,
      phone: form.phone,
      email: form.email,
      service: form.service,
      message: form.message,
      note: form.note,
      stage: form.stage,
      ...(won !== null ? { wonInr: won } : {}),
      ...(form.received ? { receivedAt: new Date(form.received).toISOString() } : {}),
    };
    setBusy(true);
    try {
      const lead = await adminApi.createLead(body);
      onAdded(lead);
    } catch (err) {
      if (err instanceof AdminApiError) {
        const field = err.body.field as Field | undefined;
        if (field && ['name', 'brand', 'email', 'phone', 'service', 'message', 'note', 'stage', 'wonInr', 'receivedAt'].includes(field)) {
          setErrors({ [field]: err.message });
          document.getElementById(`${uid}-${field}`)?.focus();
        } else setFormError(err.code === 'server' ? `Something broke on our side.${err.requestId ? ` Request ${err.requestId}.` : ''}` : err.message);
      } else setFormError("Couldn't add it. Try again.");
    } finally {
      setBusy(false);
    }
  };

  const fieldErr = (k: Field) =>
    errors[k] ? (
      <p className="adm-error" id={`${uid}-${k}-err`} role="alert">
        {errors[k]}
      </p>
    ) : null;
  const a11y = (k: Field) => ({ id: `${uid}-${k}`, 'aria-invalid': errors[k] ? true : undefined, 'aria-describedby': errors[k] ? `${uid}-${k}-err` : undefined });

  return (
    <Modal onClose={askClose} labelledBy={`${uid}-title`} className="adm-drawer adm-enq-add" backdropCloses>
      <Seo title="Add enquiry · Library admin" description="Library admin" noindex />
      <form className="adm-drawer-in" onSubmit={submit} noValidate data-add-enquiry>
        <header className="adm-drawer-head">
          <h2 id={`${uid}-title`} className="adm-drawer-title">
            Add enquiry
          </h2>
          <button type="button" className="btn adm-icon-btn adm-drawer-x" aria-label="Close" onClick={askClose}>
            <X className="size-5" aria-hidden />
          </button>
        </header>

        <div className="adm-drawer-body adm-enq-add-body">
          <p className="adm-help">For enquiries that came by WhatsApp, a call or email. Briefs sent through the site's form land here by themselves.</p>

          <fieldset className="adm-group">
            <legend className="adm-group-title">How it came in</legend>
            <div className="adm-field">
              <span className="adm-label">Came in by</span>
              <Segment<Source>
                label="Came in by"
                size="sm"
                className="adm-enq-source"
                value={form.source}
                onChange={(v) => set('source', v)}
                options={SOURCES.map((s) => ({ value: s, label: LEAD_SOURCE_LABELS[s] }))}
              />
            </div>
            <div className="adm-field">
              <span className="adm-label">What they want</span>
              <Segment<LeadKind>
                label="What they want"
                size="sm"
                className="adm-enq-kind"
                value={form.kind}
                onChange={(v) => set('kind', v)}
                options={[
                  { value: 'question', label: 'A question' },
                  { value: 'trial', label: 'A trial' },
                ]}
              />
            </div>
            <div className="adm-field">
              <label className="adm-label" htmlFor={`${uid}-receivedAt`}>
                Came in on <span className="adm-optional">(leave empty for now)</span>
              </label>
              <input type="datetime-local" className="field" max={localNow()} value={form.received} onChange={(e) => set('received', e.target.value)} {...a11y('receivedAt')} />
              {fieldErr('receivedAt')}
            </div>
          </fieldset>

          <fieldset className="adm-group">
            <legend className="adm-group-title">Who</legend>
            <div className="adm-field-row">
              <div className="adm-field">
                <label className="adm-label" htmlFor={`${uid}-name`}>
                  Name
                </label>
                <input ref={firstField} className="field" maxLength={120} autoComplete="off" value={form.name} onChange={(e) => set('name', e.target.value)} {...a11y('name')} />
                {fieldErr('name')}
              </div>
              <div className="adm-field">
                <label className="adm-label" htmlFor={`${uid}-brand`}>
                  Brand
                </label>
                <input className="field" maxLength={120} autoComplete="off" value={form.brand} onChange={(e) => set('brand', e.target.value)} {...a11y('brand')} />
                {fieldErr('brand')}
              </div>
            </div>
            <div className="adm-field-row">
              <div className="adm-field">
                <label className="adm-label" htmlFor={`${uid}-phone`}>
                  Phone
                </label>
                <input type="tel" inputMode="tel" className="field" maxLength={40} autoComplete="off" value={form.phone} onChange={(e) => set('phone', e.target.value)} {...a11y('phone')} />
                {fieldErr('phone')}
              </div>
              <div className="adm-field">
                <label className="adm-label" htmlFor={`${uid}-email`}>
                  Email
                </label>
                <input type="email" inputMode="email" className="field" maxLength={200} autoComplete="off" value={form.email} onChange={(e) => set('email', e.target.value)} {...a11y('email')} />
                {fieldErr('email')}
              </div>
            </div>
          </fieldset>

          <fieldset className="adm-group">
            <legend className="adm-group-title">What they asked</legend>
            <div className="adm-field">
              <label className="adm-label" htmlFor={`${uid}-service`}>
                Package <span className="adm-optional">(if they said)</span>
              </label>
              <input className="field" maxLength={60} list={`${uid}-packages`} value={form.service} onChange={(e) => set('service', e.target.value)} {...a11y('service')} />
              <datalist id={`${uid}-packages`}>
                {Object.values(PACKAGE_LABELS).map((p) => (
                  <option key={p} value={p} />
                ))}
              </datalist>
              {fieldErr('service')}
            </div>
            <div className="adm-field">
              <label className="adm-label" htmlFor={`${uid}-message`}>
                Their message
              </label>
              <textarea className="field adm-note-field" rows={3} maxLength={4000} value={form.message} onChange={(e) => set('message', e.target.value)} {...a11y('message')} />
              {fieldErr('message')}
            </div>
          </fieldset>

          <fieldset className="adm-group">
            <legend className="adm-group-title">Where it stands</legend>
            <div className="adm-field-row">
              <div className="adm-field">
                <label className="adm-label" htmlFor={`${uid}-stage`}>
                  Stage
                </label>
                <span className="adm-select-wrap">
                  <select className="field adm-stage-select" value={form.stage} onChange={(e) => set('stage', e.target.value as LeadPipelineStage)} {...a11y('stage')}>
                    {LEAD_STAGES.map((s) => (
                      <option key={s} value={s}>
                        {LEAD_STAGE_LABELS[s]}
                      </option>
                    ))}
                  </select>
                </span>
                {fieldErr('stage')}
              </div>
              {form.stage === 'won' && (
                <div className="adm-field">
                  <label className="adm-label" htmlFor={`${uid}-wonInr`}>
                    Deal value, ₹ <span className="adm-optional">(ex-GST)</span>
                  </label>
                  <input className="field" inputMode="numeric" placeholder="85,000" maxLength={14} value={form.won} onChange={(e) => set('won', e.target.value)} {...a11y('wonInr')} />
                  {fieldErr('wonInr')}
                </div>
              )}
            </div>
            <div className="adm-field">
              <label className="adm-label" htmlFor={`${uid}-note`}>
                Note <span className="adm-optional">(only you see this)</span>
              </label>
              <textarea className="field adm-note-field" rows={2} maxLength={2000} value={form.note} onChange={(e) => set('note', e.target.value)} {...a11y('note')} />
              {fieldErr('note')}
            </div>
          </fieldset>
          {formError && (
            <p className="adm-error" role="alert">
              {formError}
            </p>
          )}
        </div>

        <footer className="adm-drawer-foot">
          <div className="adm-foot-actions">
            <button type="button" className="btn btn-sm btn-ghost" data-intent="neutral" onClick={askClose} disabled={busy}>
              Cancel
            </button>
            <button type="submit" className="btn btn-sm btn-ink" data-intent="positive" data-fill="" disabled={busy} data-add-save>
              <Plus className="size-4" aria-hidden /> {busy ? 'Adding…' : 'Add enquiry'}
            </button>
          </div>
        </footer>
      </form>
      {confirmClose && (
        <ConfirmDialog
          title="Discard this enquiry?"
          body="What you typed here will be lost."
          confirmLabel="Discard"
          cancelLabel="Keep editing"
          danger
          onConfirm={() => {
            setConfirmClose(false);
            onClose();
          }}
          onCancel={() => setConfirmClose(false)}
        />
      )}
    </Modal>
  );
}
