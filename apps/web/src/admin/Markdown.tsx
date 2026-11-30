// Owner: B3 (growth round 2). Renders a report's Markdown for the Reports screen. parseMarkdown (packages/shared/src/admin.ts) turns the text
// into a tree and this turns the tree into React elements, so every value reaches the page as text: a report can never inject markup, and there
// is no dangerouslySetInnerHTML anywhere. Links keep only safe targets (the parser drops the rest) and open in a new tab with noopener
// noreferrer; a #fragment stays on the page. Headings sit one level under the screen's h1 and carry ids for the contents list.
import { mdText, parseMarkdown, type MdBlock, type MdInline, type MdListItem } from '@kreators/shared';
import { Fragment, type CSSProperties, type ReactNode } from 'react';
import { CopyButton } from '../components/ui';

/** Heading ids live in the admin's page, so they carry a prefix that keeps them clear of the shell's own ids. */
export const headingId = (id: string) => `r-${id}`;

function Inline({ nodes }: { nodes: readonly MdInline[] }) {
  return (
    <>
      {nodes.map((n, i) => {
        switch (n.type) {
          case 'text':
            return <Fragment key={i}>{n.text}</Fragment>;
          case 'strong':
            return (
              <strong key={i}>
                <Inline nodes={n.children} />
              </strong>
            );
          case 'em':
            return (
              <em key={i}>
                <Inline nodes={n.children} />
              </em>
            );
          case 'code':
            return (
              <code key={i} className="md-code">
                {n.text}
              </code>
            );
          case 'br':
            return <br key={i} />;
          case 'link':
            return n.href.startsWith('#') ? (
              <a key={i} href={`#${headingId(n.href.slice(1))}`}>
                <Inline nodes={n.children} />
              </a>
            ) : (
              <a key={i} href={n.href} target="_blank" rel="noopener noreferrer">
                <Inline nodes={n.children} />
              </a>
            );
        }
      })}
    </>
  );
}

function Task({ done }: { done: boolean }) {
  return (
    <span className="md-task" data-done={done ? '' : undefined} role="img" aria-label={done ? 'Done:' : 'To do:'}>
      {done && (
        <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden focusable="false">
          <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  );
}

/** A list item: a tight item (one paragraph, maybe a nested list) shows its text without a paragraph box. */
function Item({ item }: { item: MdListItem }) {
  const [first, ...rest] = item.children;
  const tight = first?.type === 'paragraph';
  return (
    <li data-task={item.checked === null ? undefined : ''}>
      {item.checked !== null && <Task done={item.checked} />}
      {tight ? (
        <>
          <Inline nodes={first.children} />
          <Blocks blocks={rest} />
        </>
      ) : (
        <Blocks blocks={item.children} />
      )}
    </li>
  );
}

const ALIGN: Record<'left' | 'center' | 'right', CSSProperties> = { left: { textAlign: 'left' }, center: { textAlign: 'center' }, right: { textAlign: 'right' } };

function Block({ block }: { block: MdBlock }): ReactNode {
  switch (block.type) {
    case 'heading': {
      const H = `h${Math.min(6, block.level + 1)}` as 'h2';
      return (
        <H id={headingId(block.id)} className="md-h" data-level={block.level}>
          <Inline nodes={block.children} />
        </H>
      );
    }
    case 'paragraph':
      return (
        <p>
          <Inline nodes={block.children} />
        </p>
      );
    case 'list': {
      const items = block.items.map((it, i) => <Item key={i} item={it} />);
      return block.ordered ? (
        <ol start={block.start !== 1 ? block.start : undefined}>{items}</ol>
      ) : (
        <ul data-tasks={block.items.some((it) => it.checked !== null) ? '' : undefined}>{items}</ul>
      );
    }
    case 'table':
      return (
        <div className="md-table" role="region" aria-label={`Table: ${block.head.map(mdText).join(', ').slice(0, 80)}`} tabIndex={0}>
          <table>
            <thead>
              <tr>
                {block.head.map((cell, i) => (
                  <th key={i} scope="col" style={block.align[i] ? ALIGN[block.align[i]!] : undefined}>
                    <Inline nodes={cell} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, i) => (
                    <td key={i} style={block.align[i] ? ALIGN[block.align[i]!] : undefined}>
                      <Inline nodes={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'code':
      return (
        <div className="md-pre-wrap">
          <pre className="md-pre" tabIndex={0} aria-label={block.lang ? `${block.lang} code` : 'Code'}>
            <code>{block.text}</code>
          </pre>
          <CopyButton text={block.text} label="Copy this code" copied="Code copied" failed="Could not copy the code" className="md-copy" />
        </div>
      );
    case 'quote':
      return (
        <blockquote>
          <Blocks blocks={block.children} />
        </blockquote>
      );
    case 'rule':
      return <hr />;
  }
}

export function Blocks({ blocks }: { blocks: readonly MdBlock[] }) {
  return (
    <>
      {blocks.map((b, i) => (
        <Block key={i} block={b} />
      ))}
    </>
  );
}

export interface ParsedReport {
  blocks: MdBlock[];
  /** The report's second-level headings, for the contents list. */
  contents: { id: string; text: string }[];
  words: number;
}

/** Parses a report once. A leading # title is dropped: the screen's h1 already says it. */
export function readReport(markdown: string): ParsedReport {
  let blocks = parseMarkdown(markdown);
  if (blocks[0]?.type === 'heading' && blocks[0].level === 1) blocks = blocks.slice(1);
  const contents = blocks.flatMap((b) => (b.type === 'heading' && b.level === 2 ? [{ id: headingId(b.id), text: mdText(b.children) }] : []));
  const words = markdown.split(/\s+/).filter(Boolean).length;
  return { blocks, contents, words };
}

export function Markdown({ blocks, className }: { blocks: readonly MdBlock[]; className?: string }) {
  return (
    <div className={`md ${className ?? ''}`}>
      <Blocks blocks={blocks} />
    </div>
  );
}
