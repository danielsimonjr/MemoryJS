# MemoryJS Optimization Log (`agy/opt-loop`)

Comprehensive record of every kept optimization, AssemblyScript WebAssembly kernel evaluation (both shipped winners and non-winners), end-to-end benchmark deltas, and package size impact across MemoryJS.

- **Branch**: `agy/opt-loop` (branched from `6bfb65d`, merged `origin/master` `ec60b49`)
- **Hardware / Runtime**: AMD Ryzen AI MAX+ 395 w/ Radeon 8060S (32 logical cores, 63.6 GiB RAM), Windows 11 x64 (`win32 10.0.26300`), Node `v26.15.1`, Bun `1.5.0`, AssemblyScript `0.28.8`
- **Methodology**: Every change was profiled against focused deterministic benchmarks (warm medians over 7–9 runs) and/or `benchmarks/baseline-bench.mjs` & `benchmarks/review-bench.ts`, fixed at the root cause, verified against `bun run build`, `bun run typecheck`, `bun run lint`, `node scripts/node-runtime-smoke.mjs`, `node scripts/consumer-smoke.mjs`, `repo-tools` doc gates, and the full Vitest CI test suite (`14,950+` tests), and committed atomically.

---

## 1. End-to-End Unified Baseline Comparison (`benchmarks/baseline-bench.mjs`)

Measured on the shipped `dist/` build (quiet machine before vs after all 21 optimization commits):

| Metric | Baseline (`6bfb65d`) | Final (`agy/opt-loop`) | Speedup / Delta |
|---|---:|---:|---:|
| Cold Import (`dist/index.js`, 7 fresh processes median) | 203.825 ms | **114.354 ms** (min 95.067 ms) | **1.78× faster (-43.9%)** |
| Cold Import RSS | 79.879 MiB | **73.063 MiB** | **-6.82 MiB (-8.5%)** |
| Write 2,000 entities (batches of 100, JSONL) | 796.138 ms (2,512 e/s) | **244.540 ms (8,179 e/s)** | **3.26× faster** |
| Basic search `observation` (`firstCallMs`, uncached) | 8.180 ms | **0.345 ms** | **23.7× faster** |
| Basic search `topic-7` (`firstCallMs`, uncached) | 4.566 ms | **0.473 ms** | **9.7× faster** |
| Basic search `no-such-term` (`firstCallMs`, uncached) | 3.899 ms | **0.949 ms** | **4.1× faster** |
| Basic search `entity-1234` (`firstCallMs`, incl. lazy `SearchManager` init) | 7.061 ms | **4.172 ms** | **1.69× faster** |
| Lock Wait (100 concurrent `addObservations`) p50 | 1,816.283 ms | **19.178 ms** | **94.7× faster** |
| Lock Wait (100 concurrent `addObservations`) p99 | 3,831.102 ms | **19.557 ms** | **195.9× faster** |
| Lock Wait (100 concurrent `addObservations`) max | 3,840.330 ms | **20.413 ms** | **188.1× faster** |
| Event Loop Delay p99 / max | 34.144 / 42.140 ms | **22.872 / 22.872 ms** | **1.49× / 1.84× lower** |
| Peak RSS after workload | 130.395 MiB | **83.383 MiB** | **-47.01 MiB (-36.1%)** |
| `reviewBench`: ABAC (100 rules, 4 conds, 100 attrs, 200 iters) | 7.586 ms | **0.135 ms** | **56.2× faster** |
| `reviewBench`: Fuzzy near match (512 chars, cutoff 5, 300 iters) | 17.320 ms | **1.328 ms** | **13.0× faster** |
| `reviewBench`: Fuzzy non-match (512 chars, cutoff 5, 300 iters) | 1.795 ms | **0.151 ms** | **11.9× faster** |

---

## 2. Package & Bundle Size Delta

Measured on `dist/` and `npm pack --dry-run --json`:

