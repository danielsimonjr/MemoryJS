# Active Cross-Repo TODO

Tracks in-flight work across `memoryjs`, `Memory-mcp`, and `workerpool`.
Marked items are complete; unmarked are open. Each item ends with a target
release where applicable.

## In progress

- [x] ~~**Docs sweep 2026-12-28 on branch `docs/sweep-2026-12-28` (uncommitted, per brief).**~~ (done, working tree of the sweep branch) Archived 166 completed plan, spec and sprint-backlog files (104 Markdown with evidence notes, 62 sprint JSONs) to `docs/archive/` with per-file evidence notes (versions and PR numbers verified against `git log`, the CHANGELOG and `src/`); struck 51 completed `todo.md` rows with evidence (the JSON-import schema item verified fixed in `src/utils/schemas.ts`); revised `docs/roadmap/ROADMAP.md` (MEM-05 PostgreSQL shipped v2.6.0, zero-runtime-dependency section, fresh links) and repointed the links in `future_features.md`, `FEASIBILITY_REPORT.md`, `docs/architecture/AGENT_MEMORY.md` and `docs/planning/PROCEDURAL_GRAPH_FEATURE_PLAN.md`; rewrote `docs/README.md` as the active-docs index; added `tools/README.md` (no tool moved). Left in place: the three docs still cited from `src`/test doc comments. Verified with a repo-wide broken-link scanner (0 hits among active docs) and `tools/plan-doc-audit` (exit 0, 0 unchecked items). No source, tests, package versions, CI or LICENSE changes; repo CHANGELOG untouched per the brief.

- [x] ~~**Find and fix the test temp-folder leaks the leak gate reports.** The gate failed local full-suite runs on one new folder each (`memoryjs-ledger-*` from `ObservationManager.events.test.ts`, `memoryjs-jsonl-*` with an empty `memory.jsonl.tmp.*`) while every test passed.~~ Decide by evidence whether a write that lands after an awaited call is a product defect (`TransitionLedger.attachToEmitter` appends without a way to wait). Audit every test that removes its folder before it closes or drains what it opened. Make the gate name the test file of a leaked folder. Remove the old `memoryjs-*` folders from past runs. Done: each run has its own temp folder and the gate names the test file of a leftover entry. `ManagerContext.closeAsync()` waits for the background writes of the context, with a time bound, and `TransitionLedger` has `flush()`. `MEMORYJS_LATE_WRITE_PROBE=<ms>` finds a write that starts after its folder was removed.

- [ ] **A closed context refuses reads and writes (`ContextClosedError`) with every sidecar gated: for the next major.** A partial refusal is worse than none, so the minor release keeps the 6.0.0 behaviour after close. A full contract must close these holes: a transition ledger first built after the close still appends and makes its folder; the column-store mirror write is not gated (an un-awaited `close()` then a folder removal gets the folder back); the audit log, backups, saved searches, exports, the skill publisher and the tiered index write after the close; `ctx.batch()` on JSONL resolves `{ success: false }` where SQLite rejects; a scheduler or dream engine built or started after the close runs; a no-op write after the close resolves; the SQLite storage opens the database again on a later async read or write, and a refusal of reads must be in the Breaking entry with a message that says read, not write.

