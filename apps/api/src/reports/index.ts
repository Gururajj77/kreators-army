/**
 * Reports kept for the founder's reference: audits, deploy notes, the change report of each round. Served only to an unlocked admin
 * (GET /api/admin/reports and /api/admin/reports/:slug, behind the admin guard) and bundled into the Worker, never into the public site's
 * JavaScript, HTML or sitemap.
 *
 * Adding a report is one file plus one line:
 *   1. src/reports/<slug>.ts default-exports an AdminReport { slug, title, date (yyyy-mm-dd), summary, markdown }. The slug is the file name;
 *      the markdown starts with a "# Title" line (the admin shows `title` above the text and drops that line).
 *   2. registry.ts gets `export { default as <camelCaseName> } from './<slug>';`.
 * From a Markdown or plain-text file, apps/api/scripts/add-report.mjs does both:
 *   node apps/api/scripts/add-report.mjs --in <file> --slug <slug> --title "<title>" --date <yyyy-mm-dd> --summary "<one or two sentences>"
 * test/reports.test.ts checks every report (unique slug, date, size) on `pnpm --filter @kreators/api test`.
 *
 * The admin renders the Markdown as text, never as HTML (apps/web/src/admin/Markdown.tsx with parseMarkdown from packages/shared/src/admin.ts):
 * # headings, paragraphs, **bold**, *italic*, `code`, [links](https://...) and bare https:// links, - and 1. lists (nested, - [ ] tasks),
 * | tables | with a |---| row, > quotes, ``` code blocks and --- rules. Raw HTML shows as written.
 */
import type { AdminReport, AdminReportMeta } from '@kreators/shared';
import * as registry from './registry';

/** Newest first; the same date sorts by title, Z to A, so a day's later round ("Growth wave 2") sits above its earlier ones. */
export const REPORTS: readonly AdminReport[] = Object.values(registry).sort((a, b) => b.date.localeCompare(a.date) || b.title.localeCompare(a.title));

export const reportMeta = ({ slug, title, date, summary }: AdminReport): AdminReportMeta => ({ slug, title, date, summary });

export function findReport(slug: string): AdminReport | undefined {
  return REPORTS.find((r) => r.slug === slug);
}