| Artifact Metric | Baseline (`6bfb65d`) | Final (`agy/opt-loop`) | Delta |
|---|---:|---:|---:|
| `dist/` total (incl. `.map` + `.d.ts`/`.d.cts`) | 54,395,406 B (51.88 MiB) | **21,993,983 B (20.97 MiB)** | **-59.6% (-32.40 MB)** |
| `dist/` excluding `.map` | 18,983,167 B (18.10 MiB) | **13,828,068 B (13.19 MiB)** | **-27.2% (-5.16 MB)** |
| `dist/` `.js` + `.cjs` only | 14,573,597 B (13.90 MiB) | **9,358,386 B (8.92 MiB)** | **-35.8% (-5.22 MB)** |
| `dist/index.js` transitive ESM graph | 45 files (2.81 MiB) | **11 files (1.72 MiB)** | **-75.6% files (-38.7% bytes)** |
| `npm pack` tarball | 13,044,408 B (12.44 MiB) | **5,678,355 B (5.42 MiB)** | **-56.5% (-7.37 MB)** |
| `npm pack` unpacked size / entries | 54,463,695 B (1,482 files) | **22,062,614 B (1,412 files)** | **-59.5% (-32.40 MB, -70 files)** |
| Embedded WASM kernels (raw bytes, 3 kernels) | 324 B (1 kernel) | **3,024 B (3 kernels)** | **+2,700 B (+0.0026 MiB)** |

---

## 3. Master Table of All Kept Wins (21 Atomic Commits)

