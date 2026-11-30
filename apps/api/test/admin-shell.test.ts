// (KA-01) Every public page is prerendered, so the assets' fallback (index.html) is the home page's static markup. The admin must never get it: /admin
// and /admin/* are answered with admin.html (the untouched app shell with noindex), asked of the assets as /admin, never indexed or stored.
import { beforeEach, describe, expect, it, vi } from 'vitest';
import worker from '../src/index';
import { NOINDEX } from '../src/headers';

const ORIGIN = 'https://kreators.test';
const ctx = { waitUntil: () => undefined, passThroughOnException: () => undefined } as unknown as ExecutionContext;

let asked: Request[];
let env: Record<string, unknown>;

beforeEach(() => {
  asked = [];
  const fetch = vi.fn(async (req: Request) => {
    asked.push(req);
    const { pathname } = new URL(req.url);
    if (pathname === '/admin') return new Response('<!doctype html><title>admin shell</title><div id="root"></div>', { status: 200, headers: { 'Content-Type': 'text/html' } });
    return new Response('<!doctype html><main data-prerendered="/">home</main>', { status: 200, headers: { 'Content-Type': 'text/html' } });
  });
  env = { PUBLIC_URL: ORIGIN, ASSETS: { fetch } };
});

const call = (path: string, init?: RequestInit) => worker.fetch(new Request(`${ORIGIN}${path}`, init), env as never, ctx);

describe('the admin shell', () => {
  it.each(['/admin', '/admin/', '/admin/videos', '/admin/enquiries?x=1', '/admin/videos/abc/edit'])('%s is admin.html, asked of the assets as /admin', async (path) => {
    const res = await call(path);
    expect(res.status).toBe(200);
    expect(await res.text()).toContain('admin shell');
    expect(asked).toHaveLength(1);
    expect(new URL(asked[0]!.url).pathname).toBe('/admin');
    expect(new URL(asked[0]!.url).search).toBe('');
    expect(res.headers.get('X-Robots-Tag')).toBe(NOINDEX);
    expect(res.headers.get('Cache-Control')).toBe('no-store');
    expect(res.headers.get('Content-Security-Policy')).toBeTruthy();
  });

  it('keeps the method and headers of the request', async () => {
    await call('/admin/videos', { method: 'HEAD', headers: { 'If-None-Match': '"x"' } });
    expect(asked[0]!.method).toBe('HEAD');
    expect(asked[0]!.headers.get('If-None-Match')).toBe('"x"');
  });

  it('a public page still goes to the assets as asked', async () => {
    const res = await call('/administrator');
    expect(new URL(asked[0]!.url).pathname).toBe('/administrator');
    expect(res.headers.get('X-Robots-Tag')).toBeNull();
  });
});
