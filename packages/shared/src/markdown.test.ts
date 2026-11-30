import { describe, expect, it } from 'vitest';
import { mdText, parseInline, parseMarkdown, safeHref, type MdBlock, type MdInline } from './admin.ts';

const text = (t: string): MdInline => ({ type: 'text', text: t });
const one = (src: string) => parseMarkdown(src)[0]!;

describe('inline', () => {
  it('strong, em, code and their nesting', () => {
    expect(parseInline('a **b** *c* _d_ `e*f*` ***g***')).toEqual([
      text('a '),
      { type: 'strong', children: [text('b')] },
      text(' '),
      { type: 'em', children: [text('c')] },
      text(' '),
      { type: 'em', children: [text('d')] },
      text(' '),
      { type: 'code', text: 'e*f*' },
      text(' '),
      { type: 'strong', children: [{ type: 'em', children: [text('g')] }] },
    ]);
    expect(parseInline('**What:** it **is `x`**')).toEqual([
      { type: 'strong', children: [text('What:')] },
      text(' it '),
      { type: 'strong', children: [text('is '), { type: 'code', text: 'x' }] },
    ]);
  });

  it('leaves snake_case, lone stars and unclosed marks as text', () => {
    expect(parseInline('step_reached and won_inr')).toEqual([text('step_reached and won_inr')]);
    expect(parseInline('5 * 3 = 15, /blog* and app-*.css')).toEqual([text('5 * 3 = 15, /blog* and app-*.css')]);
    expect(parseInline('**open')).toEqual([text('**open')]);
    expect(parseInline('a ` b')).toEqual([text('a ` b')]);
  });

  it('links: safe targets only; anything else keeps its text', () => {
    expect(parseInline('[Pricing](/pricing) and [docs](https://example.com/a_(b) "t")')).toEqual([
      { type: 'link', href: '/pricing', children: [text('Pricing')] },
      text(' and '),
      { type: 'link', href: 'https://example.com/a_(b)', children: [text('docs')] },
    ]);
    expect(parseInline('[click](javascript:alert(1)) [x](data:text/html,hi)')).toEqual([text('click x')]);
    expect(parseInline('[ ] not a link, [KA-01] neither')).toEqual([text('[ ] not a link, [KA-01] neither')]);
    expect(safeHref('mailto:a@b.co')).toBe('mailto:a@b.co');
    expect(safeHref('//evil.example')).toBeNull();
    expect(safeHref(' vbscript:x')).toBeNull();
  });

  it('bare and angle-bracket URLs become links without the sentence punctuation', () => {
    expect(parseInline('See https://kreators.army/pricing. Or (https://x.example/a).')).toEqual([
      text('See '),
      { type: 'link', href: 'https://kreators.army/pricing', children: [text('https://kreators.army/pricing')] },
      text('. Or ('),
      { type: 'link', href: 'https://x.example/a', children: [text('https://x.example/a')] },
      text(').'),
    ]);
    expect(parseInline('<https://a.example/x>')).toEqual([{ type: 'link', href: 'https://a.example/x', children: [text('https://a.example/x')] }]);
  });

  it('raw HTML is text, never markup', () => {
    expect(parseInline('<script>alert(1)</script> <img src=x onerror=y>')).toEqual([text('<script>alert(1)</script> <img src=x onerror=y>')]);
  });

  it('soft breaks are spaces; two trailing spaces or a backslash make a hard break; escapes', () => {
    expect(parseInline('one\ntwo  \nthree\\\nfour \\*not em\\*')).toEqual([text('one two'), { type: 'br' }, text('three'), { type: 'br' }, text('four *not em*')]);
  });
});