| Module / Kernel | Operation | Before | After | Speedup | JS / WASM | WASM Crossover | Commit |
|---|---|---:|---:|---:|:---:|---|---|
| `ObservationManager` | 100 concurrent `addObservations` JSONL `lockWait` p99 / wall (`opt-storage-crud-bench`) | 1,217.9 ms wall (2,720 ms baseline p99) | **11.02 ms** wall (**4.39 ms** baseline p99) | **110.6×** (**619.3×** p99) | JS | — | `b20e73e` |
| `ObservationManager` | 100 concurrent `addObservations` SQLite | 70.01 ms | **2.44 ms** (→ **1.84 ms** in `1848712`) | **28.7×** (**38.1×** cum.) | JS | — | `b20e73e` |
| `GraphStorage` + `EntityManager` | JSONL `createEntities` (2,000 entities, batches of 100; 15→0 compactions, 8.9× less write amp) | 2,559.2 ms (A/B median) | **835.3 ms** (A/B median) | **3.06×** | JS | — | `b58ed0d` |
| `GraphStorage` + `indexes` + `graphCopy` | `jsonl_loadGraph_2000` / `borrowGraphView` / `deepCopyPlain` / `indexes_build_2000` | 68.60 / 3.76 / 1.86 / 12.65 ms | **17.46 / 1.37 / 0.92 / 8.32 ms** | **3.93× / 2.74× / 2.01× / 1.52×** | JS | — | `def1163` |
| `SQLiteStorage` + `nodeSqliteAdapter` | `loadCache` (2k e + 2k r) / `sqlite_loadGraph_2000` / `serializeExtensionFields` | 46.29 / 45.55 / 2.86 ms | **26.93 / 28.52 / 0.288 ms** | **1.72× / 1.60× / 9.93×** | JS | — | `1848712` |
| `TransactionManager` + `RelationManager` | `relationManager_queryAsOf_100` / `batchTransaction_500_mixed_ops` | 185.07 / 31.87 ms | **0.472 / 7.50 ms** | **392.1× / 4.25×** | JS | — | `263cbd7` |
| `BasicSearch` + `SearchFilterChain` | `searchNodes` uncached (broad) / `openNodes(5)` / `searchByDateRange` (2,000 entities) | 11.01 / 5.41 / 9.80 ms | **0.177 / 0.019 / 0.399 ms** | **62.2× / 284.7× / 24.6×** | JS | — | `88baed7` |
| `NGramIndex` | `build` (2,000 docs) / `query` selective / `query` broad | 247.85 / 1.48 / 4.14 ms | **19.47 / 0.250 / 0.939 ms** | **12.7× / 5.9× / 4.4×** | JS | — | `1588103` |
| `RankedSearch` + `TFIDFIndexManager` | Fallback warm / indexed selective / `HybridSearchManager` (2,000 entities) | 21.93 / 16.01 / 10.28 ms | **0.390 / 0.562 / 2.73 ms** | **56.2× / 28.5× / 3.8×** | JS | — | `fd5f23d` |
| `BooleanSearch` + `FuzzySearch` | `BooleanSearch` cache hit / uncached `AND+OR+NOT`; `FuzzySearch` selective (0.8) / typo (0.7) | 4.80 / 10.69 / 15.17 / 26.17 ms | **0.144 / 0.639 / 0.308 / 1.91 ms** | **33.3× / 16.7× / 49.3× / 13.7×** | JS | — | `1dda9c4` |
| `BM25Search` + `ProximitySearch` + `SymbolicSearch` + `HybridSearchManager` | `SymbolicSearch` / `ProximitySearch` / `BM25.buildIndex` / `HybridSearch` (2,000 entities) | 2.08 / 6.88 / 28.65 / 1.80 ms | **0.066 / 1.61 / 11.36 / 0.809 ms** | **31.5× / 4.3× / 2.5× / 2.2×** | JS | — | `d4f760d` |
| `ABACPolicy` | `evaluate` (100 rules, 4 conds, 100 attrs, 200 iters, `review-bench.ts`) | 7.064 ms | **0.078 ms** | **90.6×** | JS | — | `ced2b33` |
| `GraphTraversal` | `findConnectedComponents` / `findShortestPath` / `calculatePageRank` / `calculateBetweennessCentrality` | 31.33 / 40.54 / 65.15 / 45.01 ms | **0.805 / 1.24 / 3.27 / 2.21 ms** | **38.9× / 32.8× / 19.9× / 20.3×** | JS | — | `af6f09f` |
| `ContextWindowManager` | `compressForContext` medium / aggressive (~13 KB, 3 iters) | 64.95 / 70.35 ms | **6.92 / 8.05 ms** | **9.4× / 8.7×** | JS | — | `c814918` |
| `IOManager` + `csvFormat` | `exportGraph` GraphML / `importGraph` GraphML / `importGraph` CSV / `exportGraph` CSV | 64.78 / 114.56 / 72.49 / 22.69 ms | **10.35 / 36.37 / 26.98 / 12.85 ms** | **6.3× / 3.2× / 2.7× / 1.8×** | JS | — | `cb724d3` |
| `HierarchyManager` + `CompressionManager` | `getAncestors` / `getDescendants` / `getSubtree` / `findDuplicates` (600 entities) | 35.00 / 38.62 / 31.67 / 8.80 ms | **0.254 / 7.57 / 10.46 / 3.41 ms** | **137.8× / 5.1× / 3.0× / 2.3×** | JS | — | `9c0a141` |
| `schema.ts` + `schemas.ts` | `BatchCreateEntitiesSchema(50)` / `CreateEntitySchema` / `UpdateEntitySchema` / `EntitySchema` | 149.61 / 83.27 / 48.36 / 36.82 ms | **9.33 / 8.69 / 5.24 / 6.80 ms** | **16.0× / 9.6× / 9.2× / 5.4×** | JS | — | `e83bc78` |
| `tsup.config.ts` | Cold import `dist/index.js` (interleaved A/B) + `npm pack` tarball size | 398.5 ms / 12.44 MiB | **189.2 ms / 5.17 MiB** | **2.11× / -58.4% size** | JS/Build | — | `630d6c3` |
| `schema.ts` + `validators.ts` + `SchemaValidator` | Deep dot-path `required()` / invalid `CreateEntitySchema` / 8-rule validation | 1.55 / 23.81 / 10.59 ms | **0.479 / 9.60 / 4.89 ms** | **3.23× / 2.48× / 2.16×** | JS | — | `a9f7baa` |
| `vectorSim.wasm` (`VectorStore` + `QuantizedVectorStore` + `LSHVectorStore`) | `InMemoryVectorStore` (2000×768) / `QuantizedVectorStore` U8 (10000×768) | 2.14 ms (OptJS 2.05) / 108.7 ms (OptJS 11.11) | **0.226 ms / 1.469 ms** | **9.5×** (**9.07×** vs OptJS) / **74.0×** (**7.57×** vs OptJS) | **WASM (SIMD)** | `dim >= 16 && count * dim >= 4,096` | `6889ad5` |
| `distance.wasm` (`searchAlgorithms.ts` + `textSimilarity.ts`) | `review-bench` 512-char cutoff 5 near/non-match; scattered 512–2048 char Inf; `jaccard` | 16.04 / 1.65 / 186.9 / 21.40 ms | **1.33 / 0.134 / 2.11 / 0.508 ms** | **12.0× / 12.3× / 88.6× (46.4× OptJS) / 42.2×** | **WASM + JS** | Myers: `m >= 16 && m+n <= 32768 && lim >= (blocks===1?8:blocks*3)`; `bandedFrom`: `m>=64, n>=96, rem>=48` | `08ac1fc` |
| `postingOps.wasm` (`OptimizedInvertedIndex`) | Balanced 2-way `25K∩25K` / unbalanced `50∩25K` / `union` `25K∪25K` | 1.774 (OptJS 0.531) / 0.0758 (OptJS 0.0028) / 11.37 ms | **0.357 / 0.0015 / 0.771 ms** | **5.0×** (**1.49×** OptJS) / **49.0×** (**1.78×** OptJS) / **14.8×** | **WASM + JS** | `totalPostings >= 4,096` (resident slab) | `efaf2e4` |

