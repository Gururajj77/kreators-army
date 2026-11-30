import type { VideoListResponse } from '@kreators/shared';
import { Hono } from 'hono';
import { COOKIE, readCookie } from '../auth';
import type { AppEnv } from '../env';
import { PUBLIC_COLUMNS, PUBLIC_FROM, toPublicVideo, type PublicRow } from '../videoRows';

export const videos = new Hono<AppEnv>();

// Filtering happens in the browser: the catalogue is small, and it makes every filter instant and every filtered view a
// shareable address. Explicit columns, never SELECT *: no key or import id is read into the listing (V2-SPEC 2.10).
const WHERE = 'WHERE v.published = 1 AND v.deleted_at IS NULL ORDER BY v.sort_order ASC, v.views DESC LIMIT 500';

/** How long a browser and each Cloudflare location keep the list. */
export const VIDEOS_MAX_AGE = 60;
const CACHE_CONTROL = `public, max-age=${VIDEOS_MAX_AGE}`;
const JSON_TYPE = 'application/json';

/** (KA-41) The edge copy's key: the list is the same for every visitor and never depends on the query. */
export const videosCacheKey = (url: string) => `${new URL(url).origin}/api/videos`;

/** This location's edge cache, or null where there is none (tests without the fake cache). */
function edgeCache(): Cache | null {
  try {
    return typeof caches === 'undefined' ? null : caches.default;
  } catch {
    return null;
  }
}

videos.get('/', async (c) => {
  // (KA-41) Each location keeps the list for a minute, as long as a browser already does, so most visits read no D1. An admin (the session
  // cookie or a Bearer key) neither reads nor writes that copy: the founder sees an edit at once; visitors see it within the minute.
  const shared = !readCookie(c.req.header('Cookie'), COOKIE) && !c.req.header('Authorization');
  const cache = shared ? edgeCache() : null;
  const key = videosCacheKey(c.req.url);
  if (cache) {
    const hit = await cache.match(new Request(key)).catch(() => undefined);
    if (hit?.ok && hit.body) return c.body(hit.body, 200, { 'Content-Type': JSON_TYPE, 'Cache-Control': CACHE_CONTROL });
  }

  let results: PublicRow[];
  try {
    ({ results } = await c.env.DB.prepare(`SELECT ${PUBLIC_COLUMNS} ${PUBLIC_FROM} ${WHERE}`).all<PublicRow>());
  } catch (err) {
    // (pv) Deployed before migration 0008 reached this database: list without the clips rather than fail the whole library.
    if (!(err instanceof Error && /no such table: video_previews/.test(err.message))) throw err;
    const cols = PUBLIC_COLUMNS.replace(', pv.sha AS preview_sha, pv.mime AS preview_mime', '');
    ({ results } = await c.env.DB.prepare(`SELECT ${cols} FROM videos v LEFT JOIN posters p ON p.video_id = v.id ${WHERE}`).all<PublicRow>());
  }
  const list: VideoListResponse = { videos: await Promise.all(results.map((r) => toPublicVideo(r, c.env.MEGA_LINKS))) };
  const body = JSON.stringify(list);
  if (cache) {
    const put = cache.put(new Request(key), new Response(body, { headers: { 'Content-Type': JSON_TYPE, 'Cache-Control': CACHE_CONTROL } })).catch(() => undefined);
    try {
      c.executionCtx.waitUntil(put);
    } catch {
      // no execution context (a bare app.request in a test): the put still runs
    }
  }
  return c.body(body, 200, { 'Content-Type': JSON_TYPE, 'Cache-Control': CACHE_CONTROL });
});
