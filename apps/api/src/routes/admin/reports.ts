/**
 * Reports for the founder's reference (src/reports): behind the admin guard like every /api/admin route, so a visitor without an unlocked
 * session (or the Bearer key) gets 401 and never the text.
 *   R1 GET /reports          -> AdminReportList { reports: AdminReportMeta[] }, newest first
 *   R2 GET /reports/:slug    -> { report: AdminReport } or 404
 */
import type { AdminReport, AdminReportMeta } from '@kreators/shared';
import { Hono } from 'hono';
import type { AppEnv } from '../../env';
import { HttpError } from '../../http';
import { findReport, reportMeta, REPORTS } from '../../reports/index';

export const reports = new Hono<AppEnv>();

reports.get('/reports', (c) => c.json<{ reports: AdminReportMeta[] }>({ reports: REPORTS.map(reportMeta) }));

reports.get('/reports/:slug', (c) => {
  const report = findReport(c.req.param('slug'));
  if (!report) throw new HttpError(404, 'not-found', 'No report with that name.');
  return c.json<{ report: AdminReport }>({ report });
});