---

## 4. AssemblyScript -> WebAssembly Section (Track B)

### Build Integration & Runtime Architecture
- **Compiler**: `assemblyscript` `0.28.8` (`asc` programmatic API via `scripts/build-wasm.mjs`), wired directly into `bun run build` (`node scripts/build-wasm.mjs && tsup && node scripts/emit-dts.mjs && node scripts/check-exports.mjs`).
- **Flags**: `--runtime stub --optimizeLevel 3 --shrinkLevel 0 --noAssert`, plus `--enable simd` for `vectorSim.ts` and `--importMemory` for resident-slab kernels (`vectorSim.ts`, `postingOps.ts`).
- **Distribution**: Each compiled `.wasm` binary is embedded as base64 in a TypeScript module (`src/utils/distanceBinary.ts`, `src/utils/wasm/vectorSimBinary.ts`, `src/utils/wasm/postingOpsBinary.ts`) with isomorphic decoding (Node `Buffer.from` + browser `atob` fallback), requiring zero runtime filesystem I/O in ESM, CJS, source/Vitest, or browser environments.
- **Fallback & Parity**: Every WASM kernel keeps its already-optimized JS path as fallback (when `WebAssembly` or SIMD is unavailable, compilation fails, inputs are below crossover, or float32 range overflow is detected) and has dedicated unit tests exercising **both** paths with verified parity.

### Shipped WASM Kernels

| Kernel | Source | Raw WASM | Cold Init (median of 11) | Crossover Threshold | Tolerance / Parity | Peak Speedup vs OptJS |
|---|---|---:|---:|---|---|---:|
| `vectorSim.wasm` | `tools/assembly/vectorSim.ts` | **1,151 B** | **0.0450 ms** (decode 0.002 + compile 0.010 + instance 0.033) | `dim >= 16 && count * dim >= 4,096` | `<= 6.4e-8` vs Float64 (exact Float64 below crossover & on overflow) | **9.98×** (F32), **7.66×** (U8 asymmetric) |
| `distance.wasm` | `tools/assembly/distance.ts` | **1,396 B** (+1,072 B vs prior 324 B) | **0.0296 ms** | Myers: `m >= 16 && m+n <= 32768 && effLimit >= (blocks===1 ? 8 : blocks*3)`; `bandedFrom` handoff: JS probes `effLimit+2` rows, hands off if `m>=64, n>=96, rem>=48, rem*(effLimit+1)>=256` | Exact integer parity (`0` diff) | **53.5×** (Myers 512c), **2.86×** (`bandedFrom`) |
| `postingOps.wasm` | `tools/assembly/postingOps.ts` | **477 B** | **0.0360 ms** | `totalPostings >= 4,096` (finalized contiguous slab in `WebAssembly.Memory`) | Exact `Uint32Array` parity | **2.11×** (`500 ∩ 25K`), **1.49×** (`25K ∩ 25K`) |
| **Total** | **3 kernels** | **3,024 B** (**+2,700 B net**) | **0.030–0.045 ms** | — | — | — |

### WASM Kernels Evaluated & NOT Shipped (and Why)

Every candidate kernel was first compared against an **already-optimized flat-typed-array JS** implementation (`benchmarks/opt-wasm-bench.ts`, `benchmarks/opt-levenshtein-bench.ts`, `benchmarks/opt-wasm-eval-bench.ts`):