- [x] ~~**Bind REST request input in one place (`RestRouter.dispatchRoutes`).** Filed 2026-12-11.~~ Verify with a test per case whether a caller can change identity, authorisation, the target entity or a server limit through `params`, `query` or `body`; the router builds the handler request from caller-supplied `params` merged with the matched route parameters. Fix at the root: the router owns `params`, `query` values are own strings in a null-prototype object, reserved keys (`__proto__`, `constructor`, `prototype`) get 400, a caller `params` value that differs from the matched value gets 400, and a documented request of every default route still succeeds. Branch fix/rest-dispatch-params. DONE: `bindInput` builds the handler request for `dispatch` and `serve`; `dispatch` hands the handler one JSON copy of the body; failing tests first, one new test file; a body or query key never changed identity or the target entity (pinned by tests), and the real defects were caller `params` reaching handlers, non-string query values (500 on an array `q`) and reserved keys.
- [x] ~~**Governed writes for the agent-side managers.** Filed 2026-12-10.~~ About 20 agent managers write through the storage directly, so a deny policy and the audit log do not see their writes. Inventory every direct storage write outside the governed managers, add one governed write gate with a caller actor and a documented system-writer actor, route the managers through it with a failing test per manager first, make batch creates and `EntityManager.createEntities` share one create routine (parity test), decide the four unpersisted `UpdateEntitySchema` fields, and name the new type-only cycle. Branch fix/agent-manager-governance. DONE: the agent-side managers of ManagerContext write through one governed write gate (src/core/governedStorage.ts) with a caller actor or a system:<Component> writer; batch and manager creates share prepareEntityForCreate (parity test); allowedRoles, visibleFrom and visibleUntil persist on both backends and freshnessScore left the update schema. The type-only cycle count rose from 16 to 26 in the generated graph, all through imports that master already has (GraphStorage, TransactionManager, IOManager, EntityManager); no cycle runs through the new module.
- [x] ~~**Fix sixteen defects in `src/adapters` (ten security, six correctness).** Filed 2026-12-10.~~ S1 scope bypass by a non-canonical path, S2 caller-supplied `req.auth`, S3 forged `status` on a request, S4 reserved-key scan depth, S5 internal text in tool errors, S6 500 for a bad request target, S7 header letter case, S8 non-string headers reject `dispatch`, S9 clock step back locks out, S10 scoped 409 existence leak; C1 repeated query keys, C2 media type parse, C3 log levels, C4 `maxBytes` validation, C5 shared `inputSchema`, C6 observer failure changes the tool result. Done 2026-12-10 on branch `fix/adapter-security-defects`: S1-S9 and C1-C6 fixed; S10 kept as the documented contract with a security note.
- [x] ~~**Fix three leftovers of the import and export fix (PR 378).** Filed 2026-12-10.~~ (1) GraphML: write a tab, a line feed and a carriage return in a node id, a source and a target as a character reference, write a carriage return in element text as a character reference, and read numeric character references in one pass. (2) Refuse a prospective lifecycle whose `fireCount` contradicts `maxFireCount` in the create schema and in the JSON import. (3) Validate each entity of a batch or transaction create with the create schema, as `EntityManager.createEntities` does. Each item: failing test first, one commit per item, one CHANGELOG entry. Done: items 1 to 3 and three related defects are fixed, one commit each, with a failing test first: GraphML character references (read and write), the fire count against the cap in the create schema and the JSON import, the create schema for batch and transaction creates, the reserved names and the governance create check for batch and transaction creates, a carriage return in RDF/XML text, and `ProspectiveMemoryManager.cancel()` keeping the fire count.
- [x] ~~**Fix eight import and export defects in `IOManager` and `StreamingExporter`.** Filed 2026-12-10.~~ A reader of the rewritten files reported eight candidates, each to be decided with evidence and fixed with a failing test first: (1) a raw `importance` in GraphML (and any other field written raw into GraphML, GEXF, RDF/XML or the HTML page); (2) a call-stack overflow in GEXF export for a large graph (an array spread into `push(...)`); (3) CSV import splits a quoted field that holds a line break and drops the broken records without an error; (4) JSON import drops an entity that has an unknown key without an error; (5) Mermaid (and DOT, GraphML, GEXF, HTML) node ids collide for names that sanitise alike; (6) the CSV formula guard changes data on a round trip; (7) DOT labels show a literal backslash-n; (8) `visualizeGraph({ outputPath })` has no path guard. Also restore the `@private` tag on `entityToCSVRow`. Branch fix/io-export-import-defects. DONE: the eight defects and the follow-up items are fixed on branch `fix/io-export-import-defects`, each with a failing test first; see the CHANGELOG entries under Unreleased.
- [x] ~~**Rewrite `IOManager` and `StreamingExporter` from a behaviour specification.** Filed 2026-12-10.~~ Replace `src/features/IOManager.ts` and `src/features/StreamingExporter.ts` with a smaller rewrite that keeps every public name, signature and behaviour (2,474 lines and 21,753 tokens before, 1,610 lines and 16,423 tokens after). Gates: typecheck, lint, build, the public declaration comparison, the doc-tag comparison, the full suite, the architecture and doc checks, and `repo-tools clones` before and after. DONE 2026-12-10. Branch refactor/nanolize-features-io. The two files hold the verified rewrite, byte for byte (blob ids 8f37c1a7 and 97bd1d52); the index stores LF like every other `src` file. The rewrite passes 2,030 frozen checks written against the original files. Typecheck, lint, build, the doc-comment gate, the architecture check, the census and duplicate checks pass, and the full suite passes (13795 passed, 53 skipped, 0 failed). A TypeScript-checker comparison of the 28 exported names and of every class member finds the same types, except two private differences that no declaration shows: three validation helpers rename parameters, and `StreamingExporter.writeStreamed` takes a callback of a different internal type. The emitted declarations of `StreamingExporter` are byte-equal; `IOManager` loses one duplicate `VisualizeOptions` declaration of the same four optional properties. The `@experimental` and `@throws` tags are unchanged; the `@param`, `@returns` and `@example` tags and one `@private` tag are gone. `repo-tools clones` reports the same exact groups before and after (20 at 25 nodes, 0 at 50) and two fewer near pairs at 25 nodes (229 before, 227 after; 9 and 9 at 50).
- [x] ~~**Rewrite `ManagerContext` and its eight facades from a behaviour specification.** Filed 2026-12-10.~~ Replace `src/core/ManagerContext.ts` and the eight facades under `src/core/context/` with a smaller rewrite that keeps every public name, signature and behaviour (2,994 lines and 31,547 tokens before, 1,870 lines and 18,940 tokens after). Gates: typecheck, lint, build, the public declaration comparison, the full suite, the architecture and doc checks, and `repo-tools clones` before and after. DONE 2026-12-10. Branch refactor/nanolize-core-context. The nine files hold the verified rewrite plus the stability tags of the original (comments only, proved by a comment-free print of each file); the rewrite passes 1,101 frozen checks written against the original files. Typecheck, lint, build, the architecture and doc checks, and the full suite (13766 passed, 8 skipped; run before the comment-only tag restore) pass. A semantic comparison of the emitted declarations finds the same type for each of the 167 public class members. `repo-tools clones` reports the same groups and pairs before and after (20 exact groups and 229 near pairs at 25 nodes; 0 and 9 at 50).
- [x] ~~**Six leftovers of the loaded-guaranteed reads fix (PR 373).** Filed 2026-12-10.~~ (1) `AmrSync` tests take about 1 s each (84.8 s for 88): measure and fix the cost. (2) Merge the private `BM25Search.tokenize` into the utils `tokenize` if the output is byte-identical. (3) Prove that the short SQLite open busy timeout (`SYNC_OPEN_BUSY_TIMEOUT_MS`) has a test that fails without it, or remove it. (4) Run the PostgreSQL storage tests against a real database if one is available, and add two env-guarded integration tests. (5) Add an mmap lane to `segmentModeEntryPoints.test.ts` and `readsOnFreshContext.test.ts`. (6) `WorkThreadManager` legacy migration retries after a failed rewrite. DONE 2026-12-10. Branch fix/pr373-leftovers. (1) Cause measured: 543 git processes took 57 s of the 69 s file. The branch removes the fixture processes, git auto maintenance and one rev-parse per write; the timing comparison is not clean (other load on the machine), so repeat it on a quiet machine. (2) Merged; a test pins the output. (3) Stall reproduced (a row without an id plus a write lock) and pinned by a test; the short timeout stays. (4) No PostgreSQL on this machine; two guarded tests added; the row for real-database tests stays open. (5) mmap lane added; no method needed a fix. (6) Fixed.
- [x] ~~**Loaded-guaranteed index reads in both storage backends.** Filed 2026-12-10.~~ Sync index reads (`getEntityByName`, `hasEntity`, the relation lookups) on a storage that has not loaded its file return not-found, so agent managers report missing records, skip writes or write over a stored record. Make every sync index read load the file first, probe each reported manager on a fresh context over a stored file, and fix the `__proto__` write, the `ToolCallObserver` error swallow and the `RevisionValidator` literal. DONE 2026-12-10. Every sync index accessor of GraphStorage loads the JSONL file on a cold cache, and every one of SQLiteStorage opens the database; segment mode throws StorageNotLoadedError when segment files exist. 26 probes over 13 manager methods fail before and pass after on both backends. The `__proto__` copies and digests are fixed, the `ToolCallObserver` item is not a bug (it awaits `recordOutcome`; only the interaction-log append is fire-and-forget), and the learning files import the shared `UNCATEGORIZED`. Open: a stored prospective intention loses `trigger`, `action` and `lifecycle`.
- [x] ~~**Nanolize pilot: search-planning rewrite.** Filed 2026-12-09.~~ Replace 11 files under `src/search/` (the query parser, analyzer, planner, plan cache, plan formatter, query logger, early-termination manager, parallel executor, LLM planner, LLM executor and reflection manager) with a from-scratch rewrite that keeps the public names, signatures and behaviour at about half the size, to test whether the smaller code passes the full suite unchanged. DONE 2026-12-09. The 11 files are replaced byte for byte; typecheck, lint, build and the full suite (13585 passed, 6 skipped) pass, and `repo-tools clones . --min-nodes=25` reports 19 exact groups and 216 near pairs (222 before).
- [x] ~~**Docs: one release procedure that matches the publish workflow.** Filed 2026-12-04.~~ `.claude/commands/RELEASE.md` named `npm version` and a local `npm publish`, `docs/development/RELEASE_PROCESS.md` carried a v5.0.0 header and the same steps, and seven guides under `docs/guides` carried a hand-written `Version: 4.5.0` header. DONE 2026-12-04. The procedure now lives once, in `RELEASE_PROCESS.md`; `RELEASE.md` links to it; the guide headers link to the CHANGELOG and carry no number; `tests/unit/scripts/release-docs.test.ts` guards the three points. No gate or test read the guide headers.
- [x] ~~**API: a consumer can build a schema for the three validate functions.** Filed 2026-12-04.~~ `validateWithSchema`, `validateSafe` and `validateArrayWithSchema` took the class type of the in-repo schema module, and the package root exports no schema builder. Fixed by a structural parameter type (`SafeParseSchema<T>`): any object with a Zod-style `safeParse` works, including a schema of `zod` 3 or 4. The built package is checked by `scripts/consumer-smoke.mjs` (runs after the build in CI).
- [x] ~~**Clones at 25 nodes, outside AMR: 40 exact groups and 3 text-identical groups.** Filed 2026-11-11 21:05 from the AMR phase 5 scan (`repo-tools clones .~~ --src=src --min-nodes=25`). None holds an AMR unit. Read both bodies of each group; merge the real duplicates, tests first, one commit per area. Done: the triage merged or fixed each group that is a real duplicate (40 to 19 exact groups, 3 to 0 text-identical groups, 326 to 216 near pairs at 25 nodes). The triage declined the 19 groups that stay: each pair differs in contract or owner.
- [x] ~~**AMR phase 6: CLI `memory amr ...`, `createAmrTools` adapter, docs.** Filed 2026-11-11 21:40.~~ See `docs/roadmap/AGENT_MEMORY_REPO_PLAN.md` Phase 6. (done, AMR phases 1-6 shipped: src/features/amr/, src/cli/commands/amr.ts)
  - Five-axis 2026-11-11: speed: hand-edit scale is fine; measured once each, `git status --untracked-files=all` on 5000 new files takes 165 ms (21.8 B/file), `commitAmrEdits` on 5000 new files takes 69 s, the check loop on 2000 files in one folder takes 9.3 s. Stability: CLI exit rules set `process.exitCode` (no `process.exit` after output in `amr.ts`). Reliability: `commitAmrEdits` refuses MM, AM and AA entries (staged text lost on a failed commit; AA committed conflict markers). Security: no check reordered; a file above the size limit is refused before it is read. Maintainability: one tool-set shell (`makeToolSet`) for the Recursa and AMR adapters; one `AMR_COMMIT_MESSAGE_MAX_CHARS`. Deferred: the rows below.
