// A range transport for immutable byte parts of image-only PDFs.
export function createPartRange(pdfjs, spec, fetchPart, onError) {
  const cache = new Map();
  const controller = new AbortController();
  let failed = false;
  const load = index => {
    if (!cache.has(index)) {
      const part = spec.parts[index];
      if (!part) return Promise.reject(new Error('Invalid PDF part'));
      cache.set(index, Promise.resolve(fetchPart(part, controller.signal)).then(value => {
        const data = value instanceof Uint8Array ? value : new Uint8Array(value);
        if (data.byteLength !== part.size) throw new Error('Incomplete PDF part');
        return data;
      }));
    }
    return cache.get(index);
  };
  class PartsTransport extends pdfjs.PDFDataRangeTransport {
    constructor() { super(spec.length, new Uint8Array(0), true); }
    requestDataRange(begin, end) {
      if (failed || controller.signal.aborted) return;
      (async () => {
        if (begin < 0 || begin >= end || end > spec.length) throw new Error('Invalid PDF byte range');
        const first = Math.floor(begin / spec.chunkSize), last = Math.floor((end - 1) / spec.chunkSize);
        const pieces = await Promise.all(Array.from({length:last-first+1}, (_, i) => load(first+i)));
        if (controller.signal.aborted) return;
        const output = new Uint8Array(end-begin);
        let filled = 0;
        for (let i=first;i<=last;i++) {
          const part=pieces[i-first], start=i*spec.chunkSize;
          const from=Math.max(0,begin-start),to=Math.min(part.length,end-start);
          const bytes=part.subarray(from,to);output.set(bytes,filled);filled+=bytes.length;
        }
        if(filled!==output.length)throw new Error('Incomplete PDF range');
        this.onDataRange(begin,output);
      })().catch(error => { if (!failed && !controller.signal.aborted) { failed=true; onError(error); } });
    }
    abort() { controller.abort(); cache.clear(); }
  }
  return new PartsTransport();
}