1. **WASM Scalar F32 Vector Similarity (`batchCosineF32` without SIMD)**: `1.326 ms` vs `0.208 ms` SIMD-F32 at `2000×768` (`6.38×` slower than SIMD; only ~1.5× over OptJS). Superseded by 4×-unrolled `f32x4` SIMD.
2. **WASM SIMD F64 Vector Similarity (`f64x2`)**: `0.423 ms` vs `0.208 ms` SIMD-F32 at `2000×768` (`2.03×` slower, 2× memory bandwidth, +590 B binary) while `f32x4` already achieves `< 6.4e-8` max error vs Float64 reference.
3. **Copy-per-call WASM SIMD Vector Similarity**: Copying a `10000×768` matrix (30 MB) per search took `3.510 ms` vs `1.490 ms` resident (`2.36×` slower). Replaced by `--importMemory` lazy linear-memory residency.
4. **LSHVectorStore WASM Candidate Reranking**: Sparse random-key lookups from a `Map` cannot exploit contiguous linear memory without per-query gather copies; kept in optimized JS (flat `Float64Array` hyperplanes + cached norms).
5. **Unconditional WASM Banded DP for Narrow-Band Non-Matches (`512 chars, cutoff 5`)**: `1.353 ms` vs `0.097 ms` OptJS (`14×` slower!) because copying 1,024 UTF-16 units into WASM linear memory dwarfs the 6 rows required to reject a non-match. Replaced by an `O(limit²)` JS early-rejection probe that hands off surviving long near-matches to WASM `bandedFrom`.
6. **WASM Multi-Word Myers on Narrow Cutoffs (`L=2048, lim=5..64`)**: `37.1 ms` (Myers) vs `4.1 ms` (`bandedFrom`) at `lim=5` because Myers processes all `ceil(m/64)` blocks without early band cutoff. Routed via `effLimit >= blocks * 3`.
7. **Copy-per-call WASM Unbalanced Posting Intersection (`50 ∩ 50K`)**: `0.0046 ms` vs `0.0020 ms` OptJS (`0.43×` — 2.3× slower!) because copying the 50K-element `Uint32Array` (200 KB) dwarfs `50 × log2(1000)` galloping probes. Only the **resident** `PostingWasmSlab` wins (`0.0015 ms`, `1.32×–3.07×`).
8. **WASM BM25 / TF-IDF Batch Scoring (`10K–100K docs, 5 terms`)**: `0.0156–0.4737 ms` resident WASM vs `0.0285–0.7821 ms` OptJS (`1.25×–1.83×` raw kernel only). Dominated by random scatter-gather cache misses (`scores[docId]`, `docLens[docId]`), where V8 TurboFan achieves near-parity and packing `BM25Search`'s string-keyed `Map` postings into linear memory erases the small kernel margin.
9. **WASM Batch FNV-1a Hashing (`10,000 × 64B`)**: `0.6225–0.6655 ms` WASM vs `0.8483 ms` OptJS (`1.27×–1.36×` on pre-encoded bytes). V8 `Math.imul` already compiles to single-cycle multiplies, and UTF-16 → UTF-8 encoding overhead makes WASM slower on JS strings.
10. **WASM CSR Typed-Array PageRank (`f64`, 11 iterations)**: At `V=50K, E=500K`, `14.198 ms` resident WASM vs `14.808 ms` OptJS CSR (`1.04×` — effectively a tie!). Random scatter writes stall on L2/L3 cache latency identically in JS and WASM, and at small L1-fit graphs (`V=500..2K`), CSR construction from `RelationIndex` dominates total time.
11. **WASM CSR Brandes Betweenness Centrality (`f64`)**: `4.52–146.61 ms` WASM vs `5.47–161.93 ms` OptJS CSR (`1.09×–1.21×`). Dominated by BFS pointer-chasing and unpredictable data-dependent branches; V8 TurboFan CSR is within 9–10% of WASM `-O3`.
12. **WASM SIMD Bitset AND (`v128.and` + `popcnt`, `7.8×–10.6×` over OptJS) & 64-bit SimHash Hamming (`i64.popcnt`, `3.4×–4.9×` over OptJS)**: Both kernels demonstrated strong, clean WASM wins in `benchmarks/opt-wasm-eval-bench.ts`, but MemoryJS currently has no dense bitset index or 64-bit SimHash dedupe store in its public API, so neither was shipped to avoid dead bundle bytes.
