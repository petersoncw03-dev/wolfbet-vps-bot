import { parentPort } from 'node:worker_threads';
import { promisify } from 'node:util';
import zlib from 'node:zlib';

const gzipAsync = promisify(zlib.gzip);

parentPort.on('message', async ({ id, data, compactBuffers, useGzip }) => {
  try {
    let json;
    if (compactBuffers && compactBuffers.multsAb && compactBuffers.profitsAb) {
      const m = new Float64Array(compactBuffers.multsAb);
      const p = new Float64Array(compactBuffers.profitsAb);
      json = `{"mults":[${m.join(',')}],"profits":[${p.join(',')}]}`;
    } else {
      json = JSON.stringify(data);
    }
    if (useGzip) {
      const gz = await gzipAsync(Buffer.from(json), { level: zlib.constants.Z_BEST_SPEED });
      // Copy into dedicated ArrayBuffer so zero-copy transfer works for any payload size
      const ab = gz.buffer.slice(gz.byteOffset, gz.byteOffset + gz.byteLength);
      parentPort.postMessage({ id, ok: true, ab, gzipped: true }, [ab]);
    } else {
      const raw = Buffer.from(json);
      const ab = raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength);
      parentPort.postMessage({ id, ok: true, ab, gzipped: false }, [ab]);
    }
  } catch (err) {
    parentPort.postMessage({ id, ok: false, error: String(err?.message || err) });
  }
});
