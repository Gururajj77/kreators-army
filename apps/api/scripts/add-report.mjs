#!/usr/bin/env node
// Adds a report to the admin's Reports page (apps/api/src/reports). The report is bundled into the Worker and served only to an unlocked
// admin; it never reaches the public site.
//
//   node apps/api/scripts/add-report.mjs --in <file.md|file.txt> --slug <slug> --title "<title>" --date <yyyy-mm-dd> --summary "<one or two sentences>" [--force]
//
// Writes apps/api/src/reports/<slug>.ts (the Markdown as a template literal) and adds its one line to apps/api/src/reports/registry.ts.
// The input must start with a "# Title" line. Subagents that cannot write .md files can pass a .txt file holding Markdown.
// Run it again with --force to replace the text of a report that is already there. The input is Markdown: # headings, paragraphs, **bold**,
// *italic*, `code`, [links](https://...), - and 1. lists (nested, - [ ] tasks), | tables |, > quotes, ``` code blocks, --- rules.
// Then check: pnpm --filter @kreators/api typecheck && pnpm --filter @kreators/api test
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const here = path.dirname(fileURLToPath(import.meta.url));
const DIR = path.resolve(here, '../src/reports');
const REGISTRY = path.join(DIR, 'registry.ts');

const { values } = parseArgs({
  options: {
    in: { type: 'string' },
    slug: { type: 'string' },
    title: { type: 'string' },
    date: { type: 'string' },
    summary: { type: 'string' },
    force: { type: 'boolean', default: false },
  },
});

function stop(message) {
  console.error(`add-report: ${message}`);
  process.exit(1);
}

const { slug, title, date, summary } = values;
if (!values.in) stop('--in <file> is required.');
if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 80) stop('--slug must be lower-case words joined by hyphens (at most 80 characters).');
if (!title || title.length > 140) stop('--title is required (at most 140 characters).');
if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) stop('--date must be yyyy-mm-dd.');
if (!summary || summary.length > 400) stop('--summary is required (at most 400 characters).');

let markdown = fs.readFileSync(path.resolve(values.in), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').trimEnd();
if (!markdown) stop('the input file is empty.');
if (!/^# \S/.test(markdown)) stop('the report must start with a "# Title" line (the admin shows the --title above it and drops this line).');
if (Buffer.byteLength(markdown) > 900_000) stop('the report is over 900 KB; split it.');

/** A template literal holds anything once \, ` and ${ are escaped. */
const literal = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
const quoted = (s) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
const ident = slug.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase()).replace(/^(\d)/, 'r$1');

const file = path.join(DIR, `${slug}.ts`);
if (fs.existsSync(file) && !values.force) stop(`${path.relative(process.cwd(), file)} already exists (use --force to replace it).`);

const source = `// Report for the admin's Reports page (src/reports/index.ts). Written by apps/api/scripts/add-report.mjs from ${path.basename(values.in)}.
import type { AdminReport } from '@kreators/shared';

const report: AdminReport = {
  slug: ${quoted(slug)},
  title: ${quoted(title)},
  date: ${quoted(date)},
  summary: ${quoted(summary)},
  markdown: \`${literal(markdown)}
\`,
};

export default report;
`;
fs.writeFileSync(file, source);

const line = `export { default as ${ident} } from './${slug}';`;
const registry = fs.readFileSync(REGISTRY, 'utf8');
if (!registry.includes(`from './${slug}';`)) fs.writeFileSync(REGISTRY, `${registry.trimEnd()}\n${line}\n`);

console.log(`add-report: wrote src/reports/${slug}.ts (${markdown.length} characters) and the registry line:\n  ${line}`);