- [ ] **AMR: GitRunner has no stdout cap.** Filed 2026-11-11. Status output is 21.8 B/file (one 5000-file run); the 30 s git timeout bounds it. Add a cap only with a measured need. 2026-11-12: cat-file blob now reads blob bytes, but only after cat-file -s holds the blob to the size limit, so blob stdout is bounded by sizeLimitOf per file.
- [x] ~~**AMR: `AmrSync` test F11 (1000+ relations) times out at 60 s under the full suite.** Filed 2026-11-12.~~ Alone it takes 8.3 s on master and 9.0 s on the branch, so it is not a regression; under full-suite load it ran past 60 s once. Find what makes it 7x slower under load before any timeout change. DONE 2026-11-12: the cause was one createEntities call (one full storage save) per new file; Windows CI took 11 s and once past 60 s. Import now creates entities in batches: 1002 files 5.6 s -> 0.9 s.
- [x] ~~**AMR: `planTarget` readdir is quadratic.** Filed 2026-11-11.~~ One readdir per segment per file: the check loop takes 9.3 s for 2000 new files in one folder, `commitAmrEdits` takes 69 s for 5000 (single runs). Shared with `writeAmrFiles`. DONE 2026-11-12 (branch amr-staged-check): one readdir per folder per batch. 5000 files in one folder: check loop 14.4 s -> 7.2 s, commitAmrEdits 54.6 s -> 48.5 s (git add 38 s unchanged).
- [ ] **CLI: `process.exit(1)` after JSON output in other command files.** Filed 2026-11-11. `audit.ts`, `cache.ts`, `check.ts`, `decision.ts`, `diag.ts`, `doctor.ts`, `exclusion.ts`, `graph.ts`, `maintenance.ts` call `process.exit(1)` after the output. On a POSIX pipe, queued stdout can be lost (Node docs). Use `process.exitCode = 1` as `amr.ts` does.
- [x] ~~**AMR: secret scan and `git add` read a file at different times.**~~ (done, branch amr-staged-check) Filed 2026-11-11. A change by another process between the scan and `git add` is not scanned. `git add` stores a symlink as a link. Reasoned, not probed. DONE 2026-11-12 (branch amr-staged-check): after git add, ls-files -s checks mode (100644/100755 only) and the blob oid against the scanned bytes; a differing blob is size-checked, then rescanned. Remaining gap: a process writing the index between the check and git commit.
- [ ] **CLI: a bad `--storage` path exits 0.** Filed 2026-11-11. `memory -s <dir>/../x.jsonl amr check <root>` prints `Unhandled promise rejection: FileOperationError ... Path traversal` and exits 0 (built CLI). The context is built outside the catch of `runAction`.
- [ ] **AMR tools ignore AbortSignal after start.** Filed 2026-11-11. `createAmrTools` reads the signal only before a tool starts; the AMR modules take no signal.
- [x] ~~**AMR phase 5: `repo-tools clones` and code simplifier over the phase 1-4 AMR code.** Filed 2026-11-11 21:40.~~ See `docs/roadmap/AGENT_MEMORY_REPO_PLAN.md` Phase 5. DONE 2026-11-11. Five-axis 2026-11-11: speed: `writeAmrFile` costs about 0.66 s per write (8 git calls of about 82 ms); the combined rev-parse would save about 70 ms and was declined. Stability: the concurrent-writes test timed out under full-suite load; it now uses 3 + 2 writes. Reliability: fixed `checkAmr` skipping `.MD` files and the NFD namespace second file. Security: no check reordered; the reserved-name and path-compare rules now have one source each. Maintainability: clones at --min-nodes=12 over the AMR code went from 2 exact groups and 2 near pairs to 0 and 0; the scoped `--src=src/features/amr` run failed on both flag forms, so the counts come from a whole-`src` run filtered to AMR. Declined: one walker for `checkAmr` and `walkAmrMarkdown` (five contract differences, one a symlink check); a shared `sectionEnd` helper (byte-exact `MEMORY.md` risk). Left: `walkAmrMarkdown` skips a symlinked note with no warning.
- [x] ~~**AMR phase 4: front matter parser, `exportAmr`, `importAmr` (dry-run by default).** Filed 2026-11-11 19:30.~~ See `docs/roadmap/AGENT_MEMORY_REPO_PLAN.md` Phase 4.
- [x] ~~**AMR phase 3: `GitRunner`, secret scanner, confined writer.** Filed 2026-11-11 16:55.~~ See `docs/roadmap/AGENT_MEMORY_REPO_PLAN.md` Phase 3.
- [x] ~~**AMR phase 2: confined reader, `loadAmrContext`, `checkAmr` (read-only).** Filed 2026-11-11 15:05.~~ Stacked on phase 1 (PR 330).

