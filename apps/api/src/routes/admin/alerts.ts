/**
 * (alerts) The email alerts panel on Enquiries. Behind the admin guard like every /api/admin route (a cookie write also needs the admin
 * page's Origin; a body-less POST needs no content type).
 *   A1 GET  /alerts       -> AdminAlertsStatus { on, formSet, tokenSet, paused }: booleans only, never a secret.
 *   A2 POST /alerts/test  -> AdminAlertsTest: reads the OpnForm form, names the matched, missing and extra fields, and sends ONE plainly fake
 *                            submission. Needs both secrets; works while paused (it is asked for). Errors are plain words in `error`.
 */
import type { AdminAlertsStatus, AdminAlertsTest } from '@kreators/shared';
import { Hono } from 'hono';
import { alertsStatus, testAlerts } from '../../alerts';
import type { AppEnv } from '../../env';

export const alerts = new Hono<AppEnv>();

alerts.get('/alerts', (c) => c.json<AdminAlertsStatus>(alertsStatus(c.env)));

alerts.post('/alerts/test', async (c) => c.json<AdminAlertsTest>(await testAlerts(c.env, c.get('requestId'))));
