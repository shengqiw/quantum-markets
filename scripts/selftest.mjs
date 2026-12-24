// Runs the page's physics self-test without a browser:  node scripts/selftest.mjs
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
const file = process.argv[2] || fileURLToPath(new URL('../index.html', import.meta.url));
const html = readFileSync(file, 'utf8');
const m = html.match(/<script id="physics">([\s\S]*?)<\/script>/);
if (!m) { console.error('physics block not found'); process.exit(2); }
const ctx = { Math, Float64Array, Float32Array, Map, String, console };
ctx.globalThis = ctx;
vm.runInNewContext(m[1], ctx, { filename: 'physics.js' });
const t0 = performance.now();
const res = ctx.QM.runSelfTest();
const ms = performance.now() - t0;
let bad = 0;
for (const r of res) { if (!r.ok) bad++; console.log((r.ok ? 'PASS  ' : 'FAIL  ') + r.name + '  [' + r.detail + ']'); }
console.log(`${res.length - bad}/${res.length} passed in ${ms.toFixed(0)} ms`);
process.exit(bad ? 1 : 0);