- [x] ~~**JSON import drops entities with optional fields (pre-existing).**~~ (done, EntitySchema now covers the optional fields including validFrom and observationMeta - src/utils/schemas.ts) Filed 2026-11-11 14:40 from the AMR phase 1 review. `EntitySchema` is `.strict()` and lacks `ttl`, `confidence`, `projectId`, `validFrom`, `version` and `observationMeta`, so `importGraph('json')` skips those entities with `errors: []`. Also `deleteObservations` leaves the orphan `observationMeta` entry. Fix the schema class, not one field; report every skipped entity.

- [x] ~~**AMR phase 1: `observationMeta[].meta` field and `AmrCodec`.** Filed 2026-11-11 12:45.~~ See `docs/roadmap/AGENT_MEMORY_REPO_PLAN.md` section 5. (done, AMR phases 1-6 shipped: src/features/amr/, src/cli/commands/amr.ts)

- [x] ~~**Plan: Agent Memory Repo (AMR) support.** Filed 2026-11-11 12:05.~~ Write `docs/roadmap/AGENT_MEMORY_REPO_PLAN.md` from the relay review of github.com/AgentMemoryRepo/agentmemoryrepo. Implementation phases follow as separate rows. (done, docs/roadmap/AGENT_MEMORY_REPO_PLAN.md)