describe('blocks', () => {
  it('headings get unique ids; text of a heading', () => {
    const blocks = parseMarkdown('# Title\n## 1. The business\n## 1. The business\n### KA-01: Prerender `x` (P0)');
    expect(blocks.map((b) => (b.type === 'heading' ? [b.level, b.id] : b.type))).toEqual([
      [1, 'title'],
      [2, '1-the-business'],
      [2, '1-the-business-2'],
      [3, 'ka-01-prerender-x-p0'],
    ]);
    expect(mdText((blocks[3] as Extract<MdBlock, { type: 'heading' }>).children)).toBe('KA-01: Prerender x (P0)');
  });

  it('paragraphs end at a blank line or a block that interrupts them', () => {
    expect(parseMarkdown('a\nb\n\nc\n- d').map((b) => b.type)).toEqual(['paragraph', 'paragraph', 'list']);
    // An ordered list breaks into a paragraph only when it starts at 1.
    expect(parseMarkdown('In 2026\n2. not a list').map((b) => b.type)).toEqual(['paragraph']);
  });

  it('nested lists, ordered starts and tasks', () => {
    const list = one('1. First\n   - a\n   - b\n     1. deep\n2. Second\n\n3. Third') as Extract<MdBlock, { type: 'list' }>;
    expect(list).toMatchObject({ ordered: true, start: 1 });
    expect(list.items).toHaveLength(3);
    const nested = list.items[0]!.children[1] as Extract<MdBlock, { type: 'list' }>;
    expect(nested).toMatchObject({ type: 'list', ordered: false });
    expect(nested.items.map((it) => mdText((it.children[0] as Extract<MdBlock, { type: 'paragraph' }>).children))).toEqual(['a', 'b']);
    expect(nested.items[1]!.children[1]).toMatchObject({ type: 'list', ordered: true, start: 1 });
    const tasks = one('- [ ] open\n- [x] done\n  - detail\n- plain') as Extract<MdBlock, { type: 'list' }>;
    expect(tasks.items.map((it) => it.checked)).toEqual([false, true, null]);
    expect(tasks.items[1]!.children.map((b) => b.type)).toEqual(['paragraph', 'list']);
    expect((one('4. four\n5. five') as Extract<MdBlock, { type: 'list' }>).start).toBe(4);
  });

  it('a lazy continuation line stays in its item', () => {
    const list = one('- first line\ncontinues here\n- second') as Extract<MdBlock, { type: 'list' }>;
    expect(list.items.map((it) => mdText((it.children[0] as Extract<MdBlock, { type: 'paragraph' }>).children))).toEqual(['first line continues here', 'second']);
  });

  it('tables: alignment, escaped pipes, pipes in code, ragged rows', () => {
    const t = one('| A | B | C |\n|:--|:-:|--:|\n| 1 | `x|y` | a \\| b |\n| only |') as Extract<MdBlock, { type: 'table' }>;
    expect(t.align).toEqual(['left', 'center', 'right']);
    expect(t.head.map(mdText)).toEqual(['A', 'B', 'C']);
    expect(t.rows.map((r) => r.map(mdText))).toEqual([
      ['1', 'x|y', 'a | b'],
      ['only', '', ''],
    ]);
    // Not a table: the delimiter row does not match the header.
    expect(parseMarkdown('| a | b |\n|---|').map((b) => b.type)).toEqual(['paragraph']);
  });

  it('fenced code keeps its text exactly; quotes and rules', () => {
    expect(one('```sh\ncurl -s $S/ | grep -o "**x**"  # 200\n<b>hi</b>\n```')).toEqual({ type: 'code', lang: 'sh', text: 'curl -s $S/ | grep -o "**x**"  # 200\n<b>hi</b>' });
    expect(one('~~~\nunclosed')).toEqual({ type: 'code', lang: '', text: 'unclosed' });
    const q = one('> **Note:** a\n> b') as Extract<MdBlock, { type: 'quote' }>;
    expect(q.children).toHaveLength(1);
    expect(mdText((q.children[0] as Extract<MdBlock, { type: 'paragraph' }>).children)).toBe('Note: a b');
    expect(parseMarkdown('a\n\n---\n\n* * *').map((b) => b.type)).toEqual(['paragraph', 'rule', 'rule']);
  });

  it('CRLF, tabs and a BOM read as plain text does', () => {
    expect(parseMarkdown('\uFEFF# T\r\n\r\n-\tx')).toEqual(parseMarkdown('# T\n\n-    x'));
  });
});
