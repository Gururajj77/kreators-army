import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { FACTS, SITE, whatsappHref, whatsappPhone } from '../lib/content';

// (Follow-up 2, 2026-11-30) Facts text (lib/content FACTS and the FAQ answers built from them) with its contacts as links: the email as a mailto link,
// the WhatsApp number as the wa.me link (new tab, rel="noreferrer") and "our pricing page" as a link to /pricing. The words are never changed, so the
// text a page shows still matches llms.txt and the JSON-LD word for word. Spaces may be no-break spaces (tieLast joins the last two words).

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const spaced = (s: string) => escape(s).replace(/ /g, '[ \\u00a0]');

interface Rule {
  re: string;
  render: (text: string, key: number, className: string) => ReactNode;
}

function rules(breakEmail: boolean): Rule[] {
  const wa = whatsappHref();
  const phone = whatsappPhone();
  return [
    {
      re: spaced(SITE.email),
      render: (t, key, className) => {
        if (!breakEmail)
          return (
            <a key={key} href={`mailto:${SITE.email}`} className={className}>
              {t}
            </a>
          );
        // (f7) breakEmail, for a narrow column (About's "Reply time"): one box (.fact-mail) that moves to a new line whole, and splits only when
        // the column is narrower than the address (360 px), after the "@" (<wbr>), not mid-domain. The text is unchanged.
        const at = t.indexOf('@') + 1;
        return (
          <a key={key} href={`mailto:${SITE.email}`} className={`${className} fact-mail`}>
            {t.slice(0, at)}
            <wbr />
            {t.slice(at)}
          </a>
        );
      },
    },
    ...(wa && phone
      ? [
          {
            re: spaced(phone.display),
            render: (t: string, key: number, className: string) => (
              <a key={key} href={wa} target="_blank" rel="noreferrer" className={`${className} fact-nowrap`}>
                {t}
              </a>
            ),
          },
        ]
      : []),
    {
      re: spaced('our pricing page'),
      render: (t, key, className) => (
        <Link key={key} to="/pricing" className={className}>
          {t}
        </Link>
      ),
    },
  ];
}

/** `text` with the email, the WhatsApp number and "our pricing page" as links (`.fact-link` unless the place has its own link class). The number
 *  also gets `.fact-nowrap`, so "+91" never ends a line on its own. `breakEmail` (a narrow column only): the email may split after its "@" when
 *  the column can't hold it whole. Elsewhere it stays an inline link, which the harness's WCAG 2.5.8 in-a-sentence rule exempts. */
export function linkFacts(text: string, className = 'fact-link', { breakEmail = false }: { breakEmail?: boolean } = {}): ReactNode {
  const list = rules(breakEmail);
  const re = new RegExp(list.map((r) => `(${r.re})`).join('|'), 'g');
  const out: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const i = m.slice(1).findIndex((g) => g !== undefined);
    out.push(list[i]!.render(m[0], out.length, className));
    last = re.lastIndex;
  }
  if (!out.length) return text;
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** FACTS.faster with its links: "For a faster reply, email <email> or WhatsApp <number>." */
export function FasterReply({ className, breakEmail }: { className?: string; breakEmail?: boolean }) {
  return <>{linkFacts(FACTS.faster, className, { breakEmail })}</>;
}