- [x] ~~**Flaky: `known-issue-fixes.test.ts` times out on windows/node-24 under full-suite load.**~~
      Found by the 2026-09-07 02:18 patrol. Nightly run 34094099357, leg
      `ci (windows-latest, 24)`; the other five legs passed. Two failures, both timeouts:
      `100 concurrent addObservations on the same entity all land` — **`AsyncMutex acquire
      timeout (30000ms)`** at `src/utils/AsyncMutex.ts:56` — and `shadow column store sees
      every concurrent observation` — test timed out at 30000ms.

      **Not a regression, and not dismissible as noise.** The SAME commit `2a6fe6ea` ran three
      times: green 09-05 (push), green 09-06 (schedule), red 09-07 (schedule). Identical code.
      Reproduced against: nothing — I ran that file 3/3 green locally on Windows with the
      identical commit and node v24.19.0, so it does not fail in isolation. CI runs it inside
      the full 321-file suite, so the variance source is **contention**: 100 serialized
      mutex acquisitions, each doing file I/O, against a 30 s budget on a shared runner.

      **MEASURED 2026-09-07 — the question this item was blocked on is answered.**
      Acquire-wait vs queue depth, on the real `addObservations` workload, this machine:

      | depth | total | worst acquire | per-op |
      |---|---|---|---|
      | 10 | 55 ms | 55 ms | 5.5 ms |
      | 50 | 262 ms | 262 ms | 5.2 ms |
      | 100 | **506 ms** | 505 ms | 5.1 ms |
      | 200 | 841 ms | 840 ms | 4.2 ms |

      **The mutex does NOT degrade non-linearly — per-op is flat at ~5 ms and total is linear
      in depth**, which is correct for a serializing lock. So the suspicion in the original
      entry is disproved: 100 acquisitions should cost ~0.5 s, and CI hit 30 s, meaning that
      runner was roughly **59x slower** than this box. That is contention, not a lock defect.

      **But the measurement exposes a real design contradiction, which is the thing worth
      fixing.** The timeout starts at ENQUEUE, not on reaching the head of the queue — so the
      tail waiter's 30 s must cover the ENTIRE drain (confirmed: worst-acquire == total at
      every depth). The effective per-operation budget is therefore `30 s / N`, and the class's
      own defaults collide: with `maxQueueLength = 1000`, a full queue allows just **30 ms per
      operation**. At the measured 5 ms that survives; under CI's ~59x slowdown it does not,
      and 100 items is almost exactly where it breaks — which is why this test, at depth 100,
      is the one that fails.

      **Recommended fix (a semantics change, so it is Daniel's call, not a drive-by):** start
      the deadline when the waiter reaches the HEAD of the queue, so the timeout bounds "how
      long one critical section may take" rather than "how long every predecessor takes". A
      queue-position-scaled deadline is the weaker alternative.

      **Do not widen the 30 s timeout to close this.** That is the fix that hides the question
      worth answering: whether 100 serialized acquisitions SHOULD take anywhere near 30 s, or
      whether the mutex is degrading non-linearly under load. A budget tuned to a quiet runner
      is the same defect class as a gate that measures the machine instead of the code. Decide
      that with a measurement of acquisition time vs. queue depth first.


      **RESOLVED 2026-09-13 — the recommended fix was taken, not the timeout widen.**
      `AsyncMutex` armed its deadline at ENQUEUE, so a waiter's budget had to cover every
      predecessor's critical section too; the effective per-op budget was `timeoutMs / depth`,
      which at `maxQueueLength` 1000 allowed 30 ms per operation and collided with the class's
      own defaults. The deadline now starts when a waiter reaches the HEAD of the queue, so it
      bounds one critical section and reports a stalled holder rather than a deep queue.
      Regression test `bounds the wait by the critical section ahead, not the whole drain`
      fails on the old code and passes on the new; `known-issue-fixes.test.ts` 7/7 green.

- [x] ~~**Release v3.4.0**~~ (2026-08-29) — tagged, GitHub release, `npm publish` verified via `npm view dist-tags` = 3.4.0.
      Original item:
- [x] ~~**Release v3.4.0** — cut the accumulated `[Unreleased]` work (adapter.write/onWrite seam,~~
      Dependabot auto-merge, CI matrix, nightly CI, duplicate-heading fix). Minor bump: the section
      carries `Added` entries, and 0.x rules do not apply here (this package is past 1.0).
      Gate before tagging: typecheck + lint + `test:ci` + build. Then tag, GitHub release, and
      `npm publish` — @danielsimonjr/memoryjs is already on npm at 3.3.2, and the ZBOOK is the only
      machine holding the credential.

## Workerpool slow-build investigation

Documenting findings for future cycles in this repo:

- **`npm run build` takes ~40 minutes** on this Windows/Dropbox machine.
  The bottleneck is AssemblyScript / WebAssembly compilation (multiple
  output formats: `workerpool.wasm`, `workerpool.debug.wasm`,
  `workerpool.esm.wasm`, `workerpool.raw.wasm` + the matching `.wat`
  text-format files). The Rollup bundling step itself is sub-minute;
  TS compilation is ~1–2 minutes. WASM is the rest.
- **Tests can run without the build.** `test/js/Pool.signal.test.js`
  imports `Pool` directly from `src/js/Pool` (CommonJS) instead of the
  rollup-bundled `dist/workerpool.js`. That dropped the full test cycle
  from ~8 s (against dist) and skipped the 40-minute rebuild between
  iterations. Pattern: use `require('../../src/js/Pool')` for new
  JS tests where the bundled helpers aren't needed.
- **`prepublishOnly` runs the full build + tests on every publish.**
  When the publish is from a known-good state, `npm publish
  --ignore-scripts` skips it. Used safely here after a manual
  build + test cycle.
- **Override / direct-dep mismatch**: `package.json` declared both
  `@rollup/plugin-terser` and `rollup` as direct dependencies AND
  in `overrides` with different version ranges. npm publish refused
  with `EOVERRIDE`. Bumped the direct deps to satisfy the override
  ranges. Pre-existing — happened on first publish from a clean lockfile.

## Backlog (offered but not yet picked)

- [ ] Vector-DB drivers (memoryjs P2 roadmap, MEM-06): Pinecone / Weaviate / Qdrant adapters.
- [ ] Wire `batchProcessViaWorkers` into a real agent-system consumer (entropy filter or pairwise similarity batch) to demonstrate the pattern end-to-end.
- [ ] Optional Memory-mcp surface: `worker_stats` MCP tool exposing `WorkerTaskManager.getStats()` so MCP clients can observe queue + pool state. Marginal value; defer unless asked.
- [x] ~~Real-database integration tests for PostgreSQLStorage under `MEMORYJS_TEST_PG_URL` (currently only unit-tested via the mocked `pg` module).~~ DONE 2026-12-10: `bun run test:postgres` runs 42 tests on a portable PostgreSQL 18.7 server (no install, service or Docker) and the CI job `postgres (18)` runs them on a service container. They found and fixed ten defects that the mock cannot show: invalid schema DDL (every operation failed on every real server), a catalog race on concurrent first start, a schema-blind column check, an array sent to a JSONB column, NUMERIC rounding, an INTEGER ttl, the tsvector size limit, an unstable row order, a cached failed start and an unhandled pool error. Five-axis 2026-12-10: reliability and stability fixed as listed; speed: 5000 entities and 5000 relations save in about 2 s and load in about 0.5 s; security: values only through parameters, tested with hostile names; maintainability: one script, one config, no new dependency; left on purpose: the rows below.
- [ ] **PostgreSQL: the cold load reads `entities` and `relations` on two connections, not in one snapshot.** Filed 2026-12-10. A writer between the two reads can leave a relation whose entity is missing from the cache. Read both in one `REPEATABLE READ` transaction, with a test that writes during the load.
- [ ] **PostgreSQL: an entity name of more than about 2.7 KB fails to save.** Filed 2026-12-10. `name` is the primary key and a btree entry has a size limit; JSONL and SQLite have no such limit. Decide between a documented limit and a hashed key.
- [ ] **Wave 1 step 2 follow-ups (branch `fix/wave1-step2-isolation`).**
      - `EntityManager` public reads return live cache entities in production: `getEntity`
        (via `loadGraph`), `updateEntity` and `batchUpdate` (via `getEntityByName`),
        `getVersionChain`, and the items of `listEntities`. A caller that edits a returned
        entity (for example `observations.sort()`) changes the cache without a save. Outside
        production the frozen `loadGraph` view now throws for the `getEntity` path only. Decide:
        copy at the API boundary, or document these as borrowed views too.
      - Audit the other search caches for the cross-storage defect: `BooleanSearch` has its own
        `resultCache`, and `searchCaches.ranked` / `boolean` / `fuzzy` have no storage id in
        their keys. This PR scoped only `BasicSearch`.
      - [x] ~~A failed transaction rolls back by restoring the backup.~~ `BackupManager.parseBackupGraph`
        fills a missing `createdAt` / `lastModified` on restore, so relations without timestamps
        change after a failed commit. Owner: step 4 (TransactionManager).
        Resolved in step 4 (branch `fix/wave1-step4-transactions`): the JSONL loader already fills
        missing timestamps in memory on every load (kept). Rollback no longer restores through the
        backup: it rewrites nothing when no save ran, and re-saves the exact pre-commit graph when
        one did.
- [ ] **Wave 1 step 4 follow-ups (branch `fix/wave1-step4-transactions`).**
      - No test covers `appendViaSegmentSave` when both the save rename and the recovery rename
        fail (review, confidence ~55). Expected: manifest stays, next load succeeds.
      - Windows users behind a long antivirus/sync lock now get `DurableReplaceError` after ~785 ms
        of retries instead of a silent in-place rewrite. Watch for reports; do not restore the
        truncating fallback.
      - PostgreSQL `BatchTransaction`/`TransactionManager` still have no `graphMutex` (the storage
        has none); only `saveGraph` is transactional. Decide with the PostgreSQL owner.
      - Outside production every `loadGraph()` call deep-copies and freezes the graph: 16-24 ms
        median at 10k entities / 20k relations (measured on dist). If test suites with large
        graphs slow down, memoise the frozen view per storage generation.
      - `hardening.test.ts` "scales linearly" failed once under full-suite load (ratio 62.3,
        limit 60). Seen in 2 of 5 full-suite runs on this branch; passed 6/6 when run alone.
        The procedural graph code does not use storage, so the change on this branch is not the
        cause. The variance source is full-suite CPU contention against a timing-ratio assertion.
      - `bun run test:perf` / `bench` do not set `NODE_ENV=production`, so benchmarks now time
        the dev-mode `loadGraph` copy. Decide with the step 1 (CI and test gates) owner whether
        the perf scripts set it.
      - `cachedGraph` stays the live, unguarded cache (documented). `CompressionManager` uses it
        as the pre-merge governance graph; that is safe only while full saves replace the cache
        object. Revisit if a save path starts to edit the cache in place. Known gap (review,
        confidence ~40, pre-existing): a concurrent in-place delta write (for example
        `updateEntity`) during the awaits between capture and save still changes that graph.
- [x] ~~`tests/unit/core/segments/segments-review-fixes.test.ts` exceeds the 120s default `testTimeout`~~
      under full-suite contention on a 12-core box (1 failure of 7843 on 2026-08-30), but passes
      **13/13 in 19s when run in isolation** and is green on all six CI legs. So it is worker
      contention while 320 other test files run, not a code defect -- the variance source is named,
      which is the bar for touching the threshold. Decide between raising the timeout for this file
      only, or marking it `sequential`. Do **not** widen the global timeout: that would mask real
      hangs everywhere else. Untouched by #115/#116; last changed in #103.

      **RESOLVED 2026-09-13 — and two premises in this entry were wrong.** (a) The global
      `testTimeout` is **30 s**, and has been since the initial release; the "120s default" was a
      misreading of a per-test `120_000` override already carried by the offending test — so
      "raise the timeout for this file" had in fact already been done, and the CI failure means it
      blew *120 s*. (b) It was not diffuse worker contention: **one test cost 12,632 ms** while
      every other test in the file cost under 200 ms. The root cause was a real product
      inefficiency, not a test defect — `saveAll` materialised every segment, so saving ONE entity
      at the 1024-segment cap wrote 1024 files, 1023 of them empty (~7.6 s measured).
      `loadSegment` already maps ENOENT onto an empty segment, so an absent file and an empty file
      describe the same graph; an empty segment whose file does not exist is now skipped, while one
      whose file DOES exist is still written, to truncate it (skipping that would resurrect deleted
      entities). File drops 17.7 s -> 5.1 s and the 120 s override is removed, so it now runs
      inside the normal 30 s budget.

## Recently completed

- [x] ~~workerpool v10.2.0 — `AbortSignal` integration in `pool.exec()` (5-test suite green); fixed pre-existing `Promise.resolve` / `Promise.reject` runtime gap; aligned `@rollup/plugin-terser` + `rollup` direct deps with overrides~~
- [x] ~~Memory-mcp v12.5.1 — bump `@danielsimonjr/memoryjs` `^2.3.0` → `^2.8.1` (infrastructure-only; 46/46 spot-check green)~~
- [x] ~~memoryjs v2.8.1 — `WorkerTaskManager.cancel` propagates through `WorkerpoolPromise.cancel()` for mid-execution cancellation~~
- [x] ~~workerpool investigation — **no changes needed**~~; verified the library is feature-complete for memoryjs's needs (cancel + timeout + circuit breaker + memory pressure + event emitter + dual build all present)
- [x] ~~memoryjs v2.8.0 — tsvector FTS for `PostgreSQLStorage`~~
- [x] ~~memoryjs v2.7.0 — `WorkerTaskManager` facade + `batchProcessViaWorkers`~~
- [x] ~~memoryjs v2.6.0 — PostgreSQL backend~~
- [x] ~~memoryjs v2.5.0 — dead-code pass (16 orphan modules removed, 8 redundant aliases)~~
- [x] ~~Memory-mcp v12.5.0 — 10 engineering / diagnostic MCP tools~~
- [x] ~~memoryjs v2.4.0 — CLI `cache` / `reindex` + REPL extensions~~
- [x] ~~memoryjs v2.3.0 — CLI manager coverage (`heuristic`/`obs-dedup`/`spell`/`check`) + persistence-allowlist fix~~
- [x] ~~memoryjs v2.2.0 — CLI `diag` / `inspect` engineering surface~~
- [x] ~~memoryjs v2.1.2 — `memory smoke` CLI subcommand~~
- [x] ~~memoryjs v2.1.1 — `UpdateEntitySchema.passthrough` fix~~
- [x] ~~Architecture docs cleanup (v2.5.0-removed-module bleed + API hallucinations)~~
- [x] ~~memoryjs README cleanup (changelog-bleed removal, fact-checked against `src/`)~~

## Conventions

Update this file when:
- A new task lands → add to **In progress**
- A task ships → move to **Recently completed** with the release tag
- Investigation rules a candidate out → note the rationale + drop from list

## Repository analysis

- [x] ~~Inspect dependencies, functions, and configuration.~~ Record the ten-step optimization plan in docs/analysis/optimization-review.md.
- [ ] Revalidate the 549ce11 analysis against current source, then implement remaining optimization work. Acceptance criteria and sequencing are in docs/analysis/optimization-review.md.
- [x] ~~Step 3: bound and authorize the HTTP boundary (project-scoped keys, request budgets, body deadline, fixed 4xx messages).~~ Branch `fix/wave1-step3-http-tenancy`.
- [ ] Step 3 follow-up: `RateLimiter` state is per process. Add a shared-store limiter interface for multi-process deployments.
- [ ] Step 3 follow-up: entity names are unique across projects, so a scoped `POST /entities` returns 409 for a name in another project. Per-project name spaces need a storage change.
- [ ] Step 3 follow-up: custom `requiredScopes` mappings replace the `entities:read` default for project-scoped keys. Document or enforce read scope for custom mappings.
- [ ] Step 3 follow-up: `SearchOptions.projectId` accepts one project only. Accept a list, so keys with more than 8 projects get one pushed-down search.
- [ ] Step 3 follow-up: the scoped `DELETE` relation check and the delete do not run under one lock; a relation created in between is still removed.
- [ ] Step 3 follow-up: `dispatch()` callers that set no `clientAddress` have no failed-key budget. Consider a loose global failure bucket.
- [ ] Step 3 follow-up: the unscoped-key warning runs at router construction only; keys loaded later are not counted.
- [ ] Recheck documentation gates on current source. The 549ce11 analysis recorded stale architecture metrics and 219 source documentation issues.
- [x] ~~**Optimization step 1, trustworthy gates (branch fix/wave1-step1-gates).**~~ (done, branch named in the title): the Node smoke fails on a hang and executes SQLite; the symlink fixture skips only where symlinks are denied; the census check is source-backed; a labelled baseline is under benchmarks/results/.
- [ ] Follow-up from step 1: CI Windows legs may skip the symlink-recovery test (EPERM). Confirm from the CI log which legs run it. Keep at least one leg (Linux or macOS) that executes the confinement assertion.
- [ ] Follow-up from step 1: the census freshness check now fails CI when a PR adds or removes a .ts file without regenerating docs/architecture. Contributors must run `bun run tools:deps` and commit the reports.
- [ ] Follow-up from step 1: the baseline search figures show the result cache (warm median about 0.005 ms). Steps 4-6 must measure uncached search separately before they set a search budget.
- [ ] Step 7 (still open): remove IGNORE_UNHANDLED_REJECTIONS from test:ci. Step 1 did not touch it.
- [ ] Flaky, found during step 1: `tests/unit/agent/procedural/graph/hardening.test.ts` "the leak heuristic scans a 400 KB trajectory block ... scales linearly" failed once in a full-suite run (ratio 69.5, limit 60). The same file passed 5 of 5 isolated runs, and the next full run passed. Variance source: the 1,000-row baseline scan takes only a few milliseconds, so load on that small denominator inflates the ratio. Fix the measurement (larger baseline, or median of several samples). Do not widen the limit.
- [x] ~~Duplicate-function audit of `src/` at 6a20b5c.~~ The report is docs/analysis/DUPLICATE_FUNCTION_AUDIT.md.
- [ ] Decide the 13 behaviour differences and defects in section 5 of that report (D1 to D13). Fix D12 and D13 first. Each has a probe in the report evidence.
- [ ] Refactor the P1 families of that report, one commit per family. Add a golden-value or round-trip test before each commit.

## Oversize files (review convention: src < 500 lines, tests < 400 lines)


The convention is not a gate. These files predate it and were left intact in
the 2026-11-06 docs/health pass because splitting them is a multi-day refactor
with regression risk. Do it as its own PR series, one file (or one cluster)
per PR, behaviour-identical, with the existing test suites unchanged and the
same Builder → Challenger → Reviewer/Fixer pipeline. Prefer the pattern used
for `ManagerContext` (#278): extract cohesive groups into sibling modules and
keep the original file as a thin facade.

#### Source files over 500 lines (57)

Suggested order: largest and most central first.

| Lines | File | Suggested split |
|---:|---|---|
| 2641 | `src/core/SQLiteStorage.ts` | |
| 2585 | `src/types/types.ts` | |
| 2534 | `src/types/agent-memory.ts` | |
| 2145 | `src/features/IOManager.ts` | |
| 2139 | `src/agent/ConsolidationPipeline.ts` | |
| 1999 | `src/agent/ContextWindowManager.ts` | |
| 1862 | `src/core/GraphStorage.ts` | |
| 1606 | `src/core/EntityManager.ts` | |
| 1406 | `src/core/GraphTraversal.ts` | |
| 1152 | `src/agent/MultiAgentMemoryManager.ts` | |
| 1008 | `src/core/ObservationManager.ts` | |
| 961 | `src/agent/RelationConsolidator.ts` | |
| 927 | `src/search/EmbeddingService.ts` | |
| 897 | `src/agent/procedural/graph/ProceduralGraphEvolution.ts` | |
| 888 | `src/utils/entityUtils.ts` | |
| 830 | `src/agent/DecayEngine.ts` | |
| 816 | `src/agent/WorkingMemoryManager.ts` | |
| 811 | `src/utils/schemas.ts` | |
| 800 | `src/agent/WorkThreadManager.ts` | |
| 794 | `src/search/QueryCostEstimator.ts` | |
| 776 | `src/core/ManagerContext.ts` | |
| 762 | `src/core/TransactionManager.ts` | |
| 750 | `src/adapters/RestRouter.ts` | |
| 732 | `src/agent/SalienceEngine.ts` | |
| 727 | `src/agent/AgentMemoryManager.ts` | |
| 716 | `src/features/GovernanceManager.ts` | |
| 710 | `src/agent/GuardedComponentEdit.ts` | |
| 707 | `src/features/CompressionManager.ts` | |
| 691 | `src/agent/SessionCheckpoint.ts` | |
| 684 | `src/agent/SessionManager.ts` | |
| 684 | `src/agent/ProspectiveMemoryManager.ts` | |
| 677 | `src/core/segments/FileSegmentStorage.ts` | |
| 645 | `src/agent/DreamEngine.ts` | |
| 644 | `src/search/FuzzySearch.ts` | |
| 641 | `src/utils/taskScheduler.ts` | |
| 639 | `src/agent/index.ts` | |
| 635 | `src/core/PostgreSQLStorage.ts` | |
| 603 | `src/search/TFIDFIndexManager.ts` | |
| 601 | `src/search/HybridSearchManager.ts` | |
| 595 | `src/agent/MemoryEngine.ts` | |
| 580 | `src/agent/procedural/graph/backing/ProceduralGraphState.ts` | |
| 577 | `src/search/SemanticSearch.ts` | |
| 574 | `src/search/BooleanSearch.ts` | |
| 562 | `src/search/ParallelSearchExecutor.ts` | |
| 560 | `src/search/SearchManager.ts` | |
| 557 | `src/search/RankedSearch.ts` | |
| 553 | `src/features/AuditLog.ts` | |
| 543 | `src/search/BM25Search.ts` | |
| 542 | `src/agent/PlanManager.ts` | |
| 540 | `src/agent/SessionQueryBuilder.ts` | |
| 536 | `src/agent/procedural/graph/ProceduralGraphManager.ts` | |
| 530 | `src/agent/EpisodicMemoryManager.ts` | |
| 525 | `src/utils/BatchProcessor.ts` | |
| 522 | `src/utils/searchCache.ts` | |
| 517 | `src/agent/MemoryFormatter.ts` | |
| 515 | `src/agent/procedural/graph/backing/SqliteProceduralGraphBacking.ts` | |
| 512 | `src/agent/events/EventManager.ts` | |

Suggested splits for the largest:
- `src/core/SQLiteStorage.ts` — schema/migrations, FTS, read pool, entity ops, relation ops, embeddings table.
- `src/types/types.ts` / `src/types/agent-memory.ts` — one file per record family (entity, relation, search, agent records, guards); keep `src/types` a leaf.
- `src/features/IOManager.ts` — one module per format (JSON/CSV/GraphML/GEXF/DOT/Markdown/Mermaid), ingest, backup, skills.
- `src/agent/ConsolidationPipeline.ts` — one module per stage.
- `src/agent/ContextWindowManager.ts` — retrieval, budgeting/diversity, spillover, wakeUp layers.
- `src/core/GraphStorage.ts` / `src/core/EntityManager.ts` — delta write path, rename, versioning, cache.
- `src/core/GraphTraversal.ts` — paths, centrality, components, hierarchy.

#### Test files over 400 lines (139)

List them with:

```bash
find tests -name "*.ts" -exec wc -l {} + | awk '$1>400 && $2!="total"' | sort -rn
```

Split each by `describe` block into sibling files (`<name>.<topic>.test.ts`),
keeping shared fixtures in a `*Fixtures.ts` helper; no test may be dropped,
skipped or weakened. Largest first: `tests/unit/agent/ConsolidationPipeline.test.ts`
(2333), `tests/unit/features/IOManager.test.ts` (1776),
`tests/unit/agent/ContextWindowManager.test.ts` (1752),
`tests/unit/core/SQLiteStorage.test.ts` (1719), `tests/unit/core/ManagerContext.test.ts` (1358).

### Other

- `src/core/sqlite-register.ts` is tagged `@internal` but re-exported from
  `src/core/index.ts` (guides import `SQLiteStorage` from the root). Retag to
  `@experimental` or stop re-exporting once the guides move to the `./sqlite`
  subpath. See CLAUDE.md "API Stability Tiers".
- `PostgreSQLStorage` is mock-tested only; add an opt-in integration test
  behind a `PG_TEST_URL` env var.
- [x] ~~Close the governance-gate follow-up gaps: export and import keep access-control fields, governed cascade, governed transaction, in-place mutation bypass, DreamEngine skip, rollback identity, parity, cycle report.~~ Done on branch fix/governance-follow-up.
