// (KA-41) GET /api/videos keeps a one-minute copy in this location's edge cache (caches.default), read before D1; an admin's request skips
// the copy both ways, and an error is never stored. End to end through the real Worker over the node:sqlite D1 stand-in.
import { beforeEach, describe, expect, it, vi } from 'vitest';
import worker from '../src/index';
import { COOKIE } from '../src/auth';
import { videosCacheKey } from '../src/routes/videos';
import { installFakeCache, makeD1 } from './d1-sqlite';

const ORIGIN = 'https://kreators.test';
const KEY_URL = videosCacheKey(`${ORIGIN}/api/videos`);

let d1: ReturnType<typeof makeD1>;
let cache: ReturnType<typeof installFakeCache>;
let env: Record<string, unknown>;
const pending: Promise<unknown>[] = [];
const ctx = { waitUntil: (p: Promise<unknown>) => void pending.push(p), passThroughOnException: () => undefined } as unknown as ExecutionContext;

async function call(path: string, init: RequestInit = {}): Promise<Response> {
  const res = await worker.fetch(new Request(`${ORIGIN}${path}`, init), env as never, ctx);
  await Promise.all(pending.splice(0));
  return res;
}
const ids = async (res: Response) => ((await res.json()) as { videos: { id: string }[] }).videos.map((v) => v.id).sort();
const add = (id: string) => d1.db.exec(`INSERT INTO videos (id, title, brand, published, file_ref) VALUES ('${id}', 'Title ${id}', 'Brand', 1, '/media/${id}.mp4')`);

beforeEach(() => {
  d1 = makeD1();
  cache = installFakeCache();
  env = { DB: d1.d1, PUBLIC_URL: ORIGIN, ASSETS: { fetch: async () => new Response('asset', { status: 200 }) } };
  // The migrations' seed rows aside: these tests count their own.
  d1.db.exec('DELETE FROM videos');
  add('a');
  add('b');
});

describe('GET /api/videos: the edge copy', () => {
  it('the first answer reads D1 and is stored under the address without its query; the next one comes from the copy, with no D1 read', async () => {
    const spy = vi.spyOn(d1.d1, 'prepare');
    const first = await call('/api/videos?x=1');
    expect(first.status).toBe(200);
    expect(first.headers.get('Cache-Control')).toBe('public, max-age=60');
    expect(first.headers.get('Content-Type')).toBe('application/json');
    expect(await ids(first)).toEqual(['a', 'b']);
    expect(spy).toHaveBeenCalledTimes(1);
    expect(cache.puts).toEqual([KEY_URL]);
    const stored = cache.store.get(KEY_URL)!;
    expect(new Headers(stored.headers).get('Cache-Control')).toBe('public, max-age=60');

    // A row added now is not seen until the copy expires (a minute, as in the browser): the copy is what answers.
    add('c');
    const second = await call('/api/videos');
    expect(second.status).toBe(200);
    expect(second.headers.get('Cache-Control')).toBe('public, max-age=60');
    expect(second.headers.get('Content-Type')).toBe('application/json');
    expect(second.headers.get('X-Request-Id')).toMatch(/^[0-9a-f]{8}$/);
    expect(await ids(second)).toEqual(['a', 'b']);
    expect(spy).toHaveBeenCalledTimes(1);
    expect(cache.puts).toHaveLength(1);
  });

  it('an admin (session cookie or Bearer key) always reads D1 and never writes the copy', async () => {
    await call('/api/videos');
    add('c');
    const spy = vi.spyOn(d1.d1, 'prepare');
    for (const headers of [{ Cookie: `theme=dark; ${COOKIE}=token` }, { Authorization: 'Bearer something' }]) {
      const res = await call('/api/videos', { headers });
      expect(await ids(res)).toEqual(['a', 'b', 'c']);
    }
    expect(spy).toHaveBeenCalledTimes(2);
    expect(cache.puts).toHaveLength(1);
    // Visitors still get the minute-old copy.
    expect(await ids(await call('/api/videos'))).toEqual(['a', 'b']);
  });

  it('an error is never stored', async () => {
    d1.db.exec('DROP TABLE posters');
    const res = await call('/api/videos');
    expect(res.status).toBe(500);
    expect(cache.puts).toHaveLength(0);
  });

  it('without an edge cache at all, the list is still served from D1', async () => {
    const g = globalThis as unknown as { caches?: unknown };
    const before = g.caches;
    g.caches = undefined;
    try {
      const res = await call('/api/videos');
      expect(res.status).toBe(200);
      expect(await ids(res)).toEqual(['a', 'b']);
    } finally {
      g.caches = before;
    }
  });
});
