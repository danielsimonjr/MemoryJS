/**
 * Track B Loop 3: Production OptimizedInvertedIndex Benchmark
 *
 * Run: npx tsx benchmarks/opt-inverted-index-bench.ts
 *
 * Measures:
 * 1. Cold WebAssembly init cost for postingOps.wasm (477 bytes)
 * 2. Production OptimizedInvertedIndex (WASM resident slab vs OptJS fallback)
 *    vs faithful pre-Loop-3 baseline across balanced, unbalanced, 3-way intersect,
 *    and multi-term union on a 50,000-document Zipf corpus.
 */
import { performance } from 'node:perf_hooks';
import { OptimizedInvertedIndex } from '../src/search/OptimizedInvertedIndex.js';
import { postingOpsBinary } from '../src/utils/wasm/postingOpsBinary.js';
import { setPostingWasmEnabled } from '../src/utils/wasm/postingOpsKernel.js';

function lcg(seed: number): () => number {
  let s = seed >>> 0;
  return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
}

function medianMs(iters: number, fn: () => number, rounds = 9): number {
  let acc = 0;
  for (let i = 0; i < Math.min(iters, 5); i++) acc += fn();
  const samples: number[] = [];
  for (let r = 0; r < rounds; r++) {
    const t0 = performance.now();
    for (let i = 0; i < iters; i++) acc += fn();
    samples.push((performance.now() - t0) / iters);
  }
  if (acc === -1) console.log(acc);
  samples.sort((a, b) => a - b);
  return samples[Math.floor(rounds / 2)];
}

// Cold init for postingOps.wasm
const wasmBytes = Buffer.from(postingOpsBinary, 'base64');
const coldTimes: number[] = [];
for (let r = 0; r < 11; r++) {
  const t0 = performance.now();
  const mod = new WebAssembly.Module(Buffer.from(postingOpsBinary, 'base64'));
  const mem = new WebAssembly.Memory({ initial: 1 });
  new WebAssembly.Instance(mod, { env: { memory: mem } });
  coldTimes.push(performance.now() - t0);
}
coldTimes.sort((a, b) => a - b);
console.log('=== Cold WebAssembly Init Cost (production postingOps.wasm, median of 11) ===');
console.log(`WASM binary size: ${wasmBytes.length} bytes (${postingOpsBinary.length} base64 chars)`);
console.log(`Cold decode + compile + instantiate: ${coldTimes[5].toFixed(4)} ms\n`);

// Build 50,000-doc corpus
const NUM_DOCS = 50000;
const rand = lcg(42);
const docs: Array<[string, string[]]> = [];
for (let i = 0; i < NUM_DOCS; i++) {
  const terms: string[] = [];
  if (rand() < 0.5) terms.push('commonA');
  if (rand() < 0.5) terms.push('commonB');
  if (rand() < 0.5) terms.push('commonC');
  if (rand() < 0.1) terms.push('medA');
  if (rand() < 0.1) terms.push('medB');
  if (rand() < 0.01) terms.push('rareA');
  if (rand() < 0.001) terms.push('tinyA');
  terms.push(`bucket${i % 500}`);
  docs.push([`doc_${i}`, terms]);
}

// Faithful pre-Loop-3 baseline implementation for head-to-head comparison
const basePostings = new Map<string, Uint32Array>();
const baseIdMap = new Map<number, string>();
{
  const temp = new Map<string, number[]>();
  for (let id = 0; id < docs.length; id++) {
    baseIdMap.set(id, docs[id][0]);
    for (const t of docs[id][1]) {
      let arr = temp.get(t);
      if (!arr) { arr = []; temp.set(t, arr); }
      arr.push(id);
    }
  }
  for (const [t, arr] of temp) {
    arr.sort((a, b) => a - b);
    basePostings.set(t, new Uint32Array(arr));
  }
}
function baseIntersect(terms: string[]): string[] {
  const lists: Uint32Array[] = [];
  for (const t of terms) {
    const l = basePostings.get(t);
    if (!l || l.length === 0) return [];
    lists.push(l);
  }
  lists.sort((a, b) => a.length - b.length);
  let res = lists[0];
  for (let k = 1; k < lists.length; k++) {
    const b = lists[k];
    const tmp: number[] = [];
    let i = 0, j = 0;
    while (i < res.length && j < b.length) {
      if (res[i] === b[j]) { tmp.push(res[i]); i++; j++; }
      else if (res[i] < b[j]) i++;
      else j++;
    }
    res = new Uint32Array(tmp);
    if (res.length === 0) return [];
  }
  return Array.from(res).map(id => baseIdMap.get(id)!);
}
function baseUnion(terms: string[]): string[] {
  const all = new Set<number>();
  for (const t of terms) {
    const l = basePostings.get(t);
    if (l) for (const id of l) all.add(id);
  }
  return Array.from(all).map(id => baseIdMap.get(id)!);
}

// Build production OptimizedInvertedIndex (JS fallback & WASM resident)
setPostingWasmEnabled(false);
const jsIdx = new OptimizedInvertedIndex();
for (const [id, terms] of docs) jsIdx.addDocument(id, terms);
jsIdx.finalize();

setPostingWasmEnabled(true);
const wasmIdx = new OptimizedInvertedIndex();
for (const [id, terms] of docs) wasmIdx.addDocument(id, terms);
wasmIdx.finalize();

console.log('=== Production OptimizedInvertedIndex.intersect() (50,000 docs, median ms) ===');
for (const [label, query] of [
  ['Balanced 2-way (25K ∩ 25K)      ', ['commonA', 'commonB']],
  ['Balanced 3-way (25K ∩ 25K ∩ 25K)', ['commonA', 'commonB', 'commonC']],
  ['Medium 2-way (5K ∩ 5K)          ', ['medA', 'medB']],
  ['Unbalanced (500 ∩ 25K)          ', ['rareA', 'commonA']],
  ['Very unbalanced (50 ∩ 25K)      ', ['tinyA', 'commonA']],
  ['3-way rare∩med∩common           ', ['rareA', 'medA', 'commonA']],
] as Array<[string, string[]]>) {
  const iters = query[0] === 'commonA' ? 50 : 200;
  const tBase = medianMs(iters, () => baseIntersect(query).length);
  setPostingWasmEnabled(false);
  const tJs = medianMs(iters, () => jsIdx.intersect(query).length);
  setPostingWasmEnabled(true);
  const tWasm = medianMs(iters, () => wasmIdx.intersect(query).length);
  console.log(
    `${label} | Base=${tBase.toFixed(4)}ms | OptJS=${tJs.toFixed(4)}ms (${(tBase / tJs).toFixed(1)}x) | ` +
    `WASM-Res=${tWasm.toFixed(4)}ms (vsBase=${(tBase / tWasm).toFixed(1)}x, vsOptJS=${(tJs / tWasm).toFixed(2)}x)`
  );
}

console.log('\n=== Production OptimizedInvertedIndex.union() (50,000 docs, median ms) ===');
for (const [label, query] of [
  ['Union 2-way (25K ∪ 25K)    ', ['commonA', 'commonB']],
  ['Union 3-way (5K ∪ 5K ∪ 500)', ['medA', 'medB', 'rareA']],
] as Array<[string, string[]]>) {
  const tBase = medianMs(30, () => baseUnion(query).length);
  const tProd = medianMs(30, () => wasmIdx.union(query).length);
  console.log(`${label} | Base=${tBase.toFixed(3)}ms | Prod=${tProd.toFixed(3)}ms (${(tBase / tProd).toFixed(1)}x)`);
}
