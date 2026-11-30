// (KA-63) Bundled /media/ files with byte ranges (src/media.ts): the Worker cuts the range out of the asset's stream instead of reading the whole
// file into memory, stops reading once the range has gone out, and keeps the old whole-file path for an asset without a usable length.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { serveMedia, sliceStream } from '../src/media';

const SIZE = 1024 * 1024;
const CHUNK = 64 * 1024;
const byteAt = (i: number) => (i * 7 + 3) & 0xff;

/** An asset of SIZE bytes served in CHUNK pieces, counting how much of it was read. */
function asset({ length = true, encoding }: { length?: boolean; encoding?: string } = {}) {
  const seen = { pulled: 0, cancelled: false };
  const fetch = vi.fn(async (req: Request) => {
    let at = 0;
    const body =
      req.method === 'HEAD'
        ? null
        : new ReadableStream<Uint8Array>(
            {
              pull(controller) {
                if (at >= SIZE) return controller.close();
                const n = Math.min(CHUNK, SIZE - at);
                const chunk = new Uint8Array(n);
                for (let i = 0; i < n; i++) chunk[i] = byteAt(at + i);
                at += n;
                seen.pulled += n;
                controller.enqueue(chunk);
              },
              cancel() {
                seen.cancelled = true;
              },
            },
            { highWaterMark: 0 },
          );
    const headers: Record<string, string> = { 'Content-Type': 'video/mp4', ETag: '"abc"' };
    if (length) headers['Content-Length'] = String(SIZE);
    if (encoding) headers['Content-Encoding'] = encoding;
    return new Response(body, { status: 200, headers });
  });
  return { assets: { fetch } as unknown as Fetcher, seen, fetch };
}

const get = (range?: string, method = 'GET') => new Request('https://kreators.test/media/clip.mp4', { method, headers: range ? { Range: range } : {} });

/** Reads a body chunk by chunk (never arrayBuffer, which the test watches). */
async function drain(res: Response): Promise<Uint8Array> {
  const parts: Uint8Array[] = [];
  const reader = res.body!.getReader();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value);
  }
  const out = new Uint8Array(parts.reduce((n, p) => n + p.byteLength, 0));
  let at = 0;
  for (const p of parts) {
    out.set(p, at);
    at += p.byteLength;
  }
  return out;
}

const expected = (start: number, end: number) => Uint8Array.from({ length: end - start + 1 }, (_, i) => byteAt(start + i));

afterEach(() => {
  vi.restoreAllMocks();
});

