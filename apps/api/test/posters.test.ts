import { beforeEach, describe, expect, it, vi } from 'vitest';
import worker from '../src/index';
import { etagMatches, posterSha, sniffImage } from '../src/posters';
import { installFakeCache, makeD1 } from './d1-sqlite';

const bytes = (...xs: (number | string)[]) => new Uint8Array(xs.flatMap((x) => (typeof x === 'string' ? [...x].map((c) => c.charCodeAt(0)) : [x])));

describe('poster magic bytes (admin brief 4.5)', () => {
  it('JPEG, PNG and WebP pass by their first bytes, whatever was declared', () => {
    expect(sniffImage(bytes(0xff, 0xd8, 0xff, 0xe0, 0, 0x10, 'JFIF'))).toBe('image/jpeg');
    expect(sniffImage(bytes(0x89, 'PNG', 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13, 'IHDR'))).toBe('image/png');
    expect(sniffImage(bytes('RIFF', 0x24, 0, 0, 0, 'WEBPVP8 '))).toBe('image/webp');
  });

  it.each([
    ['SVG', bytes('<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>')],
    ['GIF', bytes('GIF89a', 1, 0, 1, 0)],
    ['HTML', bytes('<!doctype html><script>alert(1)</script>')],
    ['RIFF but not WebP', bytes('RIFF', 0, 0, 0, 0, 'WAVEfmt ')],
    ['a PNG signature cut short', bytes(0x89, 'PNG')],
    ['nothing', bytes()],
  ])('%s is refused', (_, b) => {
    expect(sniffImage(b)).toBeNull();
  });

  it('the version in the address is the first 16 hex characters of SHA-256', async () => {
    expect(await posterSha(bytes('abc'))).toBe('ba7816bf8f01cfea');
  });
});

// ---------------------------------------------------------------- (KA-63) revalidation answers 304, from D1 and from the edge copy

describe('GET /media/p/<id>/<sha>.<ext>: If-None-Match', () => {
  const ORIGIN = 'https://kreators.test';
  const POSTER = bytes('RIFF', 0x24, 0, 0, 0, 'WEBPVP8 ', 0, 0, 0, 0, 1, 2, 3, 4, 5, 6, 7, 8);
  let d1: ReturnType<typeof makeD1>;
  let cache: ReturnType<typeof installFakeCache>;
  let env: Record<string, unknown>;
  let url = '';
  let etag = '';
  const pending: Promise<unknown>[] = [];
  const ctx = { waitUntil: (p: Promise<unknown>) => void pending.push(p), passThroughOnException: () => undefined } as unknown as ExecutionContext;
  const call = async (path: string, headers: Record<string, string> = {}) => {
    const res = await worker.fetch(new Request(`${ORIGIN}${path}`, { headers }), env as never, ctx);
    await Promise.all(pending.splice(0));
    return res;
  };

  beforeEach(async () => {
    d1 = makeD1();
    cache = installFakeCache();
    env = { DB: d1.d1, PUBLIC_URL: ORIGIN, ASSETS: { fetch: async () => new Response('asset', { status: 200 }) } };
    const sha = await posterSha(POSTER);
    d1.db.exec(`INSERT INTO videos (id, title, brand, published, file_ref) VALUES ('pub', 'Title', 'Brand', 1, '/media/pub.mp4')`);
    d1.db.prepare('INSERT INTO posters (video_id, sha, mime, bytes) VALUES (?, ?, ?, ?)').run('pub', sha, 'image/webp', POSTER);
    url = `/media/p/pub/${sha}.webp`;
    etag = `"${sha}"`;
  });

  it('the first answer is 200 with the ETag and fills the edge copy; a matching If-None-Match then gets 304 from that copy, with no D1 read', async () => {
    const first = await call(url);
    expect(first.status).toBe(200);
    expect(first.headers.get('ETag')).toBe(etag);
    expect(cache.store.has(`${ORIGIN}${url}`)).toBe(true);

    const spy = vi.spyOn(d1.d1, 'prepare');
    const again = await call(url, { 'If-None-Match': etag });
    expect(again.status).toBe(304);
    expect(again.headers.get('ETag')).toBe(etag);
    expect(again.headers.get('Cache-Control')).toBe('public, max-age=31536000, immutable');
    expect(await again.arrayBuffer()).toHaveProperty('byteLength', 0);
    expect(spy).not.toHaveBeenCalled();

    // A weak tag, a list and * match too; another tag gets the whole poster from the copy.
    for (const inm of [`W/${etag}`, `"0000000000000000", ${etag}`, '*']) expect((await call(url, { 'If-None-Match': inm })).status).toBe(304);
    const other = await call(url, { 'If-None-Match': '"0000000000000000"' });
    expect(other.status).toBe(200);
    expect(new Uint8Array(await other.arrayBuffer())).toEqual(POSTER);
    expect(spy).not.toHaveBeenCalled();
  });

  it('without an edge copy, a matching If-None-Match gets 304 from D1 and nothing is stored', async () => {
    const res = await call(url, { 'If-None-Match': etag });
    expect(res.status).toBe(304);
    expect(res.headers.get('ETag')).toBe(etag);
    expect(cache.puts).toHaveLength(0);
  });

  it('etagMatches', () => {
    expect(etagMatches(null, '"a"')).toBe(false);
    expect(etagMatches('', '"a"')).toBe(false);
    expect(etagMatches('"a"', '"a"')).toBe(true);
    expect(etagMatches(' "b" , W/"a" ', '"a"')).toBe(true);
    expect(etagMatches('"ab"', '"a"')).toBe(false);
    expect(etagMatches('a', '"a"')).toBe(false);
  });
});
