/**
 * Track B Loop 2: Levenshtein Distance & Text Similarity Benchmark
 *
 * Run: npx tsx benchmarks/opt-levenshtein-bench.ts
 *
 * Compares:
 * 1. Pre-Loop-2 Baseline (single-word 64-bit WASM for 16<=m<=64, n<=256, lim>=8; new Array().fill(Infinity) fallback)
 * 2. Optimized JS-only (prefix/suffix trim + limit<=1 fast path + reusable Int32Array + tight Ukkonen band)
 * 3. Production `levenshteinDistance` (Optimized JS + WASM multi-word Myers + WASM bandedFrom handoff)
 * 4. Cold WebAssembly compile + instantiate cost for `distanceBinary`
 */
import { performance } from 'node:perf_hooks';
import { levenshteinDistance as prodDistance } from '../src/utils/searchAlgorithms.js';
import { distanceBinary } from '../src/utils/distanceBinary.js';
import { jaccard, calculateTextSimilarity, tokenizeStripped, buildTFVector, cosineSimilarity } from '../src/utils/textSimilarity.js';

// Exact pre-Loop-2 baseline JS fallback (used whenever outside 16<=m<=64, n<=256, lim>=8)
function preLoop2BaselineJs(str1: string, str2: string, maxDistance = Number.POSITIVE_INFINITY): number {
  const limit = Number.isFinite(maxDistance)
    ? Math.max(0, Math.floor(maxDistance)) : Number.POSITIVE_INFINITY;
  if (str1 === str2) return 0;
  if (str1.length > str2.length) [str1, str2] = [str2, str1];
  const m = str1.length;
  const n = str2.length;
  if (n - m > limit) return limit + 1;
  if (m === 0) return n;

  let prev: number[] = new Array(m + 1).fill(Infinity);
  let curr: number[] = new Array(m + 1).fill(Infinity);
  for (let i = 0; i <= Math.min(m, limit); i++) prev[i] = i;

  for (let j = 1; j <= n; j++) {
    const start = Math.max(1, j - limit);
    const end = Math.min(m, j + limit);
    curr[0] = j <= limit ? j : Infinity;
    if (start > 1) curr[start - 1] = Infinity;
    let minimum = curr[0];
    for (let i = start; i <= end; i++) {
      curr[i] = Math.min(
        prev[i] + 1,
        curr[i - 1] + 1,
        prev[i - 1] + (str1.charCodeAt(i - 1) === str2.charCodeAt(j - 1) ? 0 : 1),
      );
      minimum = Math.min(minimum, curr[i]);
    }
    if (end < m) curr[end + 1] = Infinity;
    if (minimum > limit) return limit + 1;
    [prev, curr] = [curr, prev];
  }
  return Math.min(prev[m], limit + 1);
}

// Optimized JS-only (no WASM): prefix/suffix trim + limit<=1 + reusable Int32Array + tight Ukkonen band
const DP_INF = 0x3fffffff;
let optRow = new Int32Array(256);