describe('serveMedia: ranges cut from the stream (KA-63)', () => {
  it('a small range near the start: 206 with the exact bytes, without reading the whole file or calling arrayBuffer', async () => {
    const { assets, seen } = asset();
    const whole = vi.spyOn(Response.prototype, 'arrayBuffer');
    const res = await serveMedia(get('bytes=0-1023'), assets);
    expect(res.status).toBe(206);
    expect(res.headers.get('Content-Range')).toBe(`bytes 0-1023/${SIZE}`);
    expect(res.headers.get('Content-Length')).toBe('1024');
    expect(res.headers.get('Accept-Ranges')).toBe('bytes');
    expect(res.headers.get('Cache-Control')).toBe('public, max-age=86400');
    expect(whole).not.toHaveBeenCalled();
    expect(await drain(res)).toEqual(expected(0, 1023));
    // One chunk was enough; the rest of the file was never read, and the asset's stream was let go.
    expect(seen.pulled).toBeLessThanOrEqual(2 * CHUNK);
    expect(seen.cancelled).toBe(true);
  });

  it('a range across chunk edges in the middle', async () => {
    const { assets, seen } = asset();
    const res = await serveMedia(get(`bytes=${CHUNK - 10}-${3 * CHUNK + 9}`), assets);
    expect(res.status).toBe(206);
    expect(res.headers.get('Content-Length')).toBe(String(2 * CHUNK + 20));
    expect(await drain(res)).toEqual(expected(CHUNK - 10, 3 * CHUNK + 9));
    expect(seen.pulled).toBeLessThan(SIZE);
  });

  it('open-ended, suffix and past-the-end ranges', async () => {
    let res = await serveMedia(get(`bytes=${SIZE - 100}-`), asset().assets);
    expect(res.status).toBe(206);
    expect(res.headers.get('Content-Range')).toBe(`bytes ${SIZE - 100}-${SIZE - 1}/${SIZE}`);
    expect(await drain(res)).toEqual(expected(SIZE - 100, SIZE - 1));

    res = await serveMedia(get('bytes=-10'), asset().assets);
    expect(res.status).toBe(206);
    expect(res.headers.get('Content-Range')).toBe(`bytes ${SIZE - 10}-${SIZE - 1}/${SIZE}`);
    expect(await drain(res)).toEqual(expected(SIZE - 10, SIZE - 1));

    res = await serveMedia(get(`bytes=${SIZE - 5}-${SIZE + 5000}`), asset().assets);
    expect(res.status).toBe(206);
    expect(res.headers.get('Content-Length')).toBe('5');
    expect(await drain(res)).toEqual(expected(SIZE - 5, SIZE - 1));
  });

  it('a range that starts past the end: 416 with the size, and the asset stream is let go', async () => {
    const { assets, seen } = asset();
    const res = await serveMedia(get(`bytes=${SIZE}-`), assets);
    expect(res.status).toBe(416);
    expect(res.headers.get('Content-Range')).toBe(`bytes */${SIZE}`);
    expect(res.headers.get('Content-Length')).toBeNull();
    expect(seen.pulled).toBe(0);
    expect((await serveMedia(get('bytes=50-10'), asset().assets)).status).toBe(416);
  });

  it('no Range: 200 with the whole stream and the range headers', async () => {
    const res = await serveMedia(get(), asset().assets);
    expect(res.status).toBe(200);
    expect(res.headers.get('Accept-Ranges')).toBe('bytes');
    expect(res.headers.get('Content-Length')).toBe(String(SIZE));
    expect((await drain(res)).byteLength).toBe(SIZE);
  });

  it('HEAD with a range: 206 headers, no body; the asset is asked with GET (a HEAD carries no length) and its body is never read', async () => {
    const { assets, seen, fetch } = asset();
    const res = await serveMedia(get('bytes=0-99', 'HEAD'), assets);
    expect(res.status).toBe(206);
    expect(res.headers.get('Content-Range')).toBe(`bytes 0-99/${SIZE}`);
    expect(res.headers.get('Content-Length')).toBe('100');
    expect(res.body).toBeNull();
    expect((fetch.mock.calls[0]![0] as Request).method).toBe('GET');
    expect(seen.pulled).toBe(0);
  });

  it('an asset without a Content-Length (or with a content coding) still answers ranges, the old whole-file way', async () => {
    for (const opts of [{ length: false }, { encoding: 'gzip' }]) {
      const res = await serveMedia(get('bytes=10-19'), asset(opts).assets);
      expect(res.status).toBe(206);
      expect(res.headers.get('Content-Range')).toBe(`bytes 10-19/${SIZE}`);
      expect(res.headers.get('Content-Encoding')).toBeNull();
      expect(await drain(res)).toEqual(expected(10, 19));
    }
  });

  it('an asset that is not a 200 is passed on as it is', async () => {
    const assets = { fetch: async () => new Response('missing', { status: 404 }) } as unknown as Fetcher;
    const res = await serveMedia(get('bytes=0-1'), assets);
    expect(res.status).toBe(404);
  });
});

describe('sliceStream', () => {
  it('a body shorter than declared ends early instead of hanging', async () => {
    const src = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(new Uint8Array([1, 2, 3, 4]));
        controller.close();
      },
    });
    expect(await drain(new Response(sliceStream(src, 2, 10)))).toEqual(new Uint8Array([3, 4]));
  });
});
