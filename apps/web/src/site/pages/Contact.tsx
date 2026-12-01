import { ArrowRight } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router';
import { ContactForm, initialMode } from '../../components/ContactForm';
import type { Mode } from '../../components/brief/state';
import { FasterReply } from '../../components/FactText';
import { CopyButton, HeroCopy, Seo } from '../../components/ui';
import { SITE, SOCIALS, TRIAL_DAYS, TRIAL_FROM, whatsappHref, whatsappPhone } from '../../lib/content';

// content §3.5 and §5; layout visual §2.5, V2-SPEC 5.6. The page is the form. Left column on desktop: the header, the direct contacts (one tap
// each), then what happens next (trial mode) or the one line (question mode), and the socials. One column (KA-14): the header, the form, then the
// direct contacts and what happens next, so the first field is in a phone's first screen.
// /contact-us is an alias that must keep working; search engines index the one address.

/** content §3.5, "What happens next", trial mode. (Founder answers 2026-12-01) The trial's days count from the scope confirmation (step 2).
 *  (voice round) The trial's cost is said once, in full, in the lead above; the steps say what happens and when. */
const NEXT_STEPS = [
  'We read your brief and usually reply within 48 to 72 hours.',
  "Next, we confirm the trial's scope with you in writing.",
  `Most trials are 1 to 3 videos on your brand, usually ready ${TRIAL_DAYS} ${TRIAL_FROM}.`,
  'You review them and decide whether to continue.',
];

/** The brand marks in one weight, on a 24 px grid (lucide has no brand icons). The same drawings as the footer's. */
const SOCIAL_ICON: Record<string, ReactNode> = {
  Instagram: (
    <>
      <path
        fillRule="evenodd"
        d="M7.6 2h8.8A5.6 5.6 0 0 1 22 7.6v8.8a5.6 5.6 0 0 1-5.6 5.6H7.6A5.6 5.6 0 0 1 2 16.4V7.6A5.6 5.6 0 0 1 7.6 2Zm0 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6Z"
      />
      <path fillRule="evenodd" d="M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
      <circle cx="17.4" cy="6.6" r="1.25" />
    </>
  ),
  LinkedIn: (
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.56V9h3.56v11.45Z" />
  ),
  X: (
    <path d="M17.75 2.5h3.07l-6.71 7.67L22 21.5h-6.18l-4.84-6.33-5.54 6.33H2.37l7.18-8.21L2 2.5h6.34l4.38 5.79 5.03-5.79Zm-1.08 17.2h1.7L7.4 4.2H5.57l11.1 15.5Z" />
  ),
  YouTube: (
    <path
      fillRule="evenodd"
      d="M6.4 5h11.2A4.4 4.4 0 0 1 22 9.4v5.2a4.4 4.4 0 0 1-4.4 4.4H6.4A4.4 4.4 0 0 1 2 14.6V9.4A4.4 4.4 0 0 1 6.4 5Zm3.6 4v6l5.2-3L10 9Z"
    />
  ),
};

const TONES = ['tiko', 'sochu', 'bolu', 'gola'];

/** Email (with the copy toast), WhatsApp, call numbers and the city: content §3.5's compact list. A phone the founder removes disappears (D3). */
function Reach() {
  const wa = whatsappHref();
  const waPhone = whatsappPhone();
  return (
    <div className="reach">
      <dl className="reach-list">
        <div className="reach-row">
          <dt>Email</dt>
          <dd className="reach-email">
            <a href={`mailto:${SITE.email}`} className="reach-link">
              {SITE.email}
            </a>
            <CopyButton text={SITE.email} />
          </dd>
        </div>
        {wa && waPhone ? (
          // The one number takes both WhatsApp and calls: one row, not two.
          <div className="reach-row">
            <dt>WhatsApp / Call</dt>
            <dd className="reach-calls">
              <a href={`tel:${waPhone.tel}`} className="reach-link">
                {waPhone.display}
              </a>
              <span className="reach-sep" aria-hidden>
                {' · '}
              </span>
              <a href={wa} target="_blank" rel="noreferrer" className="reach-link">
                WhatsApp
              </a>
            </dd>
          </div>
        ) : SITE.phones.length > 0 && (
          <div className="reach-row">
            <dt>Call</dt>
            <dd className="reach-calls">
              {SITE.phones.map((p, i) => (
                <span key={p.tel}>
                  {i > 0 && (
                    <span className="reach-sep" aria-hidden>
                      {' · '}
                    </span>
                  )}
                  <a href={`tel:${p.tel}`} className="reach-link">
                    {p.display}
                  </a>
                </span>
              ))}
            </dd>
          </div>
        )}
      </dl>
      <p className="reach-city">{SITE.city}</p>
    </div>
  );
}

function Socials() {
  return (
    <ul className="contact-socials" aria-label="Follow us">
      {SOCIALS.map((s, i) => (
        <li key={s.label}>
          <a className="contact-social" href={s.url} target="_blank" rel="noreferrer" aria-label={s.label} data-tone={TONES[i % TONES.length]}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden focusable="false">
              {SOCIAL_ICON[s.label]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Contact() {
  const [params] = useSearchParams();
  const [mode, setMode] = useState<Mode>(() => initialMode(params));
  return (
    <section className="contact">
      <Seo
        title="Request a trial video"
        description="Request a free vox pop trial video or ask us a question. Fill in the guided brief, or email, WhatsApp or call us. We usually reply within 48 to 72 hours."
        canonical="/contact"
      />
      <div className="ground" aria-hidden />
      <div className="wrap contact-in">
        <div className="contact-head">
          <HeroCopy
            eyebrow="Request a trial video"
            titleClass="display-md"
            title={
              <>
                Tell us about your <span className="g-word">brand</span>
              </>
            }
            lead="Tell us what you sell and who it's for. Send the trial brief, or as much of it as you have now. The trial is free unless we agree otherwise in writing before it starts."
          />
        </div>

        <div className="contact-form">
          <ContactForm onMode={setMode} />
        </div>

        {/* (KA-14) After the form in the page order, so a phone's first screen reaches the first field; beside it, under the header, on desktop. */}
        <div className="contact-reach">
          <Reach />
        </div>

        <div className="contact-next">
          {mode === 'trial' ? (
            <>
              <h2 className="h4">What happens next</h2>
              <ol className="contact-steps">
                {NEXT_STEPS.map((s, i) => (
                  <li key={s}>
                    <span className="contact-step-n" aria-hidden>
                      {i + 1}
                    </span>
                    <p className="m-0">{s}</p>
                  </li>
                ))}
              </ol>
              <Link to="/trial#after" className="contact-after">
                What happens after the trial
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </>
          ) : (
            <p className="contact-q-line">Ask us anything about the format, the trial or the packages. We usually reply within 48 to 72 hours.</p>
          )}
          {/* (Follow-up 2, 2026-11-30) Beside the reply time, in both modes: the faster way, email or WhatsApp. */}
          <p className="contact-faster">
            <FasterReply />
          </p>
          <Socials />
        </div>
      </div>
    </section>
  );
}
