// The admin's Reports page: reports bundled into the Worker (src/reports), listed and served only behind the admin guard.
import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';
import { parseMarkdown, type AdminReport, type AdminReportMeta } from '@kreators/shared';
import worker from '../src/index';
import { REPORTS } from '../src/reports/index';
import { installFakeCache, makeD1 } from './d1-sqlite';

const KEY = 'amber-basil-cedar-delta-1234';
const ORIGIN = 'https://kreators.test';
const DIR = path.resolve(__dirname, '../src/reports');

let env: Record<string, unknown>;
const ctx = { waitUntil: () => undefined, passThroughOnException: () => undefined } as unknown as ExecutionContext;
const get = (p: string, auth = true) =>
  worker.fetch(new Request(`${ORIGIN}/api/admin${p}`, { headers: auth ? { Authorization: `Bearer ${KEY}` } : {} }), env as never, ctx);

beforeEach(() => {
  installFakeCache();
  env = { DB: makeD1().d1, ADMIN_KEY: KEY, PUBLIC_URL: ORIGIN };
});

describe('GET /api/admin/reports', () => {
  it('lists every report newest first, without the text, never cached and never indexed', async () => {
    const res = await get('/reports');
    expect(res.status).toBe(200);
    expect(res.headers.get('Cache-Control')).toBe('no-store');
    expect(res.headers.get('X-Robots-Tag')).toBe('noindex, nofollow');
    const { reports } = (await res.json()) as { reports: (AdminReportMeta & { markdown?: string })[] };
    expect(reports.map((r) => r.slug)).toEqual(expect.arrayContaining(['growth-audit-2026-11-30', 'growth-wave-1-deploy-2026-11-30']));
    expect(reports.every((r) => r.markdown === undefined && r.title && r.summary && /^\d{4}-\d{2}-\d{2}$/.test(r.date))).toBe(true);
    const dates = reports.map((r) => r.date);
    expect([...dates].sort().reverse()).toEqual(dates);
  });

  it('serves one report with its Markdown; an unknown one is a 404', async () => {
    const res = await get('/reports/growth-audit-2026-11-30');
    expect(res.status).toBe(200);
    const { report } = (await res.json()) as { report: AdminReport };
    expect(report.title).toBe('Growth audit and backlog (2026-11-30)');
    expect(report.markdown).toMatch(/^# Kreators\.Army growth backlog/);
    expect(report.markdown).toContain('| Videos | Price | Per video |');
    expect((await get('/reports/growth-wave-1-deploy-2026-11-30').then((r) => r.json()) as { report: AdminReport }).report.markdown).toContain('```sh');
    const missing = await get('/reports/nope');
    expect(missing.status).toBe(404);
    expect(((await missing.json()) as { code: string }).code).toBe('not-found');
  });

  it('is 401 without a session or key', async () => {
    expect((await get('/reports', false)).status).toBe(401);
    expect((await get('/reports/growth-audit-2026-11-30', false)).status).toBe(401);
  });
});

describe('the report files (adding one = one file + one registry line)', () => {
  it('every report has a unique slug equal to its file name, a date, a title, a summary and text under 900 KB', () => {
    const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.ts') && f !== 'index.ts' && f !== 'registry.ts').map((f) => f.replace(/\.ts$/, ''));
    expect(REPORTS.map((r) => r.slug).sort()).toEqual(files.sort());
    expect(new Set(REPORTS.map((r) => r.slug)).size).toBe(REPORTS.length);
    for (const r of REPORTS) {
      expect(r.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(Number.isNaN(Date.parse(r.date))).toBe(false);
      expect(r.title.length).toBeGreaterThan(3);
      expect(r.summary.length).toBeGreaterThan(10);
      expect(r.markdown.trim().length).toBeGreaterThan(50);
      expect(Buffer.byteLength(r.markdown)).toBeLessThan(900_000);
    }
  });

  it('every report reads as Markdown the admin can show: an h1 first, and every table row as wide as its header', () => {
    for (const r of REPORTS) {
      const blocks = parseMarkdown(r.markdown);
      expect(blocks[0], r.slug).toMatchObject({ type: 'heading', level: 1 });
      const tables = (bs: ReturnType<typeof parseMarkdown>): number =>
        bs.reduce((n, b) => {
          if (b.type === 'table') {
            for (const row of b.rows) expect(row.length, r.slug).toBe(b.head.length);
            return n + 1;
          }
          if (b.type === 'list') return n + b.items.reduce((m, it) => m + tables(it.children), 0);
          if (b.type === 'quote') return n + tables(b.children);
          return n;
        }, 0);
      tables(blocks);
    }
    expect(parseMarkdown(REPORTS.find((r) => r.slug === 'growth-audit-2026-11-30')!.markdown).filter((b) => b.type === 'heading' && b.level === 2)).toHaveLength(12);
  });

  it('no report carries a secret-looking value', () => {
    for (const r of REPORTS) {
      expect(r.markdown, r.slug).not.toMatch(/mega\.(nz|io)\/(file|folder|embed)\/[\w-]+#[\w-]{20,}/);
      expect(r.markdown, r.slug).not.toMatch(/Bearer\s+[A-Za-z0-9-]{16,}/);
    }
  });
});
