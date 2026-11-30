/**
 * Serves /media/ files with byte ranges. Workers static assets answer a Range request with the whole file, and Safari will not
 * play a video from a server that does that, so the Worker cuts out the requested bytes itself.
 *
 * (KA-63) It cuts them out of the stream as it passes, using the asset's Content-Length for the size: the Worker never holds the whole
 * file (an 18 MB clip took 1.8 s to its first byte when it did), and it stops reading once the range has gone out.
 */
export async function serveMedia(req: Request, assets: Fetcher): Promise<Response> {
  // The assets answer a HEAD without a length, so a ranged HEAD asks with GET for the headers and never reads the body.
  const ranged = req.headers.has('Range');
  const res = await assets.fetch(req.method === 'HEAD' && ranged ? new Request(req, { method: 'GET' }) : req);
  if (res.status !== 200) return res;

  const headers = new Headers(res.headers);
  headers.set('Accept-Ranges', 'bytes');
  headers.set('Cache-Control', 'public, max-age=86400');

  const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get('Range')?.trim() ?? '');
  if (!range || (!range[1] && !range[2])) return new Response(res.body, { status: 200, headers });

  // The stream can be cut by position only when the length is the body's own: a declared length, and no content coding over it.
  const declared = res.headers.get('Content-Length');
  const coded = (res.headers.get('Content-Encoding') ?? 'identity').trim().toLowerCase() !== 'identity';
  const length = declared !== null && /^\d+$/.test(declared.trim()) ? Number(declared) : NaN;
  const streamable = !coded && Number.isSafeInteger(length) && (res.body !== null || req.method === 'HEAD');

  let whole: ArrayBuffer | null = null;
  let size: number;
  if (streamable) size = length;
  else {
    whole = await res.arrayBuffer();
    size = whole.byteLength;
  }
  const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
  const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;

  if (start >= size || start > end) {
    if (streamable) void res.body?.cancel().catch(() => undefined);
    headers.set('Content-Range', `bytes */${size}`);
    headers.delete('Content-Length');
    return new Response(null, { status: 416, headers });
  }
  const count = end - start + 1;
  headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
  headers.set('Content-Length', String(count));
  headers.delete('Content-Encoding');
  if (req.method === 'HEAD') {
    void res.body?.cancel().catch(() => undefined);
    return new Response(null, { status: 206, headers });
  }
  const body = whole ? whole.slice(start, end + 1) : fixedLength(sliceStream(res.body as ReadableStream<Uint8Array>, start, count), count);
  return new Response(body, { status: 206, headers });
}

/** The bytes [start, start + count) of `src` as a stream: earlier chunks are dropped as they arrive, and `src` is cancelled once the range is out. */
export function sliceStream(src: ReadableStream<Uint8Array>, start: number, count: number): ReadableStream<Uint8Array> {
  const reader = src.getReader();
  let skip = start;
  let left = count;
  const finish = (controller: ReadableStreamDefaultController<Uint8Array>) => {
    controller.close();
    void reader.cancel().catch(() => undefined);
  };
  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      for (;;) {
        if (left <= 0) return finish(controller);
        const { done, value } = await reader.read();
        // A body shorter than it said: end here (the client sees a short answer, as from any cut connection).
        if (done) return controller.close();
        let chunk = value;
        if (skip > 0) {
          if (chunk.byteLength <= skip) {
            skip -= chunk.byteLength;
            continue;
          }
          chunk = chunk.subarray(skip);
          skip = 0;
        }
        if (chunk.byteLength > left) chunk = chunk.subarray(0, left);
        left -= chunk.byteLength;
        controller.enqueue(chunk);
        if (left <= 0) finish(controller);
        return;
      }
    },
    cancel(reason) {
      return reader.cancel(reason);
    },
  });
}

/** In the Workers runtime, a stream of a known length goes out with that Content-Length (not chunked); elsewhere (tests) as it is. */
function fixedLength(stream: ReadableStream<Uint8Array>, count: number): ReadableStream<Uint8Array> {
  if (typeof FixedLengthStream !== 'function') return stream;
  const fixed = new FixedLengthStream(count);
  void stream.pipeTo(fixed.writable).catch(() => undefined);
  return fixed.readable;
}
