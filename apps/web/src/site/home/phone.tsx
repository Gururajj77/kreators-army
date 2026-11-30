import { useId, useState, useSyncExternalStore, type ReactNode } from 'react';

// (growth round 2, founder answer 13) Phone patterns for the long pages (Home and How we work). Desktop and tablet never change: everything here only
// acts below 735 px, and every word stays in the DOM (no content is removed or loaded later). Styles: home.css "Phone patterns".

const PHONE = '(max-width: 734px)';

const onPhoneChange = (cb: () => void) => {
  const q = matchMedia(PHONE);
  q.addEventListener('change', cb);
  return () => q.removeEventListener('change', cb);
};

/** True below 735 px. False on the server and in the first client render, so the prerendered markup is the wide one and nothing shifts. */
export const usePhone = () => useSyncExternalStore(onPhoneChange, () => matchMedia(PHONE).matches, () => false);

/**
 * A list that becomes a sideways snap rail on phones: there it scrolls and holds nothing focusable, so it takes one Tab stop to be scrollable by keyboard
 * (as the testimonials row does). Wider screens keep the static grid and no stop. Spread on the list: `<ul {...railStop(phone)}>`.
 */
export const railStop = (phone: boolean) => (phone ? { tabIndex: 0 } : {});

const PLUS = (
  <svg className="pmore-icon" viewBox="0 0 24 24" aria-hidden focusable="false">
    <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

interface PhoneMoreProps {
  /** The block's heading: a real heading on wider screens, the disclosure's label on phones. */
  title: ReactNode;
  level?: 3 | 4;
  /** Classes for the heading on wider screens (e.g. "h3"). */
  titleClass?: string;
  /** Classes of the block itself (its layout on every screen, e.g. "hww-sub"). */
  bodyClass?: string;
  className?: string;
  children: ReactNode;
}

/**
 * A secondary block that collapses on phones only. Wider screens: the heading and the block, exactly as before (the toggle is display: none).
 * Phones: one disclosure row in the FAQ's question style (a button with aria-expanded inside a level-n heading, WAI-ARIA accordion pattern); the
 * block's own heading hides there, so the name is read once. Closed by default on phones; the words stay in the DOM.
 */
export function PhoneMore({ title, level = 3, titleClass, bodyClass, className, children }: PhoneMoreProps) {
  const [open, setOpen] = useState(false);
  const id = `${useId()}-more`;
  const Heading = level === 4 ? 'h4' : 'h3';
  return (
    <div className={`pmore${className ? ` ${className}` : ''}`} data-open={open ? '' : undefined}>
      <div className="pmore-head" role="heading" aria-level={level}>
        <button type="button" className="pmore-btn" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)}>
          <span>{title}</span>
          {PLUS}
        </button>
      </div>
      <div id={id} className={`pmore-body${bodyClass ? ` ${bodyClass}` : ''}`}>
        <Heading className={`pmore-title${titleClass ? ` ${titleClass}` : ''}`}>{title}</Heading>
        {children}
      </div>
    </div>
  );
}