function optJsOnly(str1: string, str2: string, maxDistance = Number.POSITIVE_INFINITY): number {
  const limit = Number.isFinite(maxDistance)
    ? Math.max(0, Math.floor(maxDistance)) : Number.POSITIVE_INFINITY;
  if (str1 === str2) return 0;
  if (str1.length > str2.length) [str1, str2] = [str2, str1];
  const rawM = str1.length;
  const rawN = str2.length;
  const diff = rawN - rawM;
  if (diff > limit) return limit + 1;
  if (rawM === 0) return rawN;
  if (limit === 0) return 1;

  let start = 0;
  while (start < rawM && str1.charCodeAt(start) === str2.charCodeAt(start)) start++;
  if (start === rawM) return diff;
  let mEnd = rawM;
  let nEnd = rawN;
  while (mEnd > start && str1.charCodeAt(mEnd - 1) === str2.charCodeAt(nEnd - 1)) {
    mEnd--;
    nEnd--;
  }
  const m = mEnd - start;
  const n = nEnd - start;
  if (m === 0) return n;
  if (limit === 1) return n === 1 ? 1 : 2;

  const effLimit = limit >= n ? n : limit;
  const halfSlack = (effLimit - diff) >> 1;
  if (optRow.length <= m + 1) {
    let cap = optRow.length;
    while (cap <= m + 1) cap *= 2;
    optRow = new Int32Array(cap);
  }
  const row = optRow;
  const initHi = m < halfSlack ? m : halfSlack;
  for (let i = 0; i <= initHi; i++) row[i] = i;

  for (let j = 1; j <= n; j++) {
    const chB = str2.charCodeAt(start + j - 1);
    let bandLo = j - diff - halfSlack;
    let bandHi = j + halfSlack;
    if (bandHi <= m) row[bandHi] = DP_INF;
    else bandHi = m;

    let diag: number;
    let left: number;
    if (bandLo <= 1) {
      bandLo = 1;
      diag = j - 1;
      left = j;
    } else {
      diag = row[bandLo - 1];
      left = DP_INF;
    }

    let rowMin = left;
    for (let i = bandLo; i <= bandHi; i++) {
      const above = row[i];
      const sub = diag + (str1.charCodeAt(start + i - 1) === chB ? 0 : 1);
      let best = above < left ? above + 1 : left + 1;
      if (sub < best) best = sub;
      row[i] = best;
      diag = above;
      left = best;
      if (best < rowMin) rowMin = best;
    }
    if (rowMin > effLimit) return effLimit + 1;
  }
  const ans = row[m];
  return ans > effLimit ? effLimit + 1 : ans;
}

function measure(iters: number, fn: () => number, rounds = 9): number {
  let acc = 0;
  for (let i = 0; i < Math.min(iters, 20); i++) acc += fn();
  const samples: number[] = [];
  for (let r = 0; r < rounds; r++) {
    const t0 = performance.now();
    for (let i = 0; i < iters; i++) acc += fn();
    samples.push(performance.now() - t0);
  }
  if (acc === -1) console.log(acc);
  samples.sort((a, b) => a - b);
  return samples[Math.floor(rounds / 2)];
}

function makeScattered(len: number, edits: number): [string, string] {
  const alphabet = 'abcdefghijklmnop';
  const aArr = Array.from({ length: len }, (_, i) => alphabet[(i * 7 + 3) % alphabet.length]);
  const bArr = [...aArr];
  for (let e = 0; e < edits; e++) {
    const pos = edits === 1 ? 0 : Math.floor((e * (len - 1)) / (edits - 1));
    bArr[pos] = bArr[pos] === 'z' ? 'y' : 'z';
  }
  return [aArr.join(''), bArr.join('')];
}

// 1. Cold init
const wasmBytes = Buffer.from(distanceBinary, 'base64');
const coldTimes: number[] = [];
for (let r = 0; r < 11; r++) {
  const t0 = performance.now();
  const mod = new WebAssembly.Module(Buffer.from(distanceBinary, 'base64'));
  new WebAssembly.Instance(mod);
  coldTimes.push(performance.now() - t0);
}
coldTimes.sort((a, b) => a - b);
console.log('=== Cold WebAssembly Init Cost (production distance.wasm, median of 11) ===');
console.log(`WASM binary size: ${wasmBytes.length} bytes (${distanceBinary.length} b64 chars; +${wasmBytes.length - 324} B vs prior 324 B)`);
console.log(`Cold decode + compile + instantiate: ${coldTimes[5].toFixed(4)} ms\n`);

// 2. review-bench.ts cases
console.log('=== review-bench.ts Cases (300 iters, median ms) ===');
{
  const a = 'ab'.repeat(256);
  const near = 'ac' + a.slice(2);
  const far = 'cd'.repeat(256);
  for (const [label, s1, s2, lim] of [
    ['near-match 512 cutoff 5', a, near, 5],
    ['non-match  512 cutoff 5', a, far, 5],
  ] as Array<[string, string, string, number]>) {
    const tBase = measure(300, () => preLoop2BaselineJs(s1, s2, lim));
    const tOpt = measure(300, () => optJsOnly(s1, s2, lim));
    const tProd = measure(300, () => prodDistance(s1, s2, lim));
    console.log(
      `${label} | Base=${tBase.toFixed(3).padStart(7)}ms | OptJS=${tOpt.toFixed(3).padStart(6)}ms | ` +
      `Prod=${tProd.toFixed(3).padStart(6)}ms | vs Base=${(tBase / tProd).toFixed(1)}x`
    );
  }
}

