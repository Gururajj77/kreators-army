import { ArrowRight, Mic, ShoppingBag, Ticket, UserRound, type LucideIcon } from 'lucide-react';
import { FORMAT_CARDS } from '../lib/content';
import { Reveal, Tile } from './ui';

// (growth3 CORE-07) The settings we film, one card each (content FORMAT_CARDS): Home (between the testimonials and the pricing) and /why-kreators
// (after the process). Four across on wide screens, a sideways snap rail on phones (the cards are links, so the rail needs no Tab stop of its own).

const GLYPHS: LucideIcon[] = [Mic, UserRound, Ticket, ShoppingBag];
/** Each card's way in names its own page (FORMAT_CARDS order), so four links on one screen never share a label. */
const GO: string[] = ['How street interviews work', 'How founder videos work', 'How event videos work', 'How retail videos work'];

export function FormatRail({ className }: { className?: string }) {
  return (
    <ul className={`fmr${className ? ` ${className}` : ''}`} aria-label="Formats">
      {FORMAT_CARDS.map((f, i) => {
        const Glyph = GLYPHS[i] ?? Mic;
        return (
          <Reveal key={f.to} as="li" i={i} className="fmr-item">
            <Tile to={f.to} className="fmr-card h-full">
              <span className="fmr-glyph" aria-hidden>
                <Glyph className="size-5" strokeWidth={1.8} />
              </span>
              <span className="h4">{f.name}</span>
              <span className="fmr-line">{f.line}</span>
              <span className="fmr-go">
                {GO[i] ?? 'See how it works'}
                <ArrowRight className="size-4" aria-hidden />
              </span>
            </Tile>
          </Reveal>
        );
      })}
    </ul>
  );
}
