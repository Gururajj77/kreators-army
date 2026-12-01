import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link, useParams } from 'react-router';
import { ANSWER_LINK, FAQ_GROUP_LINK, faqGuide } from '../../components/FaqItem';
import { linkFacts } from '../../components/FactText';
import { Seo, Tile } from '../../components/ui';
import { FAQS } from '../../lib/content';
import { tieLast } from '../../lib/typo';
import { NotFound } from '../../screens/NotFound';

// A quiet reading layout: no cast (content §9.1). Every v1 slug resolves (content §7.1 keeps them all).

/** The answer as a meta description: whole sentences up to 160 characters, or the first sentence cut at a word with an ellipsis. */
function metaOf(answer: string, max = 160): string {
  if (answer.length <= max) return answer;
  const sentences = answer.match(/[^.!?]+[.!?]+(\s+|$)/g) ?? [answer];
  let out = '';
  for (const s of sentences) {
    if ((out + s).trim().length > max) break;
    out += s;
  }
  if (out.trim().length >= 70) return out.trim();
  const cut = answer.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:\s]+$/, '') + '\u2026';
}

/** (growth3 gate) A related question's excerpt: the start of its answer, with an ellipsis whenever it stops short, so it never reads as the whole answer. */
function excerptOf(answer: string): string {
  const out = metaOf(answer, 110);
  return out.length < answer.length && !out.endsWith('\u2026') ? `${out} \u2026` : out;
}

/** (growth3 CORE-28) Where every answer leads on, after its related questions: the case for the format and the case for us. */
const ONWARD_CARDS = [
  { to: '/why-voxpop', title: 'Why vox pop works', line: 'Real people, honest answers, and what research says about trust and attention.' },
  { to: '/why-kreators', title: 'Why brands pick Kreators.Army', line: 'Prices on the website, the trial first, and one team from the question to the final cut.' },
];

export default function FaqAnswer() {
  const { slug } = useParams();
  const faq = FAQS.find((f) => f.slug === slug);
  if (!faq) return <NotFound />;

  const related = [...FAQS.filter((f) => f.group === faq.group && f.slug !== faq.slug), ...FAQS.filter((f) => f.group !== faq.group)].slice(0, 3);
  // (KA-30) Where to go on from the answer: the page that covers its group, and the one guide that goes deeper.
  const onward = FAQ_GROUP_LINK[faq.group];
  const guide = faqGuide(faq);
  const extra = ANSWER_LINK[faq.slug];

  return (
    <article className="read">
      <Seo title={faq.q} description={metaOf(faq.a)} />
      <Link to="/faq" className="read-back">
        <ArrowLeft className="size-4" aria-hidden />
        All questions
      </Link>
      <p className="read-eyebrow small">{faq.group}</p>
      <h1 className="h2-sm">{faq.q}</h1>
      <p className="read-answer">{linkFacts(tieLast(faq.a))}</p>
      <ul className="read-onward faq-onward">
        {extra && (
          <li>
            <Link to={extra.to} className="read-onward-link">
              {extra.label}
              <ArrowRight className="size-4 flex-none" aria-hidden />
            </Link>
          </li>
        )}
        <li>
          <Link to={onward.to} className="read-onward-link">
            {onward.label}
            <ArrowRight className="size-4 flex-none" aria-hidden />
          </Link>
        </li>
        <li>
          <Link to={guide.to} className="read-onward-link">
            <span>Guide: {guide.title}</span>
            <ArrowRight className="size-4 flex-none" aria-hidden />
          </Link>
        </li>
      </ul>

      <nav className="read-related" aria-labelledby="read-related-h">
        {/* The page's one gradient word. content.md marks none on answer pages, and the question itself is never the place for one ("Is the trial free?"). */}
        <h2 id="read-related-h" className="label">
          Related <span className="g-word">questions</span>
        </h2>
        <ul>
          {related.map((f) => (
            <li key={f.slug}>
              <Link to={`/faq/${f.slug}`}>
                {/* (growth3 CORE-28) Each related question with the start of its answer. */}
                <span className="read-related-text">
                  <span>{f.q}</span>
                  <span className="read-excerpt">{excerptOf(f.a)}</span>
                </span>
                <ArrowRight className="size-4 flex-none" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <ul className="faq-cards" aria-label="Read on">
        {ONWARD_CARDS.map((c) => (
          <li key={c.to}>
            <Tile to={c.to} className="faq-card">
              <span className="h4">{c.title}</span>
              <span className="faq-card-line">{c.line}</span>
            </Tile>
          </li>
        ))}
      </ul>
    </article>
  );
}