// 3. Adversarial scattered-edit sweep (0 common prefix/suffix)
console.log('\n=== Production levenshteinDistance vs OptJS vs Pre-Loop-2 Baseline (0 prefix/suffix trim) ===');
const cases: Array<[number, number, number, number]> = [
  [8, 3, Infinity, 5000],
  [32, 4, 5, 2000],
  [32, 12, Infinity, 2000],
  [64, 4, 5, 1000],
  [64, 20, Infinity, 1000],
  [128, 4, 5, 500],
  [128, 14, 16, 500],
  [128, 40, Infinity, 300],
  [256, 4, 5, 300],
  [256, 14, 16, 300],
  [256, 80, Infinity, 100],
  [512, 4, 5, 300],
  [512, 14, 16, 200],
  [512, 50, 64, 100],
  [512, 150, Infinity, 30],
  [2048, 4, 5, 100],
  [2048, 14, 16, 50],
  [2048, 50, 64, 20],
  [2048, 400, Infinity, 5],
];

for (const [len, edits, lim, iters] of cases) {
  const [s1, s2] = makeScattered(len, edits);
  const rOpt = optJsOnly(s1, s2, lim);
  const rProd = prodDistance(s1, s2, lim);
  if (rOpt !== rProd) throw new Error(`Parity mismatch len=${len} lim=${lim}: opt=${rOpt} prod=${rProd}`);
  const tBase = measure(iters, () => preLoop2BaselineJs(s1, s2, lim));
  const tOpt = measure(iters, () => optJsOnly(s1, s2, lim));
  const tProd = measure(iters, () => prodDistance(s1, s2, lim));
  console.log(
    `L=${String(len).padStart(4)} e=${String(edits).padStart(3)} lim=${(lim === Infinity ? 'Inf' : String(lim)).padStart(3)} (${String(iters).padStart(4)}x) | ` +
    `BaseJS=${tBase.toFixed(3).padStart(8)}ms | OptJS=${tOpt.toFixed(3).padStart(7)}ms | ` +
    `Prod=${tProd.toFixed(3).padStart(7)}ms | vs Base=${(tBase / tProd).toFixed(1).padStart(5)}x | vs OptJS=${(tOpt / tProd).toFixed(2).padStart(5)}x`
  );
}

// 4. textSimilarity microbenchmarks
console.log('\n=== textSimilarity.ts Microbenchmarks (median ms) ===');
{
  const bigSet = new Set(Array.from({ length: 1000 }, (_, i) => `tok${i}`));
  const smallSet = new Set(['tok0', 'tok5', 'tok999', 'other1', 'other2']);
  const baseJaccard = (a: Set<string>, b: Set<string>): number => {
    if (a.size === 0 && b.size === 0) return 0;
    let inter = 0;
    for (const t of a) if (b.has(t)) inter += 1;
    return inter / (a.size + b.size - inter);
  };
  const tBaseJ = measure(2000, () => baseJaccard(bigSet, smallSet));
  const tOptJ = measure(2000, () => jaccard(bigSet, smallSet));
  console.log(`jaccard(1000 vs 5, 2000x)         | Base=${tBaseJ.toFixed(3)}ms | Opt=${tOptJ.toFixed(3)}ms | Speedup=${(tBaseJ / tOptJ).toFixed(1)}x`);

  const doc1 = Array.from({ length: 200 }, (_, i) => `word${i % 80}`).join(' ');
  const doc2 = Array.from({ length: 200 }, (_, i) => `word${(i + 15) % 85}`).join(' ');
  const baseTextSim = (t1: string, t2: string): number => {
    const k1 = tokenizeStripped(t1);
    const k2 = tokenizeStripped(t2);
    if (k1.length === 0 || k2.length === 0) return 0;
    const all = new Set([...k1, ...k2]);
    return cosineSimilarity(buildTFVector(k1, all), buildTFVector(k2, all));
  };
  const tBaseS = measure(500, () => baseTextSim(doc1, doc2));
  const tOptS = measure(500, () => calculateTextSimilarity(doc1, doc2));
  console.log(`calculateTextSimilarity(200w, 500x)| Base=${tBaseS.toFixed(3)}ms | Opt=${tOptS.toFixed(3)}ms | Speedup=${(tBaseS / tOptS).toFixed(2)}x`);
}
