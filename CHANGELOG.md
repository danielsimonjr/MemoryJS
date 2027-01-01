# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- The MemoryJS website has a quick start and a searchable API reference in the style of the MathTS reference. `bun run docs:site` builds the landing page.
- A generated API reference with one page for each public export is in `docs/reference/`. `repo-tools api` generates the pages and the website at `/reference/`. The settings are in `repo-tools.config.json`.

### Changed

- The development dependency `typescript` is `^7.1.2`, which `repo-tools api` needs.
- Full-pipeline performance optimization across storage/CRUD, search/indexing, graph algorithms, serialization, security, schema validation, bundle/cold import, and AssemblyScript WebAssembly kernels (see `OPTIMIZATION_LOG.md` for full benchmarks and methodology):
  - **Storage & CRUD**: FIFO-linearizable group commit for concurrent `ObservationManager.addObservations`, stale-line JSONL compaction tracking and `cachedGraph` create paths in `GraphStorage`/`EntityManager`, zero-alloc clean JSONL parsing and single-pass `frozenCopy`/`ObservationIndex` scans, in-place row normalization and fast-path extension serialization in `SQLiteStorage`/`nodeSqliteAdapter`, O(1) indexed `TransactionManager`/`BatchTransaction` mutations, and O(deg) `RelationManager` temporal queries.
  - **Search & Indexing**: Zero-copy read views and early-stop pagination across `BasicSearch`, `BooleanSearch`, `FuzzySearch`, `RankedSearch`, `BM25Search`, and `ProximitySearch`; 27-bit SMI Latin-1 packing and dense integer slots in `NGramIndex`; inverted postings and deferred `matchedFields` in `RankedSearch`/`TFIDFIndexManager`; hoisted filters in `SymbolicSearch`; and candidate-only merging in `HybridSearchManager`.
  - **Graph, Features & Security**: Compiled action/priority plans and lazy slot caching in `ABACPolicy`; CSR typed-array adjacency and DSU/Brandes/PageRank buffers in `GraphTraversal`; O(1) prefix sums and 4-gram pre-filtering in `ContextWindowManager.compressForContext`; single-pass GraphML/CSV export and import in `IOManager`/`csvFormat`; O(depth) `HierarchyManager` walks; and Jaccard-first Levenshtein cutoffs in `CompressionManager.findDuplicates`.
  - **Validation & Packaging**: Zero-allocation `_fast()` paths, compiled sparse object shapes, and lazy `ZodError.message` formatting in `schema.ts`/`validators.ts`; consolidated ESM domain chunks (45 → 11 transitive files), whitespace+syntax minification, and deduplicated sourcemaps in `tsup.config.ts` (-56.5% tarball size, 1.78× faster cold import).
  - **AssemblyScript WebAssembly kernels (`scripts/build-wasm.mjs` wired into `bun run build`)**: Resident SIMD `f32x4` and asymmetric `u8x16 → f32x4` vector similarity (`vectorSim.wasm`, 1,151 B) for `InMemoryVectorStore` and `QuantizedVectorStore`; multi-word 64-bit Myers bit-vector and `bandedFrom` handoff (`distance.wasm`, 1,396 B) for `levenshteinDistance`; and resident linear-memory sorted posting intersection (`postingOps.wasm`, 477 B) for `OptimizedInvertedIndex`, all with optimized JS fallbacks below measured crossover thresholds and parity tests covering both paths.
- The four tool lockfiles use updated versions of `tar`, `semver` and `js-yaml` (GHSA-2xrw-5p2q-h55j).
- The dependency graph tool compiles a CommonJS entry for its Windows executable so the packager can load the graph code.
- Levenshtein distance uses an embedded AssemblyScript WebAssembly kernel for medium strings with wide edit bounds and falls back to JavaScript when compilation is unavailable.
- BM25 indexing counts document frequencies while building postings, avoiding a second scan of each document’s tokens.
- Proximity search reuses word positions and finds the shortest span without enumerating every combination.
- Batch observation deletion partitions each requested entity’s observations in one pass per request.
- Corpus imports look up parents by name when ordering new entities for storage.

## [6.2.0] - 2026-12-16

- **`new ManagerContext(connectionString)` hands the connection string to the PostgreSQL storage unchanged.** This is necessary but not sufficient for a working PostgreSQL context: the storage has no `graphMutex` and no `events`, so `ctx.entityManager` writes, `MEMORY_TRANSITION_LEDGER` and `MEMORY_OBSERVATIONS_COLUMNAR` still fail on PostgreSQL. Storage calls (`ctx.storage.appendEntity`, `loadGraph`) work. With `MEMORY_STORAGE_TYPE=postgres`, the connection string goes to the storage as it is. It no longer passes through the file path code, which resolved `postgres://user:pass@host/db` as a relative file and named the sidecar files after it. The new option `sidecarBasePath` of `ManagerContextOptions` and the new variable `MEMORY_SIDECAR_BASE_PATH` give the base path of the sidecar files (the option wins). For PostgreSQL the base path is required, and the constructor throws an error that names both when it is missing. For JSONL and SQLite it is optional and the default behaviour does not change. The sidecar users that read it: saved searches, tag aliases, ref index, observation columns, audit log, transition ledger, tiered index, procedural graph, backups and archives (on PostgreSQL, the ledger and the observation columns wait for the missing `events`). `TransactionManager` takes an optional second argument `{ sidecarBasePath }` and passes it to its `IOManager`, so that it works on a storage that has no file; without it, a PostgreSQL storage is refused with the error of `getFilePath()`.
- **A connection string never appears in an error text, a log line or a file name.** `validateFilePath` refuses a PostgreSQL connection string with a redacted error (before this, `new GraphStorage(url)` and `new SQLiteStorage(url)` treated it as a relative path). `new ManagerContext(url)` with another storage type fails with a redacted message and makes no file. `PostgreSQLStorage` removes the user, the password and the host from the errors that its calls reject with and from its log lines. `PostgreSQLStorage.getFilePath()` now throws (it returned the connection string), and the storage has `fileBacked = false`, so `BackupManager` builds the backup from the graph and reads no file. `ensureMemoryFilePath()` returns a connection string unchanged for PostgreSQL. The CLI commands `diag`, `inspect size`, `audit`, `doctor`, `reindex` and `smoke` show a redacted form and take the sidecar base path from `MEMORY_SIDECAR_BASE_PATH`. The storage keeps the connection string in a `#` field, so `JSON.stringify` and `util.inspect` (depth `Infinity`, `showHidden`) of the storage, of its pool and of a `ManagerContext` show no user, password or host. The hidden parts include the secret values of the query string (`user`, `password`, `host`, `hostaddr`, `sslkey`, `sslcert`, `sslrootcert`, `sslpassword`), in the encoded and in the decoded form, also a socket folder such as `%2Fvar%2Frun%2Fpg`. A part of fewer than 3 characters is replaced only between quotes, so a one-letter user name does not change ordinary words. The IP address that a host name resolves to stays visible in a refused-connection error: an address is needed for diagnosis and is not a credential.
- **Tests for `ManagerContext` on a real PostgreSQL URL** (`tests/integration/postgres-url-context.integration.test.ts`): write through `ctx.storage`, `closeAsync()`, open again and read; a failed login and a refused connection leave no user, password or host in the error or the log, also when the credentials and the host are in the query string; the print of the context, the storage and a pool with a live connection shows no secret; a `TransactionManager` commit with `sidecarBasePath` works.
- **A failed `TransitionLedger` append leaves no record in the file.** A write that fails after a whole line reached the disk made `append()` reject, but a reopen read the record again. The ledger now takes the file size before the write and cuts the file back to that size when the write fails. If the cut fails too, the newline guard stays set and `append()` rejects with an `AggregateError` that holds both errors. The ledger is single-process: the size, the write and the cut run in one synchronous block, so no other call of the same process writes between them. When the write fails before any byte reaches the disk (a read-only file), the file has its old size again: the ledger skips the cut and rejects with the write error alone. The `AggregateError` is for a write that put a part of its text on the disk.
- **`TransitionLedger` no longer joins the next record to a torn line.** A write that stops in the middle of its text, or a crash, leaves part of a line at the end of the ledger file. The next append wrote its line directly behind that text, so both became one unreadable line and the new record was lost at the next load. After a failed append, and after a load of a file whose last byte is not a newline, the next append now starts on a new line. A torn line is still skipped on load.
- **`PostgreSQLStorage.close()` calls that overlap share one `pool.end()`.** `pg` rejects a second `end()` on the same pool, so the second call logged a warning for a close that had worked.
- **Tests for the drain and the close on a real PostgreSQL server** (`tests/integration/postgres-drain.integration.test.ts`): `whenWritesSettled()`, a write that fails during the drain, the end of every server connection after `close()`, and a second `close()`. Tests for a torn ledger line (`TransitionLedger.tornWrite.test.ts`) and for `close()` with a pool that refuses a second `end()` (`PostgreSQLStorage.close.test.ts`).
- **CI runs repo-tools 2.15.0.** The pin was 2.10.0. Both documentation gates pass with the current version, and no report or count changes.

## [6.1.0] - 2026-12-11

### Added

- `ManagerContext.closeAsync({ timeoutMs? })` closes the context and returns one promise. At once it stops the decay and consolidation schedulers and the dream engines that run (also those of a replaced agent memory manager or dream engine that still ran). The promise settles after the background work that the context started: the cycles of those schedulers and engines that already ran, the fire-and-forget writes of the agent memory managers, the storage writes that were called before the call (on JSONL, SQLite and PostgreSQL), the disposal of owned procedural graphs, the observation column-store mirror writes, the governance audit appends and the transition ledger appends. Then the storage closes, also when `close()` was called before or after. The promise never rejects, and every call returns the same promise. The wait has a bound: `timeoutMs` when it is a finite number at or above 0, else `MEMORY_CLOSE_TIMEOUT_MS` when it is a strict decimal integer, else 30 000 ms; a bound above 2^31 - 1 ms is clamped to it. The storage close is inside the bound. At the bound the close logs each pending step by name, starts the storage close and resolves. A call after the close is the caller's call: the context neither refuses it nor waits for it. The README section "Lifetime of a context" states the rule.
- `GraphStorage.close()` waits for the writes that were called before it and refuses nothing. It is a new public member name: a subclass of `GraphStorage` that already defines `close` overrides it.
- `SQLiteStorage.whenWritesSettled()` and `PostgreSQLStorage.whenWritesSettled()` wait for the write calls that started before the call.
- `TransitionLedger.flush()` waits for the appends that `attachToEmitter` listeners started. `ManagerContext.flushAudits()` waits for the ledger appends as well as the audit appends.
- `whenIdle()` on `DecayScheduler`, `ConsolidationScheduler` and `DreamEngine` waits for the scheduled cycles that started.
- Optional `GitRunnerConfig.spawn` and `GitRunnerConfig.killAttempts` (experimental AMR): the function that starts a git child (default `child_process.spawn`), and the number of kills after a timeout (default 3).
- `MEMORYJS_LATE_WRITE_PROBE=<ms>` is an opt-in test mode (`tests/setup/lateWriteProbe.ts`). It delays every async write into the temp folder of the run by that many milliseconds and fails a test file whose write starts after the test removed its folder. The error holds the operation, the path, the test name and a stack.

### Changed

- A replaced agent memory manager is released as soon as it has no pending write and no running timer. `closeAsync()` releases every replaced manager at its end.
- `AgentMemoryManager.whenIdle()` also waits for the cycles of its decay scheduler and dream engine that started.
- **Experimental AMR:** `GitRunner.run` settles after a timeout only once the child has exited. It kills the child up to `killAttempts` times, each followed by `killGraceMs`. A child that is still alive gives the error code `timeout-alive`. `writeAmrFile`, `writeAmrFiles` and `commitAmrEdits` then return the reason `git-alive` without a restore or an unstage, because that git can still commit. Before, the runner rejected after one grace period while the child could still commit, and the restore raced it.
- `TransitionLedger` writes the lines that were queued in one turn with one synchronous append, in the order of the `append` calls. A line is on disk before the turn of its call ends, so a process that exits right after its writes keeps every line, as in 6.0.0. The append is synchronous file I/O in the event loop: one batch measured a median of 0.3 ms and a maximum of 2.5 ms for 1 line, and a median of 0.5 ms and a maximum of 2.0 ms for 30 lines (200 batches each, on the test machine). On SQLite, an asynchronous chained append lost 29 of 30 lines in 20 of 20 runs of a burst followed by `process.exit(0)` (measured on SQLite only). A failed append removes exactly its events from memory, and each of its `append` calls rejects; in a `ManagerContext` each failure is logged with `logger.warn`.

### Fixed

- `TransitionLedger` wrote concurrent appends in any order, and `compact()` could overtake an append.
- A scheduled tick of `DecayScheduler`, `ConsolidationScheduler` or `DreamEngine` that throws, also the first cycle of `start()`, is logged. It was an unhandled rejection.
- Test gate: each run writes into its own temp folder (`TMPDIR`, `TEMP` and `TMP` point at it), so a second run on the same machine cannot add an entry to the first run. The gate lists every entry that remains and names the test file that most likely made each one. `makeTempDir` puts the test file name into the folder name. Setup removes only the run folders of dead processes. `MEMORYJS_TEMP_LEAK_PREFIXES` is gone; `MEMORYJS_TEMP_LEAK_IGNORE` lists name prefixes to skip.
- Tests await `ctx.closeAsync()` before they remove a folder, and wait with `flushAudits()` or `flush()` in place of a fixed sleep. The examples and the baseline benchmark await `ctx.closeAsync()`.

## [6.0.0] - 2026-12-11

### Breaking

- `EntityManager.createEntities` refuses a call that holds one name more than once, as `ctx.batch()` and `TransactionManager` do. Before, it kept the first entity and dropped the second. The three paths share the error text `Entity "<name>" appears more than once in one call`.
- every export format except JSON refuses a restricted entity (`isRestricted`: a visibility other than `public`, a role list, a visibility window, or an owner with no visibility) with a `ValidationError` that names the first ten entities. Pass `includeRestricted: true` to `exportGraph`, `exportGraphWithCompression` or `StreamingExporter.streamCSV`, or `--include-restricted` to `memory export`. The release 5.3.1 reader imports a version 3 CSV or GraphML and drops the access-control fields without an error, and the export-only formats carry none, so a reader of such a file could read every entity.

### Security

- The governed `updateEntity` and `updateEntities` load a storage that has not loaded before they check the visibility window. PostgreSQL answers a read as not found until it loads, so the check was skipped and a bad `visibleFrom` or `visibleUntil` was stored. SQLite and a default JSONL storage load on the first read and were not affected. A JSONL storage in segment or mmap mode threw `StorageNotLoadedError` on that read; a governed update now loads it first. Tests of the governed view over PostgreSQL (deny create, update and delete, change of a read result in place, cold update) run over a mocked `pg` and, in the `postgres (18)` job, over a real database.
- The governed view serves an allow-list of storage members. A member that is not listed (a database handle, a cache, a private writer such as `db`, `pool`, `cache` or `prepareCached`) reads as absent, is not `in` the view, and the view refuses assignment, redefinition and deletion. Before, every unlisted member of the storage fell through to the storage, so code that cast the view reached a raw handle or cache and wrote without the policy. The two lists are the exported `GOVERNED_VIEW_INTERCEPTED` and `GOVERNED_VIEW_FORWARDED`. A test names every member of the JSONL, SQLite and PostgreSQL storages and fails when a new member is in neither list.
- A visibility window bound must be a UTC date-time (`2026-01-02T03:04:05.000Z`) and `visibleFrom` must not be later than `visibleUntil`. Every write path checks this with one validator (`src/utils/visibilityWindow.ts`). `VisibilityResolver` compares the bounds as instants; before, it compared them as text, so a `visibleUntil` such as `not a date` never expired. A bad window that an older store holds fails closed: only the owner reads the entity, and the resolver logs it once.
- A failed `ConsolidationPipeline.mergeMemories` rollback no longer overwrites an entity that another writer created with a deleted name during the merge. It restores only the names that are still free and fails naming the taken ones.
- A dry-run import asks the governance policy for each create and update, so its counts match a real run; a denial is listed in `errors`.
- `ProspectiveMemoryManager.lastDeniedByPolicy` lists at most 100 names; the new `lastDeniedCount` holds the full number.
- **Behaviour change:** the CSV and GraphML exports carry the access-control fields `agentId`, `visibility`, `allowedRoles`, `visibleFrom` and `visibleUntil`, as format version 3: five CSV columns after `importance`, and the GraphML node keys `d6` to `d10`. Before, an export and an import removed each restriction. A version 1 or 2 file reads as before. A file without the fields leaves the restriction of an existing entity as it is, with every merge strategy. The export-only formats document that they carry no access control.
- The governed view closes three doors: `transaction()` builds its batch over the view; `deleteEntities` asks `canUpdate` for the other endpoint of each removed relation and refuses the whole delete on a denial; and the readers return frozen copies, so a change made in place on a read result cannot bypass the save check. `MultiAgentMemoryManager.setMemoryVisibility` used such an in-place change and now writes through `updateEntity`.
- A rollback of `ConsolidationPipeline.mergeMemories` after an I/O failure is no longer refused by a deny-create policy. New internal helper `asRollbackWriter`; the audit actor is `system:ConsolidationPipeline:rollback`. `WorkThreadManager` restores a deep copy of a thread after a failed write.
- **Behaviour change:** `DreamEngine` pattern promotion and graph hygiene skip a denied entity and report `deniedByPolicy`; graph hygiene also reports `removed`, and `relationsRemoved` counts the removed relations. `ProspectiveMemoryManager.tick`, `onObservation` and `expireOverdue` skip a denied intention and list it in the new `lastDeniedByPolicy` field, instead of throwing out of the sweep.
- **Behaviour change:** AMR export (`exportAmr`, `amr.export`) skips a restricted entity and counts it in `skipped.private`. Before, only `visibility: 'private'` was skipped, so `team`, `org` and `shared` entities, role-gated and windowed entities, and an owned entity with no visibility went to the memory root.
- **Behaviour change:** the CSV and GraphML readers refuse a `visibility` outside `private`, `team`, `org`, `shared` and `public`, and a `visibleFrom` or `visibleUntil` that is not a UTC date-time. `VisibilityResolver` compares the window as text, so a `visibleUntil` such as `not a date` never expired.
- `importGraph` asks the policy with the caller of `withGovernanceActor` as the actor, and refuses a caller id with the system-writer prefix. Before, the policy got no actor for an import.
- The governed view also freezes what `updateEntities` and `renameEntity` return, the entity that each event listener of `view.events` gets, and the entity that `canCreate`, `canUpdate` and `canDelete` get. Before, each was a live object of the storage cache.
- A rollback of `ConsolidationPipeline.mergeMemories` restores only a survivor field that still holds the value that the merge wrote. A field that another writer changed meanwhile is kept.
- `MemoryGraphBridge.persist` writes the first entity of each name, because `createEntities` refuses a repeated name. Two fact ids with one slug made the whole ingest fail.
- The dependency-graph tool reports circular dependencies as strongly connected components, one entry per component with its sorted members and one shortest cycle. The count no longer depends on the file order.

- **Behaviour change:** with `MEMORY_GOVERNANCE_ENABLED=true`, the agent-side managers of `ManagerContext` obey the governance policy and write audit entries. Before, `SessionManager`, `WorkingMemoryManager`, `EpisodicMemoryManager`, `ArtifactManager`, `MultiAgentMemoryManager`, `DecisionManager`, `HeuristicManager`, `PlanManager`, `ProspectiveMemoryManager`, `AgentReflectionManager`, `FailureManager`, `WorkThreadManager`, `HierarchyManager`, `MemoryEngine`, `DecayEngine`, `ConsolidationPipeline`, `DreamEngine` and `FreshnessManager` wrote to the storage directly, so a deny policy did not apply and no audit entry was written. One governed write gate (`src/core/governedStorage.ts`) now checks each storage write of these managers.
- Policies get an optional `GovernanceWriteContext` as the last argument of `canCreate`, `canUpdate` and `canDelete`. Its `actor` is the caller (`{ kind: 'caller', id: agentId }`) or a system writer (`{ kind: 'system', id: 'system:<Component>' }`). The audit entry stores the actor id in `agentId`. New exports: `GovernanceActor`, `GovernanceWriteContext`, `SYSTEM_WRITER_PREFIX`.
- **Behaviour change:** a policy that denies a maintenance write now stops it. `DecayEngine.forgetWeakMemories` keeps the denied entities and reports them in the new `ForgetResult.deniedByPolicy`. A `DreamEngine` update phase skips a denied entity, processes the others and reports the count as the phase metric `deniedByPolicy`. `WorkingMemoryManager.clearExpired` clears the expired memories that the policy allows, keeps the denied ones and lists them in the new `lastDeniedByPolicy` field.
- **Behaviour change:** with governance on, a governed write for a caller agent id that starts with `system:` is refused with a `ValidationError`, so a caller cannot pass as a system writer. Without governance such an id works as before.
- `ConsolidationPipeline.mergeMemories` checks the survivor update, the deletes and the relation-endpoint updates before its first write. Before, a denial on a relation endpoint in the middle of the merge made the rollback fail, and the merged source entities were lost.
- `WorkThreadManager` checks every write of a method before the first one, adds a thread to its in-memory map only after the entity is stored, and restores the in-memory thread when a write fails or is denied.
- `ArtifactManager.createArtifact` registers the ref before the entity write, so a ref collision no longer needs a governed delete to undo.
- **Behaviour change:** a reserved entity name (`profile-`, `diary-`) is refused, with or without governance, for the `toolName` of `ArtifactManager.createArtifact`, the `sessionId` of `SessionManager.startSession` and the `id` of `HeuristicManager.add`, as `EntityManager` refuses it.
- `MemoryEngine.addTurn` stores the turn and its content hash in one write (new option `CreateEpisodeOptions.contentHash`). Before, a policy that denied update left a stored turn without its hash.
- A multi-write method asks the policy about all its writes before the first write, and each write asks again. A policy can run more than once for one write, so it must have no side effects.
- **Behaviour change:** `DecisionManager`, `HeuristicManager`, `PlanManager`, `AgentReflectionManager` and `FailureManager` throw a `GovernanceError` unwrapped, not inside a "failed to persist" error.
- `SessionManager.startSession` checks both of its writes before the first one, so a denial leaves no back-link without its session.
- **Behaviour change:** both backends persist `allowedRoles`, `visibleFrom` and `visibleUntil`. `VisibilityResolver` reads these access limits, but a reload dropped them, so a restricted memory became visible after a restart.
- **Behaviour change:** `UpdateEntitySchema` no longer accepts `freshnessScore`. The score is computed on read and no backend stores it.
- **Behaviour change:** `ctx.batch()` and `TransactionManager` creates use the create routine of `EntityManager.createEntities` (`prepareEntityForCreate`): the entity gets an `id`, lowercase tags, the context `defaultProjectId`, and the importance range and graph-size checks. A batch create checks the duplicate name before `canCreate`. New methods: `BatchTransaction.setDefaultProjectId` and `TransactionManager.setDefaultProjectId`.

- Behaviour change: `RestRouter` makes one canonical request path before authentication and gives it to the `requiredScopes` mapping, `onReject`, the route matcher and the handler. Before, a custom mapping saw the raw path while the router ignored empty segments, so `//admin/x`, `/admin/x/` and `/admin//x` reached a route whose mapping demanded a scope. Rule: repeated and trailing slashes collapse; each segment is percent-decoded and encoded again in one form (`%61` is `a`, an encoded slash stays `%2F` in its segment); letter case is kept. A `.` or `..` segment (also `%2e%2e`), bad percent-encoding, and a `dispatch` path with `?` or `#` or without a leading `/` get 400. `req.path` in a handler is the canonical path. An entity named `.` or `..` can no longer be read or deleted through `/entities/:name`; use the library API. A malformed path gets 400 before authentication and before the pre-authentication budget (before: 401 or 429). (S1)
- Behaviour change: `dispatch` and `serve` drop a caller-supplied `req.auth`; only the router writes it. Before, on an unauthenticated router a caller chose its tenancy scope and its rate-limit bucket (a new `keyId` per request escaped `rateLimiter`). (S2)
- `dispatch` copies the request once before its checks and gives the handler that copy: a getter can no longer give the checks one value (path, headers, client address, body) and the handler another, and a request that throws when read gets 400 instead of a rejected promise.
- A request that carries a `status` field is no longer returned as the response: the authorization step returns a tagged result. (S3)
- Behaviour change: tool arguments (`createRecursaTools`, `createAmrTools`) nested deeper than 64 levels get `invalid_args`. Before, the reserved-key scan stopped at depth 64, so a `__proto__` key 65 levels deep passed. The scan is iterative: 10 000 levels and a cyclic argument end without a stack overflow. (S4)
- Behaviour change: an unexpected error in a tool gives `internal_error` with the fixed message `Internal error`; the detail goes to the log at error level. Before, an engine `TypeError` or `RangeError` gave `invalid_args` with its text (for example `this.storage.ensureLoaded is not a function`) and other errors gave their text. Only a message that starts with the name of a library component that the tools reach (`LeafLearner: ...`, `RecursiveLearner: ...`, an explicit list) is returned: a `RangeError` or `TypeError` of that form stays `invalid_args`, and an unknown-trace or protocol message of that form stays `not_found` or `invalid_state`. A foreign error of the same form (`SQLiteError: ...`, `Error: ENOENT: ...`) gives `internal_error`. A library error with a storage, file, import or export code (`FILE_OPERATION_ERROR`, `STORAGE_NOT_LOADED`, `IMPORT_ERROR` and the like, whose text can hold a path) also gives `internal_error`; before, its text and code were returned. (S5)
- Behaviour change: `serve` no longer parses the request target with `new URL`. A target that `new URL` refused (`GET //[`) answered 500 before authentication and logged an error; it now gets a 4xx. A target that is neither origin-form nor absolute-form (`*`) gets 400. In an absolute-form target the authority ends at the first `/`, `?` or `#`, so `http://host?/x` has the path `/`. (S6)
- Behaviour change: `dispatch` and `ApiKeyAuthMiddleware.extractKey` read header names in any letter case (`Authorization`, `X-Api-Key`); handlers get lowercase names. (S7)
- Behaviour change: `dispatch` returns a response instead of rejecting for malformed input. Missing `headers` count as none. A repeated non-credential header is joined with `, `. A repeated or non-string `authorization` or `x-api-key` header, a non-string header value and a non-string `clientAddress` get 400: the router does not pick one copy of a credential, because it cannot tell which copy a proxy wrote. `serve` applies the same rules to the raw header list: before, Node kept only the first of two `Authorization` headers, joined two `X-Api-Key` headers into one value, and `serve` joined other repeats with `,`. (S8)
- `RateLimiter` no longer locks a client out after the clock steps back: the elapsed time counts as zero and the bucket refills from the new time on. (S9)
- Docs: the two scoped 409 answers of the default routes (`POST` of a name that another project holds, `DELETE` of an entity related to a hidden entity) show that a hidden entity exists. The behaviour is the documented contract and stays; `withDefaults` and the security guide carry a security note. (S10)
- Behaviour change: every operation of `ctx.batch()` (`BatchTransaction`) and of a `TransactionManager` transaction obeys the governance hooks, as the managers do. An update and an `addObservations` or `deleteObservations` ask `canUpdate` with the patch; a delete asks `canDelete`; a relation create or delete asks `canUpdate` for both endpoints, as `RelationManager` does. Before, only a create was checked, so a batch could update or delete an entity that the policy protects. After a successful save, the `audit` hook gets one event per operation, so the audit log records batch and transaction writes; a batch or transaction that saves nothing, or that rolls back after its save, sends no event. The shared code is in `src/core/TransactionManager.ts` (`applyGraphOperation`).
- Behaviour change: `KnowledgeRepository.applyRevision` obeys the governance hooks of the context. The new option `KnowledgeRepositoryOptions.governanceHooks` gives the hooks to its batch, and `ctx.knowledgeRepository` passes the hooks of the context; before, the knowledge writes ignored the policy when governance was enabled.
- The GraphML export no longer writes `importance` as raw markup. A string `importance` such as `</data><node id="x">` (it can come from a hand-edited JSONL file or a hand-built graph) added elements to the exported document. It is now escaped like every other value.
- `IOManager.visualizeGraph({ outputPath })` refuses a path with a `..` segment. It was the only file writer of the export surface without a path check: `exportGraphWithCompression` (streaming), `StreamingExporter`, the backup methods and the skill exports all check their paths. A `..` path that came from untrusted input could place the HTML page outside the folder that the caller meant. The check is the same as for the export writers: it refuses `..` and does not confine the path to a base directory, so an absolute path is still accepted.

### Added

- `ImportResult.warnings` (`src/types/types.ts`): the result of `IOManager.importGraph` lists non-fatal notes apart from `errors`. A field that the JSON import ignores (`unknown field "x" ignored`, a raw `__proto__` key included) is a warning. A warning never blocks the `fail` merge strategy, which saves nothing only when `errors` is not empty, and a dry run and a real run report the same warnings. `errors` keeps the real failures: an item that fails its schema, a missing relation endpoint, an existing entity under `fail`. The field is always present (an empty array when there is no warning). The CLI `import` command prints counts only and is unchanged.
- `ObjectSchema.shape` (`src/utils/schema.ts`) returns the field schemas of an object schema by name, as `shape` of Zod does. The JSON import of `IOManager` uses it to read the field lists of `EntitySchema`, `CreateEntitySchema` and `RelationSchema`; it read the private `def.shape` before.
- `bun run test:postgres` (`scripts/test-postgres.mjs`) runs the PostgreSQL integration tests against a real PostgreSQL server that needs no install, service or Docker. It downloads the server binaries for the platform from Maven Central (the zonky.io `embedded-postgres-binaries` artifacts) once into a per-user cache folder. The SHA-256 of the jar of the default version (18.7.0) is pinned in the script for each supported platform and architecture, and a jar with another hash is refused. Another version needs `--sha256` (`MEMORYJS_PG_SHA256`), or the explicit opt-in `--trust-mirror-checksum`, which accepts the checksum that the mirror serves. A mirror must use https unless `--allow-insecure-mirror` is given, and a redirect never leaves https. The script starts the server on `127.0.0.1` with a free port and a password made for the run, sets `MEMORYJS_TEST_PG_URL` for the test process only, and always stops the server and deletes the data folder, also after a failure or Ctrl-C. At the next start it also stops the server of a run that a hard kill left behind (with `pg_ctl`, by the data folder that `postmaster.pid` names, never by process name) and deletes that run folder. Unpacking has size limits and path checks, and `npm` runs without a shell. Version, cache folder, port and mirror are arguments or environment variables (`MEMORYJS_PG_VERSION`, `MEMORYJS_PG_CACHE`, `MEMORYJS_PG_PORT`, `MEMORYJS_PG_MIRROR`). `pg` stays an optional peer dependency; the script installs a copy in the cache folder when the repository has none. Windows x64 is tested end to end. Linux and macOS use the same code path and are not tested end to end; their checksums are pinned from the published `.sha256` files.
- 45 more PostgreSQL integration tests (47 in four files): schema on an empty and on an existing database, a concurrent first start, a look-alike function in a later schema of the `search_path`, an upgrade from release v2.6.0, tenants in separate schemas, full-text search, every entity and relation field, the prospective-intention fields, unicode and large values, SQL-shaped names, keys named `constructor`, `prototype` and `__proto__` compared with JSONL and SQLite, 5000 entities, two writers on one database, rollback of a failed `saveGraph`, `close()` and reuse, lost connections, a server restart and a server crash in the middle of `saveGraph`. Each file makes its own scratch database; the tests that stop the server run only under `bun run test:postgres`.
- CI job `postgres (18)` runs the PostgreSQL integration tests on a `postgres:18` service container with a throwaway password. It is a new check and is not required until branch protection lists it.
- `GitRunner.checkCleanWithGitDir()` runs the checks of `checkClean()` and resolves the real path of the git directory with one `git rev-parse`; it resolves `{ ok: true, gitDir }` or the same failure code as `checkClean()`.
- `StorageNotLoadedError`, and the `ErrorCode` member `STORAGE_NOT_LOADED`. A sync index read throws this error when the storage has not loaded and cannot load synchronously. The error message names the reason, and `cause` holds the file-system error when there is one.
- `IGraphStorage.isLoaded()`, an optional predicate that reports whether the storage has loaded. The caller idiom stays `await storage.ensureLoaded()`; a storage without `isLoaded` is treated as not loaded.
- `ErrorCode.REF_CONFLICT` and `ErrorCode.REF_NOT_FOUND`. `RefConflictError` and `RefNotFoundError` use them. The code strings (`'REF_CONFLICT'`, `'REF_NOT_FOUND'`) are the same as before.

### Changed

- Behaviour change: `serve` comma-joins a repeated query key (`?q=a&q=b` gives `q` = `a,b`), as `RestRequest.query` documents. Before, the last value won.
- Behaviour change: `serve` parses a body when the media type is `application/json` or ends in `+json`, without letter case and with parameters ignored. Before, `Application/JSON` was not parsed and `text/notjsonreally` was.
- Behaviour change: `RestRouter` logs a 4xx (413, 408, invalid JSON, bad URL encoding) at warn level and a 5xx at error level. The `serve` log line reads `[RestRouter.serve] request failed:`.
- Behaviour change: `boundResult`, `createRecursaTools` and `createAmrTools` throw `RangeError` for a `maxBytes` that is not an integer of at least 64. Before, `NaN`, `0` or a negative budget turned every result into an empty preview.
- `list()` of the tool sets returns a fresh copy of the descriptors on each call; an edit of a nested schema no longer changes later results.
- `MCPToolObserverAdapter.wrapToolCall`: an observer failure is logged at warn level and no longer changes the result or the error of the tool call; `observeError` is no longer called after a failed `observeComplete`.
- Behaviour change: an update in `ctx.batch()` or in a `TransactionManager` transaction goes through `UpdateEntitySchema`, as `EntityManager.updateEntity` does. The schema drops an unlisted key, so a batch update no longer renames an entity through `name` (which left its relations, children and indexes on the old name) and no longer stores a key such as `isAdmin`; an invalid value (an `importance` of 99, a blank tag) fails the operation. A relation create goes through `CreateRelationSchema`, as `RelationManager.createRelations` does, and needs both endpoints: before, a transaction, or a batch with `validateBeforeExecute: false`, stored a relation to an entity that does not exist, or a blank relation type.
- Behaviour change: the create schema (`CreateEntitySchema`) lists every optional field that the storage backends persist (`OPTIONAL_PERSISTED_ENTITY_FIELDS`), with the validators of `UpdateEntitySchema`. The 32 new fields are `sessionId`, `conversationId`, `taskId`, `expiresAt`, `isWorkingMemory`, `promotedAt`, `promotedFrom`, `markedForPromotion`, `lastAccessedAt`, `accessPattern`, `decayRate`, the `SessionEntity` fields, the `ArtifactEntity` fields and six subclass record fields. A create in `ctx.batch()`, in a transaction or through `createEntities` can now write an agent, session or artifact entity; the strict schema refused it before. The JSON import checks the type of these fields too: a `decayRate` that is not a number, for example, is an import error. A test iterates the persisted-field list, so a new stored field that the create schema does not list fails it.
- Behaviour change: an entity name, an entity type, a tag, a relation endpoint or a relation type of white space only is refused (`... cannot be empty`) by the create schemas and by each import format. The schemas trim before the length check; before, `'  '` passed. The schemas that name an existing entity or relation (delete, observation, parent and version fields) keep the earlier rule, so an entity that an earlier release stored under a blank name can still be read, changed, linked and deleted. The GEXF test of the XML-forbidden characters and the edge-case test of a blank name now state the new behaviour.
- Behaviour change: an update in `ctx.batch()` or `TransactionManager` leaves `trigger`, `action`, `lifecycle`, `maxFireCount` and `cancelOnEvent` as they are, as `EntityManager.updateEntity` does; before, a batch update could put a cancelled intention back to `pending`. The list is `PROSPECTIVE_STATE_FIELDS` (`src/core/persistedEntityFields.ts`).
- The create schema refuses a prospective lifecycle `fired` with `fireCount` 0.
- A dry run of `importGraph` gives the same counts and errors as the real run: a relation to an entity of the same import and a repeated name or relation were counted differently before.
- GEXF export writes a tab, a line feed and a carriage return in an attribute value (node id, label, attribute value, edge endpoints) as a character reference, because an XML parser turns each of them into a space.

- Behaviour change: format marker and versioning rule. The CSV export (in memory and streamed) starts with the line `# memoryjs-csv v2`, and the GraphML export holds a graph-level data element (`<key id="g0" for="graph" attr.name="memoryjs_format" attr.type="int"/>` and `<data key="g0">2</data>` as the first child of `<graph>`, valid GraphML). The importers apply the list unescaping and the apostrophe strip only when this marker is present. A file without it (every file that an earlier release wrote) is read as the earlier release read it: lists split at every `;`, no backslash or apostrophe is touched. One exception: a quoted CSV field with a line break is now read whole (see Fixed), where the earlier reader truncated or dropped that record; every record that the earlier reader kept without a line break reads the same. A marker with a higher version number is read as version 2, and `result.warnings` names the version. The GraphML marker is the graph-level key with `attr.name="memoryjs_format"`, found by name in any attribute order and with either quote, so a tool that renumbers the key ids keeps it; a `g0` key with another name is not a marker. Forward compatibility, measured with the released reader (the `IOManager` of the release before this change, run on a marked file): it skips the CSV marker line (a `#` line before the first section is a comment) and ignores the GraphML graph-level data element, so it imports the other content of a marked file; it does not undo the escapes (`a\;b` splits there) and it does not undo the formula guard. The corpus of released files and the measurement are in `tests/unit/features/fixtures/legacyIoCorpus.json`.
- Behaviour change: the Mermaid export (`exportGraph(graph, 'mermaid')`) writes a diagram that the Mermaid flowchart parser accepts for hostile names and types. Before, an entity named `end` (any other keyword such as `graph`, `subgraph`, `flowchart`, `class`, `classDef`, `click`, `style`, `linkStyle`, `default` or `direction` too) got that word as its node id, and the parser refused the diagram (`Parse error ... got 'end'`). Now a node id that is such a keyword, in any letter case, or that starts with a digit, gets the prefix `n_` (`n_end`, `n_1abc`), and a numbered suffix keeps it unique. An id that is not fragile keeps its bytes, among them `oval`, `xray` and `endpoint`: the exporter always writes a space and a quoted label between an arrow and an id, so a leading `o` or `x` cannot form an edge marker. A label (node text and edge text) writes each line break as `<br/>` and each of `" # & ; \` [ ] ( ) { } < >` as its Mermaid entity code (`#quot;`, `#35;`, `#amp;`, `#59;`, `#96;`, `#91;`, `#93;`, `#40;`, `#41;`, `#123;`, `#125;`, `#lt;`, `#gt;`); before, only the double quote was escaped and a line break ended the label. An empty relation type is an edge without a label (`A --> B`), because the grammar refuses an empty quoted label. A clean graph keeps its bytes. Checked with the Mermaid flowchart parser (a hosted validator, with synthetic names only): the old output fails at the first `end`, the new output parses and renders.
- Behaviour change: the Markdown export writes each name, type, observation, tag and relation endpoint as literal text through one helper (`mdText`, with `mdCode` for the tag code spans). Before, every field was raw, so an observation such as `# x`, `- x`, `<script>` or `[x](javascript:alert(1))` became a heading, a list item, raw HTML or a link when a renderer read the file. Now a line break becomes one space; a backslash gets a backslash in front when punctuation follows; the characters `` ` * [ ] | ~ ``, an underscore at a word edge, a `<` that starts a tag and an `&` that starts an entity get a backslash in front; a leading `#`, `-`, `+`, `>` or number with `.` or `)`, and a trailing `#`, get one too; leading white space goes. Tags use a code fence that is longer than any backtick run in the tag. Text without these characters, such as `Alice`, `snake_case`, `a -> b` and `issue #42`, keeps its bytes, and so does a graph that holds only such text. A bare URL in an observation stays text as written, and a Markdown renderer may still link it.
- Behaviour change: `IOManager.exportGraphWithCompression(graph, 'csv', ...)` writes the same CSV when it streams to a file as when it builds the text in memory (`exportGraph(graph, 'csv')`): the `# ENTITIES` and `# RELATIONS` sections, the header `name,entityType,observations,createdAt,lastModified,tags,importance`, the quoting and the formula guard, and it now writes the relations too. Before, a graph above the streaming threshold (or a call with `streaming: true`) got a different file, without section markers and with a different header (`name,type,observations,tags,importance,createdAt,lastModified`), fully quoted and without relations, which `importGraph` could not read; the format of an export depended on the size of the graph. The streamed text is byte for byte the in-memory text. `StreamingExporter.streamCSV(graph)` called directly keeps its entity-only layout, because tests pin it and its doc comment says that relations are not written (no guide documents the header); the new option `streamCSV(graph, { importable: true })` writes the importable layout, and `IOManager` uses it. `entityCount` and `relationCount` of the result count both sections. The updated test: `tests/integration/streaming-export.test.ts` ("should stream CSV format correctly").
- Behaviour change: the CSV and GraphML exports escape a backslash and a semicolon inside an observation or a tag (`a;b` is written as `a\;b`, `c\d` as `c\\d`), and the imports read the escapes back, so an observation that holds a semicolon is no longer split in two. A list without `;` and `\` keeps its bytes. The escaping applies only to a file that carries the format marker (below). The GEXF, Markdown and RDF exports are not importable and are unchanged.
- Behaviour change: the GraphML, GEXF and RDF/XML exports replace each character that XML 1.0 does not allow with U+FFFD (the replacement character). These are U+0000 to U+0008, U+000B, U+000C, U+000E to U+001F, U+FFFE, U+FFFF and a lone surrogate. XML 1.0 refuses them also as character references, so escaping could not help, and a strict parser refused the whole document. One helper does the replacement for the three formats and the text is otherwise unchanged: tab, line feed, carriage return, U+007F, U+0085, astral characters and U+FFFD itself keep their bytes. A name or a value that holds such a character is no longer the same text after an import of the exported GraphML (the character is U+FFFD), which is the only text that XML 1.0 can hold. The Turtle, RDF/XML and JSON-LD exports also build their IRIs with a lone surrogate replaced by U+FFFD; before, `encodeURIComponent` threw a `URIError` on it, and so did the export.
- Behaviour change: a CSV export and import round-trip the formula guard (`escapeCsvCell`, `escapeCsvFormula`). A cell that starts with `=`, `+`, `-`, `@`, tab, carriage return or line feed still gets a leading apostrophe, which a spreadsheet reader does not show (OWASP, "CSV Injection"). To make the round trip exact, the writer adds one more apostrophe to a value that already starts with apostrophes and then one of these characters (`'=x` is written as `''=x`), and the importer takes one leading apostrophe off such a cell (`unescapeCsvFormula`, in `src/utils/entityUtils.ts`). `escapeCsvFormula` maps every string to a different string and `unescapeCsvFormula` undoes it. The importer applies the strip only to a file that carries the format marker (below). `src/cli/formatters.ts` uses the same helper, so its CSV output changes for such values.
- Behaviour change: the CSV formula guard (`escapeCsvFormula`, `escapeCsvCell`) also guards a value that starts with a line feed, as OWASP lists it with tab and carriage return: `\n=1+1` is exported as `"'` + line feed + `=1+1"`. The strip of the importer (`unescapeCsvFormula`) knows the character too, so the scheme stays lossless. `src/cli/formatters.ts` uses the same helper, so its CSV output changes for such a value.
- Behaviour change: in a CSV import, a quote opens a quoted field only at the start of a field. A quote in the middle of an unquoted field is data (`5" pipe,t,o` has the name `5" pipe`); before, it switched the quote mode on for the rest of the line. A record with more than 7 entity fields or more than 5 relation fields is reported and skipped (the extra fields were dropped before).
- Behaviour change: the DOT export (`exportGraph(graph, 'dot')`) breaks the node label into lines. The label parts (name, `Type: ...`, `Tags: ...`) now join with `\n`, the DOT line break, and each part is escaped on its own, so a backslash in a name is still written as `\\`. Before, the join text went through the escaper, and the output held `\\n`: Graphviz showed a literal backslash and `n` between the parts. The node ids, the edge labels and the escaping of names are unchanged. Only the label bytes change: `label="a\\nType: t"` is now `label="a\nType: t"`. A caller that compares the output bytes, or that reads the `\\n` separator, must change.
- Internal rewrite with no change in behaviour: `IOManager` and `StreamingExporter` (`src/features/IOManager.ts`, `src/features/StreamingExporter.ts`) keep their public names, signatures and behaviour. The two files are about 35% smaller in lines and about 25% smaller in tokens (2,474 lines and 21,753 tokens before; 1,610 lines and 16,423 tokens after; tokens counted with the `o200k_base` encoding). The rewrite passes 2,030 frozen checks written against the original files (2,030 passed, 0 failed), and the full suite passes unchanged (13,795 passed, 53 skipped). A comparison with the TypeScript checker of the 28 exported names and of every public and protected member shows the same types. The emitted declarations of `StreamingExporter` are byte-equal. Those of `IOManager` differ by the order of `readGraphMlDataValue` and by one removed duplicate `VisualizeOptions` declaration (the merged shape is the same four optional properties). Private members differ in two ways only, and no declaration shows either: three validation helpers rename parameters, and the private `StreamingExporter.writeStreamed` takes a callback of a different internal type. Limit: the doc blocks that remain are one sentence each. The files hold 53 and 13 JSDoc blocks instead of 82 and 18, and the `@param` (15 to 3), `@returns` (8 to 1) and `@example` (4 to 0) tags and one `@private` tag are gone. Every `@experimental` and `@throws` tag stays on the same member. No test changes.
- Behaviour change: `PostgreSQLStorage` keeps an extension key named `constructor`, `prototype` or `__proto__`. Before, it dropped these three keys when it wrote an entity and when it read the JSONB `extra` column of an entity or a relation, without any message. Now it stores them and returns them as own enumerable data properties (the same as SQLite). No key changes a prototype: `Object.getPrototypeOf(result)` is still `Object.prototype`, an own `__proto__` key stays an ordinary property, and `({}).polluted` stays `undefined`. A caller that relied on the drop must filter these keys itself. JSONL still writes a fixed list of fields, so it keeps none of the unknown fields.
- Behaviour change: `PostgreSQLStorage` changes the type of three columns of a table that already exists, once, when the storage starts: `importance` and `confidence` from `NUMERIC` to `DOUBLE PRECISION`, and `ttl` from `INTEGER` to `BIGINT`. Releases up to v2.7 made them `NUMERIC(4,2)`, `NUMERIC(4,3)` and `INTEGER`. The check looks at the column type only, so a table that someone made by hand with a `NUMERIC` `importance` or `confidence` column, or an `INTEGER` `ttl` column, is altered too. Values that the old types had already rounded stay rounded. `ALTER COLUMN TYPE` rewrites the table and holds an exclusive lock while it runs.
- Behaviour change: `PostgreSQLStorage` returns entities and relations in the order of a new `seq` identity column (`ORDER BY seq`), which the storage adds to a table that lacks it. An upsert does not change `seq`, so an updated entity keeps its place after a restart. Before, the order was the physical order of the table, and an update moved a row to the end. The rows that exist when the column is added get numbers in the order in which PostgreSQL scans the table at that moment (the physical order, not always the insert order), so the order after the upgrade can differ from the insert order. Adding the column rewrites the table and holds an exclusive lock while it runs.
- Behaviour change: `PostgreSQLStorage.fullTextSearch` indexes only the first 100000 characters of the observations (joined by spaces) and the first 100000 characters of the tags of an entity. The stored data is complete, but text after that limit cannot be found by full-text search. The limit keeps a row below the tsvector size limit of 1048575 bytes.
- Internal rewrite with no change in behaviour: `ManagerContext` and the eight facades under `src/core/context/` (`AgentBookkeepingFacade`, `AgentCognitionFacade`, `AgentMemoryFacade`, `BootstrapFacade`, `KnowledgeGovernanceFacade`, `LearningFacade`, `SearchFacade`, `StorageInfraFacade`) keep their public names, signatures and behaviour, and are about 40% smaller (2,994 lines and 31,547 tokens before; 1,870 lines and 18,940 tokens after; tokens counted with the `o200k_base` encoding). Some getters take their return type from inference instead of an annotation. A comparison of the emitted declarations shows the same type for each of the 167 public class members; `ProceduralGraphConfig.backing` names its object type through a local alias with the same structure. Long doc comments are gone, but every stability tag of the original (`@internal`, `@experimental`) stays on the same member; the emitted declarations of these files hold 99 doc blocks instead of 309. The rewrite passes 1,101 frozen checks written against the original files, and the full suite passes unchanged. These files lose type-only imports (1,353 type-only imports in the repository, 1,418 before). No test changes.
- Internal: the `AmrSync` tests copy a template repository for each test instead of starting `git init`, `git add` and `git commit`, and their git config turns auto maintenance off (`git commit` starts a second process for it). `writeAmrFile` and `writeAmrFiles` use `checkCleanWithGitDir()`, so a write starts 8 git processes instead of 9.
- Internal: `tests/integration/postgres-storage.integration.test.ts` runs two cold-load checks of `PostgreSQLStorage` over the real `pg` driver when `MEMORYJS_TEST_PG_URL` is set, and is skipped otherwise: a failed index build leaves the storage not loaded and the next `ensureLoaded` retries, and two concurrent cold loads read each table once.
- Internal: the entry-point probes (`readsOnFreshContext`, `segmentModeEntryPoints`) have an mmap lane (`MEMORY_USE_MMAP=true` with a 1 byte threshold). Every public async method in their tables sees the stored records on a fresh context, and the sync readers throw `StorageNotLoadedError` cold and work after `ensureLoaded()`. No method needed a fix.
- Internal: a test pins the short busy timeout of the open that a cold SQLite sync read starts (`SYNC_OPEN_BUSY_TIMEOUT_MS`, `MEMORY_SQLITE_SYNC_OPEN_BUSY_TIMEOUT_MS`). A database row without an id makes the open write a backfill, a second connection that holds `BEGIN EXCLUSIVE` on the WAL database blocks that write, and the read then waits for the busy timeout: 5.6 s with the normal 5 s timeout, 0.5 s with the short default. The test fails when the default is 5000.
- Internal merge with no change in behaviour: `BM25Search.tokenize` calls the shared `tokenize` of `src/utils/searchAlgorithms.ts` and removes stopwords on top, instead of repeating its four steps. A test pins the output for the empty string, punctuation, unicode, digits, mixed case, stopwords, a very long token and every whitespace kind.
- Behaviour change: the 17 public sync readers `DecisionManager.get`, `HeuristicManager.get`, `ProjectContextManager.get`, `ToolAffordanceManager.get` and `rollingStats`, `SkillManager.get` and `loadForContext`, `InstructionSetManager.get`, `BoundaryRecorder.lookup`, `MultiAgentMemoryManager.isMemoryVisible` and `recordCrossAgentAccess`, `ConsolidationPipeline.isPromotionEligible`, and `WorkThreadManager.get`, `list`, `getChildren` and `canTransition` throw `StorageNotLoadedError` on a cold storage that cannot load synchronously (JSONL segment mode, a file read by mmap). Call `await storage.ensureLoaded()` first in these modes. On JSONL single-file and SQLite they load and answer.
- Behaviour change: `EntityManager.setImportance`, `getVersionChain`, `getLatestVersion` and `getLatestPublished`, `ObservationManager.getObservationsFor`, `FreshnessManager.refreshEntity`, `ContextWindowManager.retrieveMustInclude`, `ConsolidationPipeline.promoteMemories`, `consolidateSession` and `consolidateSessions`, `DecisionManager.getChain`, `WorkingMemoryManager.getSessionMemories` and `getPromotionCandidates`, `Bootstrapper.run`, `ExplorationNotes.write` and the `LearningTrace` writers load the storage first, so they see stored records on a fresh context on every backend.
- Behaviour change: on JSONL and SQLite, a sync index read (`getEntityByName`, `hasEntity`, `getEntitiesByType`, `getEntityTypes`, `getLowercased`, the relation lookups and the observation-word lookups) on a storage that has not loaded yet now loads first and returns the stored records, or throws `StorageNotLoadedError` when a sync load is not possible. Before, it returned not-found. PostgreSQL is unchanged: a cold sync read there returns not-found, so a caller awaits `ensureLoaded()` first, as the async manager methods do.
- Behaviour change: on SQLite, a sync read opens the database only when the storage was never opened, and only when the database file exists. After `close()` a sync read never opens, whatever was called since (also `clearCache()`); it serves the retained cache, as before, and only `ensureLoaded()` reopens. A sync read on a path with no database file returns not-found and creates no file. A sync read that opened the database holds its handles until `close()`, so a caller that only reads must still call `close()` before it removes the directory. After a failed open (a corrupt file, a lock held by another connection), the next sync read tries the open again. An open that a sync read starts waits at most 250 ms for a lock that another connection holds (`MEMORY_SQLITE_SYNC_OPEN_BUSY_TIMEOUT_MS` overrides it), then throws `StorageNotLoadedError`; the opened connection then uses the normal 5 s busy timeout, and `ensureLoaded()` always does. `graph:loaded` fires once the storage is fully open, so a listener that reads the storage opens nothing again. The session, content-hash, full-text and embedding reads follow the same rule.
- Behaviour change: a sync index read on a JSONL storage that has not loaded throws `StorageNotLoadedError` in these cases, where it returned not-found before: segment mode (`MEMORY_STORAGE_SEGMENT_COUNT` >= 2) with segment files present; a file that `ensureLoaded` reads by mmap (`MEMORY_USE_MMAP=true` and a size above `MEMORY_MMAP_THRESHOLD_BYTES`); a path that cannot be read (for example a directory, `EISDIR`, or `EACCES`), with the error in `cause`; a file whose records the index build refuses, with the error in `cause`. A SQLite database that cannot be opened throws the same error. A missing file still gives an empty graph.
- Behaviour change: `WorkThreadManager` and `TransitionLedger` read their stored records on first use. A new instance over a stored file no longer needs an explicit `load()`: `get`, `list`, `getChildren`, `canTransition`, `query`, `getHistory`, `detectRegressions`, `size` and `compact` see the stored records, and the async methods of `WorkThreadManager` load first.
- Internal rewrite with no change in behaviour: 11 files under `src/search/` (`EarlyTerminationManager`, `LLMQueryPlanner`, `LLMSearchExecutor`, `ParallelSearchExecutor`, `QueryAnalyzer`, `QueryLogger`, `QueryParser`, `QueryPlanCache`, `QueryPlanFormatter`, `QueryPlanner`, `ReflectionManager`) have the same public names, signatures and behaviour, and are about half the size (3,467 lines before, 1,731 after). The import graph changes in three places: `QueryParser` no longer imports the unused type `BooleanOpNode`, `QueryPlanner` no longer imports the unused type `SymbolicFilters`, and `QueryPlanFormatter` re-exports the type `SubQuery` from `../types/index.js` (the `src/search` barrel does not export it). No test changes.
- Internal merge with no change in behaviour: the Recursa tool adapter (`recursaToolSupport`, `recursaToolSchemas`) takes its reserved keys (`__proto__`, `constructor`, `prototype`) from `UNSAFE_RECORD_KEYS`, the set that the start of a learning run uses, instead of a copy. The refused and accepted ids are the same, and a test pins both sets.
- Internal: the test of the `bench` script asks `vitest list` which performance files the default config and `RUN_PERF=true` select, instead of matching the config text. It fails when the config stops excluding `tests/performance` or stops honouring `RUN_PERF`. The child process has a 30 s timeout, and a spawn error or a non-zero exit fails the test with that error.
- A rubric that repeats a criterion id is now refused where a run or a task is created in code, as the Recursa tool schemas already refused it. `LeafLearner.start`, `LeafLearner.learn` and the recursive start throw `RangeError: duplicate criterion id <id> in the rubric of task <task>`. `PracticeTaskGenerator` treats an LLM draft with a repeated id as malformed: it takes the existing retry (two attempts), then the templates, and the repeated id is never dropped or renamed. All three refusals call one check (`firstDuplicateCriterionId`, next to `firstResultFor`). Before, `LeafLearner.start` accepted a rubric `[c1 expecting 'a', c1 expecting 'b']`, and with results `[pass, fail]` `allPass` was true. A run stored before the rule still loads. For such a run, the failed-criteria lookup of `Diagnoser` and the fallback lookup of `LLMRubricJudge` now take the first result for an id too, as scoring does. Before, `Diagnoser` counted the id as failed when any result failed, and `LLMRubricJudge` took the last fallback result. The refusal applies to new runs only: a run stored before the rule, and the children that `RecursiveLearner.plan` derives from it, are not checked again.
- `LeafLearner.start`, `LeafLearner.learn` and the start of `RecursiveLearner` (so also `ctx.learningLoop(deps).start` and `.learn`) now throw a `RangeError` for the task ids `__proto__`, `constructor` and `prototype`. These are the ids that the Recursa tool schemas already refused, now from one shared set (`UNSAFE_RECORD_KEYS`, not exported from a barrel). The run keeps results, feedback and answers in plain objects keyed by task id, and an assignment to `__proto__` sets the prototype and creates no entry, so a solved task with that id was scored as a solver failure. Before, the library API accepted the ids. Ids that only inherit a member name, such as `toString`, still work. The refusal applies to new runs only. A recursive run that was stored with `constructor` or `prototype` still plans and continues. A stored run with `__proto__` cannot be scored, so its next child start throws an error that names the run and the id.
- Internal merge with no change in behaviour: `KeyedMutex` lives in `src/agent/learning/KeyedMutex.ts` (not exported from a barrel; `RecursiveDrive` re-exports it), and `LearningTrace.flush` serializes its flushes through it instead of its own copy of the same tail-chaining code.
- A non-finite score (`NaN`, `+Infinity`, `-Infinity`) clamps to 0 everywhere `clamp01` is used, because a non-finite score is invalid input and must not become the strongest value. Two sites moved `+Infinity` from 1 to 0: the success rate of `ProcedureManager.refineProcedure` (a `successRateAlpha` of `+Infinity`) and the `weight` and `confidence` of the relation that `RelationConsolidator.consolidate` merges. `HeuristicManager` and `SkillManager` already gave 0.
- Internal: the temp repos of `tests/unit/tools/plan-doc-audit.test.ts` set their own hooks path, write the hooks and signing settings straight into `.git/config` and start git without a shell. Before, a global `core.hooksPath` ran its pre-commit hook on every test commit (2.5 s for one commit, against 0.1 s without it), so the file took 41 s alone and failed by timeout in a full run on a busy Windows host. It takes 6.6 s now. No change to the audit tool.
- A rubric must not repeat a criterion id, and a judge result list must not name an id more often than the rubric declares it. `recursa.learn.start` and `recursa.eval.run` now answer `invalid_args` for a task whose rubric repeats a criterion id. `LeafLearner.submit` (and so `recursa.learn.submit` with `kind: 'judge'`) now rejects a result list that names an id more often than the rubric does, with `RangeError: duplicate criterionId`. Before, both accepted such input, and a repeated id then scored one criterion with the result of another. A run stored with a repeated id in its rubric stays readable and still accepts one result for each criterion. A rubric passed in code to `Evaluator.evaluate` is not checked.
- Internal merges with no change in behaviour: one append fallback for entity, relation and failure writes (`appendEntitiesWithFallback`, `appendRelationsWithFallback` in `src/core/storageCapabilities.ts`, not exported from the barrel); `SearchFilterChain.filterByImportance` delegates to the shared filter; the file-backed index tiers run every operation through one lock helper and share one `put`; `GraphEventEmitter` stamps events in one private helper; thirty lazy getters in the context facades use `??=`.
- Internal merges of duplicate helpers, with no behaviour change: `definedOnly` (`src/utils/definedOnly.ts`, five copies), the prompt-data escaper of `MemoryDistiller`, `MemoryReconstructor` and `LLMQueryPlanner` (`src/utils/promptData.ts`), the import validation of `IOManager` and the date filters of `entityUtils`. None of the new helper files (`definedOnly.ts`, `clamp.ts`, `promptData.ts`) is exported from a barrel.
- Internal: the scoring of judged feedback (`failedFeedback`, `feedbackFromCriteria`, weights, task scores, aggregate metrics) lives once in the `@internal` module `src/agent/evaluation/feedbackScoring.ts`. `Evaluator` and `LeafLearnerStore` share it, and `LeafLearnerStore` keeps its exports. `LearningTrace.readState` and `readTasks` share one private reader, and the `DecayEngine` forget rewrite calls `omitNamedEndpoints`. No behaviour change.

### Fixed

- **Behaviour change:** `RestRouter` builds the request of a handler in one function (`bindInput`) for `dispatch` and `serve`; the requests that now get 400 are listed below. `params`, `query` and `body` stay separate fields and never merge. `params` holds exactly the parameters of the matched route, in an object without a prototype; before, the router spread the caller's `params` field into the handler request, so a custom route saw any key that the adapter put there, and `req.params.constructor` was inherited. `query` is a copy that holds own string values and has no prototype; before, the handler read the caller's object, so an inherited key was visible and a handler change reached the caller. The default routes were not affected: they read `name`, `entityType`, `observations` and `projectId` from the body by name, `name` only from the path, and cap `limit` at 200. A `GET /search` with an array `q` skipped the `maxQueryLength` check (the array length is 1) and then failed with 500. These requests now get 400 where they succeeded or failed with 500 before: a `dispatch` request whose `params` holds a route parameter name with a different value (the route value won silently); a query value that is neither a string nor a string array (a number, an object, `null`, a nested array); a reserved key (`__proto__`, `constructor`, `prototype`) in the query, or at any depth in the body; a body nested deeper than 64 levels; a non-object `params` or `query`. A string array in the query is joined with `,`, as `serve` joins a repeated key. A caller `params` key that is not a route parameter is dropped, and `undefined` query values count as absent. `dispatch` size-checks, scans and hands the handler one JSON copy of the body (`JSON.stringify`, then `JSON.parse`), so a getter cannot return one value to the checks and another to the handler; a `Date` field reaches the handler as a string, and an `undefined` or function field is dropped. A body that `JSON.stringify` refuses still gets 400. The reserved-key scan moves from `recursaToolSupport.ts` to `src/utils/ownValue.ts` (`scanUnsafeKeys`) and both adapters use it.
- `ctx.flushAudits()` (new) waits for every pending governance audit append. Call it before `close()` when the audit folder goes away.
- `PracticeTaskGenerator.generate` keeps the first of two LLM drafts with the same content; before, the repeated task id failed the call.
- `ProcedureStore` refuses two steps with one order before the first write.
- The interactive CLI `export` accepts `--include-restricted`.
- The dependency-graph tool never lists a component that holds a runtime cycle as type-only.
- Behaviour change: `ProspectiveMemoryManager.cancel()` (and a `cancelOnEvent` match, which calls it) keeps the fire count of the intention in the `cancelled` lifecycle. Before, it wrote `fireCount: 0`, so a recurring intention that had fired twice read as never fired after a cancel; `expireOverdue` already kept the count. An intention that never fired still has `fireCount: 0`.
- Behaviour change: the RDF/XML export writes a carriage return in element text (label, comment, subject) as `&#13;`, with the helper that the GraphML export uses for its text. An XML parser reads a raw carriage return, or a CRLF pair, as a line feed, so a strict parser got a different text. A tab and a line feed stay raw, and the apostrophe stays unescaped in RDF/XML text, as before.
- Behaviour change (security): a create in `ctx.batch()` (`BatchTransaction`) or in a `TransactionManager` transaction obeys the two other checks of `EntityManager.createEntities`, from the same code (`assertNameNotReserved` and `assertCreateAllowed` in `src/core/entityCreateChecks.ts`, which `createEntities` calls too). A name that starts with `profile-` or `diary-` needs the entity type `profile` or `diary`, and the governance policy `canCreate` can refuse the entity. Before, both checks were skipped on this route, so a batch could create a reserved name with another type, and could create an entity that the policy refuses. `ctx.batch()` takes the hooks of its context (`MEMORY_GOVERNANCE_ENABLED=true`, read on every call). `BatchTransaction` and `TransactionManager` have a method `setGovernanceHooks(hooks)`, as `EntityManager` has; without hooks no policy is checked, as before. A refusal fails that operation: `BatchResult.error` carries the message, and with the default `stopOnError` nothing is saved. An update or a delete in a batch or a transaction still skips `canUpdate` and `canDelete`, and a create in a batch writes no audit event.
- Behaviour change: a create in `ctx.batch()` (`BatchTransaction`) or in a `TransactionManager` transaction checks the entity against the create schema, as `EntityManager.createEntities` does. A blank name, type or tag, an invalid `trigger`, `lifecycle` or `maxFireCount`, an empty observation and a key that the schema does not list are refused; before, such an entity reached storage by this route. The refusal fails the operation: `BatchResult.error` and `TransactionResult.error` carry the issues (`Invalid entity data: name: Entity name cannot be empty`), `failedOperationIndex` names the create, and with the default `stopOnError` nothing is saved. The entity is stored as given, as `createEntities` stores it; a `createdAt` or `lastModified` in the data is still replaced by the batch timestamp and is not checked. Both paths call `validateEntitiesForCreate` and `validateEntityForCreate` (`src/core/entityCreateChecks.ts`). `CreateEntitySchema` lists `reflectionRecord`, a stored field that `KnowledgeRepository` writes through a batch, so `createEntities` accepts it too.
- Behaviour change: the create schema (`CreateEntitySchema`, used by `EntityManager.createEntities`) and the JSON import refuse a prospective intention whose `lifecycle.fireCount` contradicts its `maxFireCount`: a `pending` or `fired` lifecycle with a count at or above the cap, and an `expired` or `cancelled` lifecycle with a count above it. `ProspectiveMemoryManager` moves an intention to `expired` when its count reaches the cap, so it never writes these states. The JSON import drops the entity and names `lifecycle.fireCount` in `result.errors`; each field was checked alone before. A count without a cap, a cap without a lifecycle, and every state that the manager writes (`expired` at the cap, `expired` below it, `cancelled`, a recurring `pending` below the cap, `fired` below the cap) stay accepted. A JSON export that holds a contradicting intention, for example one that an earlier batch update left behind, no longer imports that entity. The rule is `contradictsFireCap` in `src/utils/prospectiveFireCap.ts`, which the schema and the import both call.
- Behaviour change: the GraphML export writes a tab, a line feed and a carriage return in a node id, an edge `source` and an edge `target` as a character reference (`&#9;`, `&#10;`, `&#13;`), and writes a carriage return in element text (entity type, observations, tags, relation type, timestamps) as `&#13;`. An XML parser replaces a raw tab, line feed or carriage return in an attribute value with a space, and a raw carriage return in text with a line feed, so a name such as `a<TAB>b` came back as `a b` from every reader except the memoryjs importer. The GraphML import decodes numeric character references (`&#9;`, `&#x0A;`) in ids, edge endpoints and every text value, in one pass together with the five named entities: the text `&amp;#10;` reads as `&#10;`, never as a line feed. A reference to a code point that XML 1.0 forbids, or beyond U+10FFFF, stays as written. The reader applies this to every file, marked or not. A file that holds only named entities reads as before, and a raw tab, line feed or carriage return in an attribute still reads as written, so a file of an earlier release (which wrote them raw) reads as before. A reader of an earlier release decodes the five named entities only, so it reads a new `&#9;` in a name as that text. The import still trims a name, as it does in every format. The strict XML test helper (`tests/unit/features/helpers/strictXml.ts`) applies line-end and attribute-value normalisation and decodes numeric references as an XML 1.0 parser does.
- CSV import (`importGraph('csv', ...)`): a file whose line ends are all CR (no LF outside quotes) is read, where it imported 0 entities without an error. In a file that has LF line ends a lone CR stays data, as before. A row that repeats the section header is skipped and reported in `result.warnings`; before it became an entity named `name`.
- CSV and GraphML round trip of white space: the CSV writer quotes a cell with white space at an edge (so the first cell ` # ENTITIES` cannot read as a section marker), and the list writer puts a backslash in front of white space at the edge of an observation or a tag (`\ `), which the reader of a marked file reads back, so an observation ` lead` or ` ` is kept. The schema still trims names, types, relation types and tags (tags are also lowercased), so those come back trimmed; an observation is never trimmed.
- `mdCode('')` (Markdown export of an empty tag) writes a code span of one space; before it wrote two backticks, which is not a code span.
- Round-trip contract, pinned by a seeded test over 300 graphs of hostile values (quotes, commas, CR, LF, CRLF, semicolons, backslashes, formula characters and apostrophes, tabs, astral characters, lone surrogates, white space, the section and format marker lines): JSON keeps every value. CSV (in memory) keeps every value. Streamed CSV keeps every value except that a lone surrogate becomes U+FFFD (the file is UTF-8). GraphML keeps every value except that a character that XML 1.0 forbids becomes U+FFFD. In every format an empty observation is not kept (JSON refuses the entity, CSV and GraphML drop the item) and the schema trims names, types, relation types and tags. A value that equals a section marker or the format marker cannot switch the reader or start a section. The JSON import on the SQLite backend keeps keys named `__proto__`, `constructor` and `prototype` as data under every merge strategy.
- JSON import (`importGraph('json', ...)`) keeps every nested key of a relation's `properties`. The object schema removed each key it does not list (`source`, `method`, `confirmationCount`, `contradictionCount`, `custom` and any other) without a message, while the JSONL and SQLite backends both keep the whole object and the JSON export writes it, so an export and import lost data. The keys that the schema lists are still checked (a wrong type names the relation's endpoints in `result.errors` and the relation is not imported), and the other keys are copied as own data, an own `__proto__` key included, with no change to a prototype. A test pins the round trip on both backends. No change to `src/utils/schema.ts` was needed: the open object is the storage contract.
- `EntityManager.createEntities` and the JSON import accept and validate the prospective-intention fields `trigger`, `action`, `lifecycle`, `maxFireCount` and `cancelOnEvent` with the shapes of `ProspectiveEntity` (`src/types/agent-memory.ts`). Before, the strict create schema refused them and the import dropped them, so a backup of an intention lost its trigger and its state. An invalid trigger, lifecycle, action or cancel condition is refused with the entity name. `UpdateEntitySchema` still strips these five fields without a message, as before, so `updateEntity` and `batchUpdate` cannot change them and `ProspectiveMemoryManager` stays the only writer of the state machine (a generic update cannot revive a cancelled intention). Import strategies for an existing intention: `replace` copies every field of the file, the lifecycle included, so it restores a backup; `merge` keeps the lifecycle, the trigger and every other field and only unions the observations and tags and takes the importance; `skip` and `fail` do not touch it. The parity fixture `schemaParity.json` holds the JSON schema of these properties on `CreateEntitySchema` and `BatchCreateEntitiesSchema` as this implementation writes them (zod 4.6.7 is no longer installed to record them), and none on `UpdateEntitySchema`.
- JSON import (`importGraph('json', ...)`) no longer drops an entity without a message. The importer checked each entity against a strict schema of ten core fields, so an entity that the JSON export wrote with any other stored field (`ttl`, `confidence`, `projectId`, `observationMeta`, the version, agent, session, record and prospective-intention fields) was dropped: no error, no count, so an export could not be imported back. Now every field that the storage layer persists (`OPTIONAL_PERSISTED_ENTITY_FIELDS` in `GraphStorage`, now exported, the one list) is read and kept, checked by its create schema when it has one. A key that no backend persists (JSONL and SQLite write fixed field lists) is ignored, and `result.errors` names the entity and the key (`Entity "A": unknown field "mystery" ignored`), as it names an entity or relation that fails its schema (`Entity "Bad": importance: ...`). The item is still dropped when it fails its schema, and under the `fail` strategy an error stops the save. A key named `__proto__`, `constructor` or `prototype` never becomes an own key of the entity or changes a prototype; inside a stored value (`source`) it stays own data, and the `replace` strategy copies with `setOwnValue`. A relation `metadata` key `__proto__` stays own data as well: the record schema leaves that key out, so the importer copies `metadata` itself.
- `StreamingExporter.entityToCSVRow` has its `@private` tag again.
- CSV import reads a quoted field that holds a line break (RFC 4180). It split the text at every `\n` first, so a name or an observation with a line break became two broken records, and the importer dropped both without an error: `# ENTITIES`, a header, `"A\nB",t,"o"` gave 0 entities and no message, and an export of a graph with such a value could not be imported back. The reader now splits records itself: a quoted field can hold commas, LF, CRLF and doubled quotes, and a heading or a `#` comment is seen only at the start of a record (an observation that holds the line `# RELATIONS` is data). A record that is malformed is reported in `result.errors` with its line (`CSV record at line 4: unterminated quote`, `CSV entity record at line 3: 1 field, expected 2 to 7`, `CSV relation record at line 8: 2 fields, expected 3 to 5`), the other records are still imported, and under the `fail` merge strategy nothing is saved. Before, a record with too few fields was skipped without a message, and one with too many lost its extra fields. The limits (10 MB of text, 100,000 entities, 100,000 relations) and their boundaries are the same; a schema failure still stops the import with `Invalid CSV entity <n>`.
- The CSV export quotes a first cell (the name of an entity, the `from` of a relation) that starts with `#`. The importer reads an unquoted record that starts with `#` as a comment, so an entity named `#todo` was dropped on import without a message.
- The Mermaid export gives every entity its own node id. Two entities of one name (for example `[X, X]`) both got the id of the last one (`X_2`), so the graph showed two nodes with the same id, and an entity whose name is empty got an empty id (a node line `["..."]`, and every edge of that entity was dropped). Now the first entity with a sanitised name keeps that name as its id, as before. Any other entity takes the first free id `<name>_2`, `<name>_3`, ..., and an entity with an empty name starts from `node`. A later entity that owns an id (`X_2`) is never pushed off it by a generated id. An edge refers to the first entity of a name. The ids of a graph without a collision are the same bytes as before. Names that differ but sanitise alike (`a b`, `a_b`, `a-b`) were already numbered apart; only equal names and the empty name were wrong. DOT, GraphML, GEXF and the HTML page use the name itself as the node id, so different names never collide there; equal names are the same entity key and stay one id.
- The GEXF export of a large graph no longer throws `RangeError: Maximum call stack size exceeded`. The export spread the node lines (six lines for each entity) and the edge lines into the arguments of `push`, and an engine passes only a limited number of arguments to a call: about 125,000 on Node 26, so a graph of about 21,000 entities failed. A test exports 200,000 nodes and 200,000 edges. The output bytes are the same. `IOManager.ingest` had the same defect in one place: it spread the list of the relations that it created (one for each chunk) into `push`; it now takes the list as it is. A search of `IOManager.ts` and `StreamingExporter.ts` found no other call that gets an array of the size of the graph: the other spreads write array literals (their size does not limit the stack), and there is no `Math.max`, `Math.min`, `String.fromCharCode` or `concat` call on graph data.
- The GraphML export escapes the `importance` value. It was the only value of the GraphML, GEXF, RDF/XML and HTML exports that went into the document as given. `importance` is typed as a number, but a value in a hand-edited JSONL file (or in a graph that a caller builds and passes to `exportGraph`) can be a string, and a string such as `<x>` was written as markup: `<data key="d5"><x></data>`. The output for a number is the same bytes as before. A test now puts a hostile value into every field that these four exports write, and reads each output back with a strict XML reader; no other field was found that is written raw. Not changed: a control character such as U+0001 in a value is not valid in XML 1.0, and the escaper keeps it, so such a value still gives a document that a strict parser refuses.
- `IOManager.visualizeGraph` applies the path check of the other export writers to `outputPath`. A path with a `..` segment throws a `FileOperationError` (`Path traversal detected in file path: <path>`, the error of `exportGraphWithCompression` with `streaming`) before the graph is read, and no file is written. A path without `..` is written as before, and it is not confined to a base directory. Before, `outputPath` went to `durableWriteFile` as given.
- `PostgreSQLStorage` did not work on a real PostgreSQL server before this change. Since v2.8.0, which added the generated `fts_vector` column, no release could create its tables: on PostgreSQL 12 and later the server rejected the column with "generation expression is not immutable", and the failed DDL rolled back the `CREATE TABLE` as well; on PostgreSQL 11 and earlier the syntax does not exist. Releases v2.6.0 and v2.7.x had no such column, but they were not run on a real server either, and the rounding and overflow of numeric columns below come from their schema. The unit tests use a mocked `pg` client and could not show any of this. The entries below come from the first run of the storage against a real server.
- `PostgreSQLStorage` builds the generated full-text column on a helper function of its own schema, whatever the `search_path` of the connection holds. The setup looked the helper up with `to_regprocedure`, which follows the whole path, and created and called it without a schema, so a function with the same name in a later schema (for example `search_path` `app,evil`) became the base of the column and full-text search found nothing. The helper is now looked up and created in the schema of the tables (`current_schema()`), the column calls it schema-qualified with quoted names, and the helper pins its own `search_path` to `pg_catalog, pg_temp` and names its built-ins with `pg_catalog.`, so a look-alike `array_to_string(text[], text)` in another schema is not called either. Every other call in the schema setup and in `fullTextSearch` (`format`, `to_regprocedure`, `current_schema`, `hashtext`, `pg_advisory_xact_lock`, `plainto_tsquery`, `ts_rank` and `@@`) names `pg_catalog` too: a function in a later schema with more exactly matching argument types wins over the built-in. The test runs the schema setup and a search with look-alikes of all of them. The name has a version (`memoryjs_array_to_text_v1`) and the function is created only when it is missing, never with `CREATE OR REPLACE`: a generated column stores values that the function computed, and a replaced body would leave old rows on the old result. A later release that changes the limit creates a new name and rebuilds the column. An existing function of that name must have the expected body, be `IMMUTABLE` and pin the `search_path`, or the setup stops with an error.
- `PostgreSQLStorage` creates its schema on a real server. The generated `fts_vector` column called `array_to_string`, which is only STABLE, so PostgreSQL rejected the DDL with "generation expression is not immutable" and every operation failed on every real server since v2.8.0. The column now calls an IMMUTABLE wrapper function.
- `PostgreSQLStorage`: several processes that start on an empty database at the same moment no longer fail with a duplicate key on `pg_type_typname_nsp_index` (the schema DDL takes a transaction-level advisory lock), and a second schema in one database (`search_path`) gets its own `fts_vector` column.
- `PostgreSQLStorage` sends every JSONB parameter as JSON text. `observationMeta` is an array, `pg` sent it as a PostgreSQL array, and the column rejected it with "invalid input syntax for type json", so no entity that has it could be saved.
- `PostgreSQLStorage` stores `importance` and `confidence` exactly (they were `NUMERIC(4,2)` and `NUMERIC(4,3)`, which rounded 7.123456 to 7.12) and stores a `ttl` of more than 24.8 days (it was `INTEGER` but is in milliseconds). New tables use `DOUBLE PRECISION` and `BIGINT`; a table that an older release made is altered once.
- `PostgreSQLStorage` saves an entity with a very large observation. A tsvector holds at most 1048575 bytes, and 2 MB of different words failed with "string is too long for tsvector". Full-text search now indexes the first 100000 characters of the observations and of the tags; the stored data is complete.
- `PostgreSQLStorage` keeps the graph order after an update and a restart. Rows come back in the order of a new `seq` column that an upsert does not change; before, an updated entity moved to the end after a restart.
- `PostgreSQLStorage` recovers after a failed start. The rejected schema promise was cached, so after the server came back every `ensureLoaded` failed with the old error. The pool and the `saveGraph` connection have error listeners: a server restart or an admin disconnect ended the process with an uncaught exception.
- `WorkThreadManager` retries the legacy migration after a failed rewrite. Before, `load()` marked the migration done before its rewrite loop, so a rewrite that threw part-way (a storage error on the second legacy thread) left the other legacy threads in the legacy shape for the life of the manager: the next async call skipped the load. The flag is now set after the loop. The next async call loads again and rewrites the rest; a thread that already moved to the new shape is not rewritten again.
- On a fresh context over a stored file, on every backend: `SessionManager.startSession` no longer writes a new session over a stored one with the same id; `endSession`, `linkSessions`, `getSessionChain`, the `SessionCheckpointManager` methods, `DecayEngine.reinforceMemory` and `reinforceMemories`, and `EpisodicMemoryManager.addCausalLink` find the stored records; `DecisionManager.accept`, `reject` and `supersede`, the `PlanManager` lookups and transitions, `FailureManager.markResolved`, `MultiAgentMemoryManager.setMemoryVisibility` and `transferMemory`, and `ProspectiveMemoryManager.cancel` no longer report not-found; `FailureManager.record` accepts a stored blamed component; `getCausalChain`, `getDirectCauses`, `getDirectEffects`, `getNextEvent` and `getPreviousEvent` return the stored links; and `AccessTracker.recordAccess` keeps its count. Each public async method of these managers, and of `SessionQueryBuilder`, `ConsolidationPipeline`, `ContextWindowManager.retrieveWithBudgetAllocation`, `CollaborativeSynthesis`, `FailureDistillation`, `ProfileManager`, `ArtifactManager`, `BoundaryRecorder`, `CorpusMapper`, `PracticeTaskGenerator`, `SkillPublisher.importSkills` and the guarded-edit functions, awaits `storage.ensureLoaded()` before its first sync index read, so JSONL segment mode and PostgreSQL are covered too.
- A stored prospective intention keeps `trigger`, `action`, `lifecycle`, `maxFireCount` and `cancelOnEvent` through save and load on JSONL and SQLite (the SQLite fields go in the existing extension JSON column; no schema change). Before, an intention lost them on save and was not a prospective memory after a restart. A stored file without the fields still loads.
- A JSONL load whose index build throws commits nothing, on the sync path, the async path and in segment mode, so the next read tries again. Before, the cache was set before the indexes were built, and later reads returned wrong data.
- An own `__proto__` key (as `JSON.parse` makes it) is now kept as data through SQLite save and load, the audit snapshot redaction (`redactAuditSnapshots`) and the AMR export metadata. `constructor` and `prototype` keys already round-tripped through `saveGraph` and append on master and still do. `updateEntity` and `updateEntities` still strip `__proto__`, `constructor` and `prototype` on both backends, and a JSONL read still strips them.
- `deepCopyPlain` (the copy that `saveGraph` and the mutation views make), the knowledge digest (`canonicalKnowledgeJson`) and the procedural-graph `canonicalJson` keep an own `__proto__` key, as `JSON.parse` makes it, as data. Before, the copy set the prototype of the new object to that value and lost the key, and the digest ignored the key.
- A stored leaf run with the task id `__proto__` no longer continues silently. Old code could store such a run, and it scored the task as a solver failure, because an assignment to that key sets the prototype and creates no entry. `LeafLearner.next` and `LeafLearner.submit` now throw a `RangeError` that names the run and the id. `abort`, `state` and `result` still work, and `abort` ends the run. A recursive run with that id throws from `plan()` (the child start) with the same message.
- `RecursiveLearner` records the baseline pass of a task whose id only inherits an object member name (`toString`, `hasOwnProperty`). Before, `state.baseline[id] ??= ...` kept the inherited function, so the baseline of that task was never stored. The child pass maps and the validation answers are now read by own property as well.
- A recursive run that was stored before the start rules (a task id `constructor` or `prototype`, or a rubric that repeats a criterion id) still plans its children and continues. Before, the child start that `RecursiveLearner.plan` derives from the stored run applied the new-run rules and threw. The rules now apply to a start that the caller supplies (`LeafLearner.start`, `LeafLearner.learn`, `RecursiveLearner.start`, `RecursiveLearner.learn`), and the child start that the learner derives is marked with an internal key that is not part of the start options. A stored run with the task id `__proto__` cannot be scored (an assignment to that key sets the prototype), so its next child start throws an error that names the stored run and the id.
- `JsonlColumnStore` no longer lets two loads overlap in one generation. Before, a load that a `reload()` had made stale cleared the `loadPromise` of the newer load when it settled, so the next read started a third load. A late load then replaced the committed entries with a map that was read before a committed write, and the write was gone from the cache (the file kept it). A load now acts on the shared state only while it is still the current load.
- `KnowledgeEditor.edit` and the leaf diagnoser adapter (`createLeafLearnerDeps`) read tasks and results by own property. Before, a diagnosis that named an inherited object member (`constructor`, `toString`) found a function in `ctx.tasks` or `ctx.results`: the editor passed its `task not found` guard and then failed with a `TypeError`, and the adapter gave the diagnoser a function as the solver result of a failed task that had no answer. `RevisionValidator` was checked and needed no change: its pass table has an own entry for every planned task id, and `decideValidation` compares with `=== true`.
- `RelationConsolidator.consolidate({ apply: true })` restores a member that a failed merge replaced with all its declared fields (`from`, `to`, `relationType`, `createdAt`, `lastModified`, `weight`, `confidence`, `properties`, `metadata`), also when the relation was loaded from a JSONL file, where it carries the on-disk `type` key that the strict relation schema rejects. `weight` and `confidence` are clamped to 0 to 1 on restore, so an out-of-range value in an older file does not fail it. Before, the restore dropped `metadata` and reset `lastModified`, although the relation schema accepts both. It also checks what `createRelations` returns. A create that returns no relation (the key exists) is now a failed merge: the redundant members stay and `relationsCreated` does not rise. A restore that returns fewer relations than it was given is reported in `errors`.
- `npm run bench` runs the performance suite. Before, it ran `vitest run tests/performance`, but `vitest.config.ts` excludes that folder unless `RUN_PERF` is `'true'`, so the script found no test file. It now runs `npm run test:perf`, which sets `RUN_PERF` and runs one test file at a time.
- `JsonlColumnStore.reload` during a write no longer loses the write. Before, a read that ran after the `reload` and before the flush landed loaded the sidecar without the write and published it as the committed entries. The write did not replace that map, so the next write flushed a map without the first write and erased it. A write whose flush overlaps a `reload` now drops the cache when the flush lands, so the next read loads the file that the flush wrote.
- The learning code reads per-task data by own property. Before, a task id that names an inherited object member (`constructor`, `toString`, `__proto__`) with no entry in the plain object read as that member. `summarize` (`LeafLearnerStore`) threw `TypeError: Cannot read properties of undefined (reading 'find')`, the `byFailureMode` split and `feedbackOf` threw `is not iterable`, and `pick`, `summarizeChild` and `absorbChildCriteria` kept or skipped an entry that did not exist. The lookups go through one helper, `ownValue` (`src/utils/ownValue.ts`, not exported from a barrel). A write that assigns to the key `__proto__` is not changed.
- `ToolAffordanceManager.recordOutcome`, `HeuristicManager.add` (with an `id`), `HeuristicManager.reinforce`, `HeuristicManager.recordContradiction`, `ProjectContextManager.removeFact`, `removeConvention`, `removeCommand`, `removeGlossaryTerm` and `ProjectContextManager.forContext` wait for the storage load. Before, on a storage that had not loaded its file, they looked the record up in an empty name index. `recordOutcome` wrote a new one-call record over the stored record, so its history was lost. `add` with an existing id wrote a fresh record over the stored one and reset its counters. `reinforce` and `recordContradiction` returned `'not-found'`. The `ProjectContextManager` methods returned `false` or an empty string.
- `passesRubric` (`RevisionValidator`, `LeafValidation`) uses the first judge result for a criterion id, as `feedbackFromCriteria` and `scoreTask` do, through one lookup (`firstResultFor`). Before, one passing duplicate was enough, so the same judge output could pass validation while its feedback said `allPass: false`.
- `RelationConsolidator.consolidate({ apply: true })` creates the merged relation before it deletes the redundant members. Before, it deleted every member of a group first, so a failed create (for example a storage error) lost the whole group. A member that has the key of the merged relation is replaced first and restored when the create fails, and the error list names any relation that stays lost. After a failed merge, `relationsDeleted` counts only the relations that are really gone.
- `ExclusionManager.remove`, `HeuristicManager.remove` and `ToolAffordanceManager.remove` wait for the storage load. Before, a `remove` on a storage that had not loaded its file looked the record up in an empty name index, returned `false` and left the record.
- `JsonlColumnStore` reads (`get`, `has`, `keys`, `entries`, `size`) return committed entries only. Before, a write changed the in-memory map before its flush landed, so a read that ran during a flush that then failed could return a value that never reached the sidecar. A write now flushes a copy of the entries and publishes it after the flush lands. Reads still do not wait for a flush.
- `ObservationNormalizer` picks the pronoun gender from a whole word of the entity name, not from a substring. Before, "Alexandra" counted as masculine because it contains "alex", so "He" was replaced with "Alexandra". For "Alice Alexander", "She" stayed unresolved because the masculine check ran first. Names such as "Alexandria", "Bobcat", "Johnson" and "Lisabon" no longer match either. A camelCase boundary and any character that is not a letter or digit end a word. The lists of names are module constants.
- `RelationBuilder.withWeight` and `RelationBuilder.withConfidence` now throw for `NaN` and for every other value that does not compare as a number from 0 to 1, such as `undefined` and a non-numeric string. Before, the guard was `weight < 0 || weight > 1`, which `NaN`, `undefined` and a non-numeric string all passed, so they were set on the relation. (`null` and a numeric string such as `'0.5'` still pass the comparison.) `RelationManager.createRelations` already refused such a relation, so no such value reached storage through the manager.
- `ProcedureManager.refineProcedure` no longer stores a non-finite success rate. A `NaN` `successRateAlpha` made it return a `NaN` `successRate`; `NaN` now gives 0.
- `RelationConsolidator.consolidate` no longer fails the merge of a relation with a non-finite `weight` or `confidence`. When the relation source returned a `NaN` weight or confidence, the merged relation failed schema validation after `consolidate({ apply: true })` had deleted its members, so the relation was lost and the error went into `errors`. The merged relation now carries 0 for such a value.
- `Evaluator.evaluate` now uses the first judge result when a judge returns several results for one criterion id. Before, it kept the last, while the leaf learner and every scoring lookup kept the first, so the same task, judge and answer scored differently in the two paths. A rubric may repeat a criterion id, and the built-in judge then returns one result per criterion.
- `ChildKnowledgeOverlay` builds one scratch for overlapping calls. Before, after a rejected `applyRevision` dropped the cached scratch, overlapping `applyRevision`, `loadForContext` and `skillIdsForTasks` calls each built their own, and the later one replaced the scratch that held the applied revision. A failed build is not cached.

## [5.3.1] - 2026-12-09

### Fixed

- `ManagerContext.contextWindowManager` now has a summarizer: the default `SummarizationService`, which extracts sentences locally and calls no model. Before, nothing called `setSummarizer`, so `retrieveForContext({ summarizeExcluded: true })` returned no `excludedSummary` and gave no warning.

### Documentation

- Hatchery research track in `docs/roadmap/ROADMAP.md` (2026-12-06): audit of [The bitter lesson for agent memory](https://hatchery.build/blog/the-bitter-lesson-for-agent-memory) against `src/`. Items H1–H3 cover agent-callable FTS5 and read-only SQL over the existing `InteractionLog`, L1 pointers back to log addresses, and an L0 cache of log-backed views sized by access frequency. The append-only log, graph FTS5, index tiers, and write-time consolidators are listed as already covered and are not re-proposed. Planning only; no code changes.
- EmbodiEvo research track in `docs/roadmap/ROADMAP.md` (2026-12-05): audit of arXiv:2612.03276 against `src/`. Items EE1–EE4 cover a state/experience view over the existing procedural graph, state-to-state path composition, a use log that records adoption separately from outcome, and feeding that log plus a consistency review into `ProceduralGraphEvolution`. Features the repo already has (entity path finding, procedural-graph evolution, experience extraction, world snapshots, and the existing feedback writers) are listed as already covered and are not re-proposed. Planning only; no code changes.
- `docs/development/RELEASE_PROCESS.md` is now the one description of the release procedure, and it matches `.github/workflows/publish.yml`. A release pull request sets the version in `package.json`, promotes the CHANGELOG and updates the three pinned CLI version files. After the squash merge, the maintainer pushes the tag `vX.Y.Z`. The workflow runs `scripts/publish-version-guard.mjs` and publishes with provenance. The maintainer then reads the registry back and creates the GitHub release by hand. The old text named `npm version`, a local `npm publish`, the branch `main`, a `v5.0.0` header and a 1.x version matrix. All of them are gone. `.claude/commands/RELEASE.md` now points to that document and stops at the open pull request. `.claude/commands/COMMIT.md` no longer bumps the version on every commit. The hand-written `Version: 4.5.0` and `Last Updated` stamps in the guides `AGENT_INTEGRATION`, `API_REFERENCE`, `CONFIGURATION`, `IMPLEMENTATION_GUIDE`, `MIGRATION_GUIDE`, `PERFORMANCE_TUNING` and `SECURITY_GUIDE` are replaced by a link to this CHANGELOG, and `QUICK_REFERENCE` no longer names a version. The API reference no longer calls the `sideEffects` allowlist unreleased (it is in effect since 4.6.0). A new test, `release-docs.test.ts` in `tests/unit/scripts`, fails when the release steps name `npm version` or `npm publish`, when `RELEASE.md` stops pointing to the procedure, or when a pinned CLI version file does not carry the version of `package.json`.

## [5.3.0] - 2026-12-04

### Fixed

- `validateWithSchema`, `validateSafe` and `validateArrayWithSchema` accept any schema that has a Zod-style `safeParse` method. Before, the `schema` parameter had the class type of the in-repo schema module. The package root exports no schema builder and no name for that type. A consumer could pass only the schemas that MemoryJS exports. Every other schema failed to compile with TS2345: a hand-written parser, and a schema of `zod` 3 or 4. The parameter type is now `SafeParseSchema<T>`, and `formatZodErrors` takes a `SafeParseFailure`. Both types are exported from the package root. The change is additive: every schema that was accepted is still accepted, and the validators run the same code. It also restores the 4.x behaviour that the 5.0.0 breaking change "The exported validators take the schema type of MemoryJS, not a `zod` type" removed. `formatZodErrors` now formats a symbol key in an issue path. Before, it threw a `TypeError`. A new CI step, `node scripts/consumer-smoke.mjs`, runs after the build. It loads the package by its own name through the `exports` map (ESM and CJS), calls the three built validators with a passing and a failing value, and compiles `tests/consumer/validate-consumer.ts` against the built declarations.

### Documentation

- The 5.0.0 section now lists a fourth breaking change and a fourth migration step: the exported validators (`validateWithSchema`, `validateSafe`, `validateArrayWithSchema`) take the schema type of MemoryJS, not a type of the `zod` package. The release notes said nothing about it, and a consumer found the change at compile time.

## [5.2.0] - 2026-12-03

### Security

- The four tool folders under `tools/` resolve `tar` 8.1.1 through an `overrides` entry (`^8.0.2`). `@yao-pkg/pkg` depends on `tar` 7, which has open high advisories, and no release of that package depends on `tar` 8. `npm audit --audit-level=high` passes for each folder again. `tar` is used only when a tool is packaged as an executable; the published library does not contain it.

### CI

- The two documentation gates run with repo-tools 2.10.0 (was 2.8.0). Both gates pass on this tree with the new version: 30 claims, and 2170 of 2170 symbols.
- **Behaviour change:** `.github/workflows/claude.yml` authenticates `claude-code-action` with `claude_code_oauth_token: ${{ secrets.CLAUDE_CODE_OAUTH_TOKEN }}` (the Claude subscription) in place of `anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}`. The workflow no longer bills the Anthropic API. The repository needs the `CLAUDE_CODE_OAUTH_TOKEN` secret (`claude setup-token`, then `gh secret set CLAUDE_CODE_OAUTH_TOKEN`).

### Added

- `AgentMemoryManager.whenIdle()`: it waits until every fire-and-forget write that the manager
  started (`recordAccess`, `registerAgent`, the session-end dream cycle) has settled. Call it after
  `stop()` and before you remove the storage file or its folder.
- Test gate `tests/setup/tempLeakGate.ts` (vitest `globalSetup`): the run fails when a test leaves a
  folder with a test prefix (`memoryjs-`, `agentmem-`, `thread-pool-`) in the OS temp dir.
  `MEMORYJS_TEMP_LEAK_PREFIXES` changes the prefixes. The clean-dist, publish-version-guard and
  threadPool tests now remove their temp folders, and the AgentMemoryManager tests await `whenIdle()`.

- `ProcedureManager.deleteProcedure(id)` and `ProcedureStore.delete(id)`: they delete the
  procedure, its steps and fallbacks, its name companion and all their relations, and return
  false when no procedure has the id. `EntityManager.deleteEntities([id])` leaves the step and
  name entities behind. Exported types change additively: the two exported classes gain these
  methods.
- Exports from `agent/procedural`: `PROCEDURE_NAME_ENTITY_TYPE`, `HAS_NAME_RELATION`,
  `PROCEDURE_OBSERVATION_PREFIXES` and `nameEntityName`. `PROCEDURE_NAME_ENTITY_TYPE` is also
  exported from `agent`, beside `PROCEDURE_ENTITY_TYPE`, so callers can filter out companions.

### Fixed

- `QueryAnalyzer.analyze` no longer returns a month or day name as a person. The query
  "Who are the senior engineers who joined after January 2025?" returned `persons: ["January"]`.
- `SavedSearchManager.executeSavedSearch` applies the stored `entityType`. Before, the search
  accepted and stored `entityType` but ran without it. `BasicSearch.searchNodes` takes a new last
  parameter `entityType`.
- `LearnedSkillLoadability.test.ts` removes the temp folder of its `maxSkills` test. The test made
  a JSONL storage outside `withBothBackends`, so each run left one `memoryjs-jsonl-*` folder in the
  temp folder. The file now calls `cleanupTempDirs()` after each test.
- `ProcedureStore` now stores `Procedure.name`. Before, `load` always returned `name = id`, so a
  name given to `addProcedure` was lost. The name is a companion entity `<id>::name` (type
  `procedure-name`, one observation: the name, parent: the procedure) linked by a `has_name`
  relation. The procedure entity itself does not change, so older readers are not affected.
  - `load` reads the name only through the `has_name` relation. With no relation, the name is the id.
  - A save replaces the companion with the steps, so a procedure never has two companions.
  - The companion is written only when the name is not blank and differs from the id. A later save
    whose name equals the id removes it. An empty or blank name reads back as the id. A name over
    the observation length limit throws before any write.
  - The companion has its own entity type, so it never appears in a list of `procedure` entities.
  - A record written before this change has no companion and reads back `name = id`, as before. No
    migration and no format version change.
- Compatibility with older readers, measured with the published 4.2.0 and 5.1.0 on JSONL and SQLite
  (`node scripts/procedure-name-compat.mjs <package-dir> [--sqlite]`): an older reader returns
  `name = id` with an unchanged description, and an older write (`refineProcedure`) keeps the
  companion and its relation. **Residual:** a delete by an older version (`deleteEntities([id])`)
  removes the relation and leaves the companion as an orphan entity. No reader uses an orphan, and
  the next save of that id replaces it. It stays visible to generic entity search until then.
- `GuardedComponentEdit` uses the reserved procedure observation prefixes from `ProcedureStore`
  (`PROCEDURE_OBSERVATION_PREFIXES`) instead of its own copy of the list.
- `ProcedureManager.addProcedure` (and `ProcedureStore.save`) on an existing procedure id now
  replaces the stored procedure with the new one. Before, the procedure entity kept its old
  description and triggers, and the new steps were grafted onto the old step graph, so the stored
  procedure did not equal the returned one. The call does not throw. The doc comments of both
  methods now state the upsert contract. The replacement is safe:
  - The new procedure entity, steps and relations are validated before any write. A rejected
    procedure (for example a step parameter over the observation length limit) leaves the stored
    procedure unchanged.
  - A write failure after the old steps are deleted writes the old procedure back and rethrows.
  - Saves and updates of one id run one at a time per `EntityManager`, so parallel adds on one id
    store exactly one of the procedures, with no mix of steps.
  - `save` and `update` throw a `ValidationError` when an entity with the id exists and is not a
    procedure. Before, `addProcedure` returned a procedure, `getProcedure` returned undefined and
    the steps attached to the other entity.

  No exported type changes.
- `ActiveRetrievalController.shouldRetrieve` can now grant a retrieval with the default config. The
  old default `costThreshold` (1000) was below the smallest cost the estimate can produce (1505 with
  the default `maxRounds` 3 and `resultsPerRound` 10), so the default always said no. The default
  is now derived from the config: `resultsPerRound` x `maxRounds` x 50 plus 1000 tokens of query
  headroom (2500 with the defaults). An explicit `costThreshold` keeps its meaning. No exported
  type changes.

- The publish gate (`test:ci`) no longer fails on a busy host because of its limits. All changes are in `tests/`, with no `src/` change. (1) `tests/helpers/slowTest.ts` holds one limit, `SLOW_TEST_TIMEOUT_MS` (450 s), for the tests that start git, touch hundreds of files or run a learning loop; the measured basis is in that file. The default limit of 30 s does not change. (2) Three absolute wall-time bounds no longer measure the host: the `LLMRubricJudge` abort test runs on fake timers, the `threadPool` timeout test starts its clock after the worker warm-up, and the `InteractionLog` select-regex bound is 5 s with the cap value asserted without a clock. (3) `SkillHardening` item 4 injects the swap failures by destination, not by rename count; a transient Windows `EPERM` repeat of the first rename was counted as the swap. (4) 16 bare recursive `rmSync` calls in 12 agent test files use `removeTempDir`, which retries.
- Test helper `removeTempDir` (`tests/helpers/tempStorage.ts`) removes with `maxRetries` and `retryDelay`, so a late write on Windows does not fail a cleanup with ENOTEMPTY. No `src/` change.
- `GraphStorage`: the readFile load path dropped a JSONL line that starts with a BOM (U+FEFF) or a no-break space (U+00A0), and the mmap load path loaded it. The line parser now trims each line, so both paths load the same lines. `BackupManager` restore and `RefIndex` load follow the same rule.

### Changed

- `GraphStorage`: a load that finds a malformed JSONL line logs one debug line with the physical line number and the cause of the first such line. Both load paths log it. The debug line appears only with `LOG_LEVEL=debug`; the warning text is unchanged.

### Documentation

- `docs/guides/TASKSCHEDULER_INTEGRATION.md`: the progress and cancellation guide moves here from
  memory-mcp, because this library owns the API. Examples import from `@danielsimonjr/memoryjs`.
  The overview names the two operations with their own options types (`indexAll`, `findAllPaths`).
  The error example no longer prints the cancellation sentence twice. Links are relative to this
  repository. `docs/README.md` lists the guide.

## [5.1.0] - 2026-11-12

### Fixed

- **AMR writer checks the staged bytes** (`src/features/amr/{GitRunner,AmrWriter}.ts`, `@experimental`): after `git add`, `writeAmrFile`, `writeAmrFiles` and `commitAmrEdits` check each staged entry against the bytes that they scanned. A staged entry that is not stage 0 with mode `100644` or `100755` (a symlink or a gitlink, also with `core.symlinks=false`) refuses the commit with `stage-mismatch`. A staged blob that differs is read with `git cat-file`, size first, and scanned again with the same patterns; a secret there refuses the commit with `secret`. A refused new file that became a symlink is removed as a link. `GitRunner` allows exactly `ls-files -s -z -- <paths>`, `cat-file -s <oid>` and `cat-file blob <oid>`, and every call adds `--no-replace-objects`, so a replace ref cannot change the bytes that the rescan reads. The allow-list ignores inherited keys: `constructor`, `__proto__` or `toString` as a subcommand is refused. `writeAmrFiles` and `commitAmrEdits` load the secret patterns once per call; a bad patterns file gives `bad-patterns` with no path and stages nothing. Not covered: a process that writes the index between that check and `git commit`.
- **AMR import creates new entities in batches** (`src/features/amr/AmrSync.ts`, `@experimental`): `importAmr` created each new entity with its own `createEntities` call, so 1001 new files gave 1001 saves of the storage file. It now creates them in batches of up to 1000; a batch that fails is created again one by one, so the error goes to the right file. On one host, an import of 1002 files took 5.6 s before and 0.9 s after. The import test of more than 1000 relations had timed out at 60 s on a Windows CI runner.
- **AMR check loop is no longer quadratic in one folder** (`src/features/amr/AmrWriter.ts`, `@experimental`): one write batch or one `commitAmrEdits` call reads each folder once and reuses the listing. On one host, `commitAmrEdits` with 5000 hand-edited files in one folder took 54.6 s before and 48.5 s after. The check loop took 14.4 s before and 7.2 s after. `git add` took 38 s in both runs and is not changed.

### Documentation

- **Agent Memory Repo plan** (`docs/roadmap/AGENT_MEMORY_REPO_PLAN.md`): gap analysis and a six-phase plan to support the Agent Memory Repo spec (git repo of Markdown memory, `MEMORY.md` index, `[key: value]` metadata, `[[path]]` links). Chosen design: a pure line-model codec, a confined read-only loader and `amr check`, one-way export and import, and a guarded git helper. Three-way sync is deferred.

### Added

- **Agent Memory Repo CLI and tools, phase 6** (`src/cli/commands/amr.ts`, `src/adapters/AmrToolAdapter.ts`, `@experimental`): the `memory amr` group has five commands: `context`, `check`, `export`, `import` and `commit`. Export and import are dry runs until `--apply`. Each command prints one JSON report and sets exit code 1 on an issue, a refusal or a failure. `commitAmrEdits` commits hand-edited `.md` files in one commit; it refuses the whole commit, and stages nothing, on a deletion, a rename, a merge conflict, a file with a staged change and a later edit, a file that is not Markdown, a bad path or a secret. `createAmrTools(ctx, { root, allowWrite, namespace, maxBytes })` gives five agent tools with a fixed root: no tool argument carries a path, writes need `allowWrite`, budgets above the reader defaults are refused, and results are bounded like the Recursa tools. `AMR_COMMIT_MESSAGE_MAX_CHARS` (500) applies to both. The tool scaffolding of the two adapters (`defineTool`, `makeToolSet`) now lives once in `recursaToolSupport.ts`.
- **Agent Memory Repo sync, phase 4** (`src/features/amr/{AmrFrontMatter,AmrSync}.ts`, `@experimental`): `exportAmr` writes graph entities to one AMR file each and `importAmr` reads AMR files into the graph. `exportAmr` and `importAmr` are dry runs by default, and a dry run reports exactly what the real run does. Export merges into an existing file: export rewrites a changed bullet in place, appends a new bullet, removes nothing, and reports stale bullets. Export skips by type, latest version, archive, privacy, invalid observations and secrets, and writes the `## Index` of `MEMORY.md` and the `_hubs/<type>` pages. Import is add-only by default. Reconcile removes only the observations and the imported relations that the export rule would write. All files commit as one commit through the new `writeAmrFiles`, which checks every path before the first write and restores every file after a failure. `GitRunner` splits long path lists (`maxArgChars`). The codec gains `setEntries`, and the reader gains `walkAmrMarkdown`.
- **Agent Memory Repo writer, phase 3** (`src/features/amr/{GitRunner,SecretScanner,AmrWriter}.ts`, `@experimental`): `GitRunner` runs an exact allow-list of git commands and options with no shell, strips every `GIT_*` variable from the child, kills the whole process tree at a timeout, and commits only a subset of the intended files. `scanForSecrets` blocks key-shaped text (built-in patterns, or `MEMORY_AMR_SECRET_PATTERNS_FILE`) and reports only line and pattern id. `writeAmrFile` writes one `.md` file under the memory root and commits it: it scans the text, the path and the message, needs a clean tree, confines the target before and after the rename, serializes writes per root, and restores the file and the index when the commit fails. `checkAmr` reports `secret` and `bad-patterns` issues. `renameOver` takes `{ prune: false }`.
- **Agent Memory Repo reader, phase 2** (`src/features/amr/AmrReader.ts`, `@experimental`, read-only): `checkAmrLink`, `readAmrFile`, `loadAmrContext`, `findCaseDuplicates` and `checkAmr`. Every read stays under the memory root: a real path under `.git` or an `ignore` name is refused, also through a junction, symlink or 8.3 alias. Reads go through a handle with an identity check. `loadAmrContext` follows `[[links]]` breadth first under file, byte and depth budgets, stops all I/O at a budget, cuts an oversized `MEMORY.md` with `[truncated]`, and wraps the text in a nonce-marked data block. `checkAmr` reports missing, unsafe, dangling and unreadable targets, bad dates, case duplicates and bad metadata. Shared path helpers move to `src/utils/confinedPath.ts`.
- **Agent Memory Repo codec, phase 1** (`src/features/amr/AmrCodec.ts`, `@experimental`): pure parse and render of AMR Markdown. A line model keeps every physical line and its own EOL, so an unedited file renders byte for byte (BOM, CRLF, mixed EOL). It reads bullets, continuations, nested bullets, task prefixes, fences and front matter. Trailing `[key: value; key: value]` groups are read into `Record<string, string[]>`, and repeats keep their order. A narrow escape keeps `decode(encode(x)) == x`. `extractLinks` reads `[[path]]` links. `setEntry` edits one bullet and changes only its line. Parsing is linear in line length.
- **`observationMeta[].meta`** (`src/types/types.ts`, both zod objects in `src/utils/schemas.ts`): an optional open provenance map, for example AMR `source`. JSONL and SQLite keep it through `createEntities`, `updateEntity` and a reload.

- **npm publish workflow** (`.github/workflows/publish.yml`): on `v*` tag push or `workflow_dispatch` with a required `tag` input (for releases whose tag predates the workflow, e.g. v5.0.0). Checks out the tagged commit, runs `scripts/publish-version-guard.mjs` so the tag minus `v` equals `package.json` version, then `npm publish --provenance --access public` after `prepublishOnly` (clean, build, `test:ci`). Uses repository secret `NPM` and fails clearly when it is missing. Bun 1.4.2 install with frozen `bun.lock`; Node 22.16 for publish (engines floor).

## [5.0.0] - 2026-11-11

Major release: zero runtime `dependencies`, Node `>=22.16.0`, and SQLite on `node:sqlite` (dependency-reduction sprints 1–9 and repo-tools clones dedup #324).

### Breaking changes

- **Node 22.16.0 or later is required** (`engines.node` is now `>=22.16.0`, previously `>=22.12.0`). The SQLite backend uses Node's built-in `node:sqlite`; FTS5 — which `SQLiteStorage` needs — only arrived there in Node 22.16.0. Node 22.13–22.15 load the module and then fail with `no such module: fts5`.
- **`better-sqlite3` is removed.** There is no native addon to compile or rebuild; `MEMORY_SQLITE_DRIVER` still selects the built-in driver. On-disk SQLite files written by 4.x remain compatible (parity and bidirectional fixtures in the test suite).
- **Zero runtime `dependencies`.** Former runtime packages (`better-sqlite3`, `chrono-node`, `commander`, `zod`, `@danielsimonjr/workerpool`, `async-mutex`, `cli-table3`, `chalk`, and related) are replaced by in-repo implementations with fixture-pinned behaviour. Optional integrations remain **peer** dependencies only (`@huggingface/transformers`, `pg`, `yaml`).
- **The exported validators take the schema type of MemoryJS, not a `zod` type.** `validateWithSchema`, `validateSafe` and `validateArrayWithSchema` declare their `schema` parameter as `ZodSchema` from `src/utils/schema.ts`, which is the in-repo `BaseSchema`. In 4.x that name was the type of the `zod` package. TypeScript code that passes a schema built with the `zod` package to one of these functions can fail to compile. This note was added after the release.

### Migration

1. Upgrade the runtime to **Node >= 22.16.0** (22.12–22.15 stay on the 4.x line).
2. Run a normal `npm install` — no C++ toolchain or `better-sqlite3` rebuild step.
3. If you pinned `better-sqlite3` alongside MemoryJS, drop it; MemoryJS does not use it from 5.0.0 onward.
4. If your code passes a `zod` schema to `validateWithSchema`, `validateSafe` or `validateArrayWithSchema`, call `safeParse` on your schema directly. The package root does not export the schema builder of MemoryJS, so these functions accept only the schemas that MemoryJS exports.
4. Public APIs, CLI flags, and on-disk formats targeted by the parity suites are unchanged unless noted below under **Changed** / **Fixed**.

### Changed

- **Agent Memory Repo declutter, phase 5** (`src/features/amr/`, `src/utils/confinedPath.ts`): one `.md` suffix rule (`MARKDOWN_SUFFIX`), one case-fold and path compare (`foldPathCase`, `samePath` in `confinedPath.ts`, three copies removed), one metadata key rule (`isValidKey`, shared by the codec and the front matter parser) and one reserved-name rule (`isReservedName`, owned by the reader). `repo-tools clones --min-nodes=12` over the AMR code: 2 exact groups and 2 near pairs before, 0 after.
- Internal helpers now back the 21 `repo-tools clones` near-pair refactors from `docs/superpowers/plans/2026-11-10-clones-dedup-plan.md` (shared cores for `raceAbort`, chrono `imply`/`assign` similar-field writers, knowledge load packing, salience scoring, schedulers, graph traversal setup, I/O export loops, Bloom hash bits, relative date-merge refiners, and related paths). Behaviour is unchanged except where noted under Fixed; no new public exports.

### Fixed

- The AMR path rule (`checkAmrLink`, used by the reader, the writer and `commitAmrEdits`) refuses `"`, `<`, `>`, `|`, `?` and `*` with the new reason `windows-char`. Windows cannot create such a file, so a note named `q"uote.md` committed on Linux broke a checkout on Windows. `:` and `\` were already refused.
- `boundResult` (Recursa tools) kept results within `maxBytes` only in its estimate: array commas, object keys and JSON escapes were not counted, and the preview fallback was escaped twice. A result could reach 79,754 bytes against a 65,536 budget. It now counts every byte and checks the final size.
- `checkAmr` now reads `.MD` and `.Md` files. It used a case-sensitive `.md` test, so a secret or a dangling link in `NOTES.MD` went unreported, while the sync read and wrote that file.
- `exportAmr`, `importAmr` and `amrPathForEntity` convert the namespace to NFC. An NFD namespace (as `importAmr` produced it) made a re-export add the namespace twice and write a second file.
- `GraphTraversal.bfs` claims each neighbor on enqueue again when parallel edges (multiple relation types or `direction: 'both'`) return the same target twice from `getNeighborsWithRelations`, so `result.nodes` lists each entity once (regression from shared `unvisitedNeighbors`; pinned in `tests/unit/core/GraphTraversal.bfsDuplicates.test.ts`).
- `src/core/nodeSqliteAdapter.ts` now matches seven better-sqlite3 13.0.3 behaviours the main parity corpus does not cover: savepoint depth after a failed `COMMIT`, idempotent `close()`, the missing-directory `TypeError`, closed-handle errors through `transaction`, reader/writer statement enforcement, zeroed `run()` counters on readers, and int64 bind overflow. Pinned in `tests/unit/core/node-sqlite-adapter-edge-parity.test.ts`.
- The worker-thread tests load TypeScript through `tests/unit/utils/helpers/tsWorkerLoader.mjs` instead of `--import tsx`. tsx 4.23.1 registers its ESM hooks only on the main thread below Node 22.22.3, so the parity suite failed with `Unknown file extension ".ts"` on the Node 22.16 CI leg. The loader uses Node's own `--experimental-strip-types` plus a `.js` → `.ts` resolve hook, and the same tests pass on 22.16, 22.23 and 24.

### Fixed

- The recursive-learner integration tests no longer come close to the 30 s vitest timeout on
  `windows-latest`. They were not slow because of the work they do but because of how often that
  work was made durable: one Recursa loop over a 32-document corpus performed 276 `fsync` calls,
  and an `fsync` costs about 20x on Windows what it costs on Linux, so the run took 15.3 s on
  Windows against 1.6 s on Linux. `LearningTrace` now coalesces the writes of one trace for the
  duration of one learner step (`LearningTrace.batch(traceId, fn)`) and commits them as a single
  `updateEntity` with the same OCC version, so a step's checkpoint is still durable before the step
  returns and resume at step boundaries still works. Writes are scoped per trace id, because
  sibling learners share one `LearningTrace` and write their own traces concurrently. A batch still
  commits the writes issued before a throw, matching the unbatched behaviour failure-record dedup
  relies on. Tradeoff: a crash inside a step before the flush loses intra-step checkpoints that
  were individually durable before; only the last completed step boundary is guaranteed.
  `FailureManager.recordMany` and `Diagnoser.recordPending` keep batched fsyncs on the happy path
  while flushing lessons decided before a mid-round abort and falling back to per-record
  persistence when one batched append is refused. The per-record fallback skips ids already
  present after a batch that wrote then failed, so those records are not appended twice.
  `EntityManager.batchUpdate` accepts optional `expectedVersion` per item and checks every one
  under `graphMutex` before the single storage write.
- `CorpusMapper` sets a navigation node's `parentId` when it creates the node instead of calling
  `HierarchyManager.setEntityParent` afterwards. Each of those calls validated the link against
  `loadGraph()`'s borrowed view and then wrote on its own, so mapping a 32-document corpus cost 36
  validation passes and 36 durable appends on top of the creates. Creates are now ordered
  parent-first because SQLite enforces `parentId` as a foreign key; conflict observations on stored
  nodes use `batchUpdate` with per-entity `expectedVersion` OCC in that one commit.
- A JSONL append no longer pays two `stat` calls and a `chmod`. `appendLines` read the file's mode
  with its own `stat` and then called `restrictSensitiveFilePermissions`, which stat'ed again, and
  the `0600` restriction was re-issued on every write because Windows `chmod` cannot express
  `0600` (it only toggles the read-only bit), so the condition it checked could never be met.
  `restrictModeFromStat` takes the mode from the `stat` the append already needed and is a no-op
  on Windows, where access is governed by the parent directory's ACLs.

### Changed

- The SQLite backend runs on Node's built-in `node:sqlite` through `src/core/nodeSqliteAdapter.ts`, a narrow better-sqlite3-shaped facade, instead of the native `better-sqlite3` 13.0.3 addon. The facade covers the whole surface `src/` uses — `exec`, `prepare` (`run` / `get` / `all`), `pragma` (reader and setter forms, plus `{ simple: true }`), `transaction` (with `SAVEPOINT` nesting and `deferred` / `immediate` / `exclusive`) and `close` — and normalises the differences that reach a caller: rows come back as plain objects in column order, `changes` and `lastInsertRowid` are numbers, integers above 2^53 read as the same (lossy) numbers better-sqlite3 returned rather than throwing, BLOBs come back as `Buffer`, `undefined` binds as `NULL`, unbindable values raise better-sqlite3's exact `TypeError` text, a wrong parameter count raises its `RangeError` texts, errors carry better-sqlite3's `SqliteError` name and `SQLITE_*` code (including `SQLITE_CORRUPT_VTAB`, which the stale-posting fallback matches), a closed handle raises its `TypeError`, and `{ readonly: true }` still opens a read-only connection. Behaviour was frozen from the real package in `tests/unit/core/fixtures/sqliteDriverParity.json` (recorded once by `tests/unit/core/helpers/captureSqliteDriverParity.ts`) and is replayed by `tests/unit/core/sqlite-driver-parity.test.ts` over 94 captured operations: CRUD, pragmas, FTS5 result order and `bm25()` scores, transaction commit/rollback/savepoint nesting, WAL visibility from a read-only connection, a 256 KiB BLOB, integers at and above 2^53, `NULL`/`undefined`/unbindable binds, Unicode, every error shape and the on-disk schema. On-disk compatibility is bidirectional and pinned by a committed fixture: `tests/unit/core/fixtures/sqlite-better-sqlite3-written.db` (the full `SQLiteStorage` schema, rows, triggers and an embedding BLOB, written by better-sqlite3) opens, reads, searches, writes and reopens under `node:sqlite`, checked both through the adapter and through `SQLiteStorage` in `tests/unit/core/sqlite-on-disk-compat.test.ts`; the reverse direction is frozen in `tests/unit/core/fixtures/sqliteOnDiskCompat.json`, the real package's read of an adapter-written file, including an FTS5 `integrity-check`. `tests/unit/core/node-sqlite-probe.test.ts` is the acceptance gate for the runtime floor: it fails (never skips) on Node when the module or FTS5, WAL, a prepared statement, a reader pragma or a rollback is missing, and skips only when Vitest is hosted by Bun. One documented deviation: `node:sqlite` truncates a TEXT read at a NUL byte where better-sqlite3 returns the whole value; the stored bytes are identical and MemoryJS never writes a raw NUL (observations and metadata go through `JSON.stringify`), and the parity test pins the deviation rather than hiding it. `better-sqlite3` and `@types/better-sqlite3` are no longer dependencies, both `tsup.config.ts` `external` entries are gone, `scripts/rebuild-native.mjs` guards an empty native list, `scripts/node-runtime-smoke.mjs` drives the shipped SQLite backend end to end, and `memory doctor` checks that `node:sqlite` loads with FTS5 instead of the removed addon's ABI. No `THIRD_PARTY_NOTICES` entry: the facade is new code, not adapted better-sqlite3 source.
- Parallel task execution runs on `src/utils/threadPool.ts`, a clean-room pool over `node:worker_threads` (and `node:child_process` for `workerType: 'process'`) that replaces the part of `@danielsimonjr/workerpool` 10.2.0 MemoryJS used. The module exports `pool`, `worker`, `cpus`, `Pool`, `PoolPromise`, `CancellationError`, `TimeoutError` and `TerminateError`, and honours `maxWorkers`, `minWorkers`, `maxQueueSize` (falsy means unbounded, matching `|| Infinity`), `workerType` (`'auto'` | `'thread'` | `'process'`; `'web'` throws when the first worker is created), `workerThreadOpts`, `forkOpts`, `forkArgs` and `workerTerminateTimeout`, so `WorkerPoolManager`, `WorkerTaskManager`, `FuzzySearch` and `levenshteinWorker` keep their imports, names, options and behaviour. `Pool.exec` returns the same promise shape (`timeout`, `cancel`, `pending`, `resolved`, `rejected`), a rejected task carries the worker's message and stack, a timeout or cancel tears down the running worker and the next `exec` submitted during teardown may reject once with `Worker terminated`, `terminate(true)` rejects in-flight tasks with `Worker terminated` and `terminate()` lets them finish first, and a worker that dies rejects its task with `Workerpool Worker terminated Unexpectedly` including workerpool-style spawn metadata. Behaviour is pinned by a fixture recorded from the package (`tests/unit/utils/fixtures/threadPoolParity.json`, re-recorded via `tests/unit/utils/helpers/captureThreadPoolParity.ts` and `WORKERPOOL_PATH`) and replayed by `tests/unit/utils/threadPool.parity.test.ts`; `tests/unit/utils/threadPool.challenger.test.ts` pins edge semantics, `tests/unit/utils/threadPool.test.ts` covers queueing, the poison reject, crashes, idle cleanup and process exit, and `tests/unit/workers/WorkerPool.test.ts` is the inventory guard that keeps the package out of the repository. `@danielsimonjr/workerpool` is no longer a dependency. No `THIRD_PARTY_NOTICES` entry: the implementation is clean-room, not derived from workerpool's Apache-2.0 source.
- Runtime input validation uses `src/utils/schema.ts`, an in-repo rebuild of the part of `zod` 4.6.7 MemoryJS used: `string` (with `min`, `max`, `length`, `regex`, `datetime`, `trim`, `toLowerCase`), `number` (with `int`, `min`, `max`, `positive`, and a no-op `finite`, since non-finite numbers already fail the type check), `boolean`, `null`, `unknown`, `literal`, `enum`, `array`, `tuple`, `object` (with `strict` / `strip` / `passthrough`), two-argument `record`, `union`, `discriminatedUnion`, `iso.datetime`, and the `optional` / `nullable` / `default` / `refine` wrappers, plus `safeParse`, `parse`, `toJSONSchema`, and the `infer` / `output` / `input` / `ZodType` / `ZodSchema` / `ZodError` types under the same `z` name, so the Entity / relation / search schemas, the Recursa tool argument schemas and their inferred types keep their current shapes. Behaviour is pinned by a fixture recorded from zod 4.6.7 (`tests/unit/utils/fixtures/schemaParity.json`, produced once by `tests/unit/utils/helpers/captureSchemaParity.ts`) and replayed by `tests/unit/utils/schema.parity.test.ts`: 188 `safeParse` inputs covering valid, invalid and edge values, 5 full `ZodError` shapes, the `formatZodErrors` / `issuesOf` messages the library and MCP surface show, and 18 `toJSONSchema` outputs, plus a synthetic fixture (`tests/unit/utils/fixtures/schemaSynthetic.json`, 22 schemas × 87 inputs, captured by `tests/unit/utils/helpers/captureSchemaSynthetic.ts`) that pins nested strict objects, defaults inside emitted JSON Schema, nullable records, length-exact strings and mixed-type union branches. Issue codes, paths, messages, issue order and the `.strict()` / reserved-key `.refine()` failures are unchanged, so `invalid_args` messages and stored-data validation behave identically. Build review (2026-11-10) also pins and fixes eight latent subset divergences in `tests/unit/utils/schema.challenger.test.ts` (`.refine` `path`, `toJSONSchema` `io: 'output'`, literal and numeric `record` key semantics, `discriminatedUnion` construction/duplicate errors, exotic `parsedType`). A later build-check pass aligned `z.record` with unions of mixed string/number literals (required keys / unrecognized extras) and with Zod's numeric `propertyNames` rewrite (`type: "string"` plus `/^-?\\d+(?:\\.\\d+)?$/` or the integer form, enumerable keys listed in `required`). Final review also matches Zod on enumerated non-string record keys (`z.null()`, boolean literals) and on `toJSONSchema` calling a function `.default()` before it serializes the value. `zod` is no longer a dependency, and nothing in `src/` or `dist/` imports it. `THIRD_PARTY_NOTICES` gains the zod copyright and MIT license.
- The CLI parses its arguments through `src/cli/parseArgs.ts`, an in-repo rebuild of the part of `commander` 15.0.0 MemoryJS used. The command tree, options (`-x`, `--long`, `=value`, combined short flags, variadic `<v...>`, `--no-` negation, `choices`, defaults, argument parsers), positional arguments, actions, `alias('i')`, `version`, `parse` / `parseAsync` / `parseOptions`, `opts`, `exitOverride`, `configureOutput`, `help`, `requiredOption`, `addOption`, and `InvalidArgumentError` keep commander's behavior. Root and per-subcommand help text, the version line, every option/argument error string, the did-you-mean suggestions, the help/exit codes, and pipe-mode `parseAsync(args, { from: 'user' })` are unchanged: `tests/unit/cli/parseArgsPinned.test.ts` and `tests/unit/cli/parseArgsSurfacePinned.test.ts` replay a fixture recorded from commander 15.0.0 (`tests/unit/cli/fixtures/parseArgsPinned.json`, captured by `tests/unit/cli/helpers/captureCliParity.ts`) through the in-repo parser. `commander` is no longer a dependency; it remains in the lockfile only as a transitive of the `sucrase` dev toolchain. `THIRD_PARTY_NOTICES` gains the commander copyright and MIT license.
- English natural-language dates are parsed in-repo. `src/search/enDate/` is a focused rebuild of the part of `chrono-node` 2.9.1 MemoryJS used: parsers propose components, refiners fill implied fields and merge ranges, covering casual words (`today`, `tomorrow`, `yesterday`, `tonight`, `noon`, `midnight`, `morning`, `evening`, `now`, `last night`), relative offsets (`N units ago`, `in N units`, `N units from now`, `next`/`last`/`this` + weekday/week/month/quarter/year), absolute dates and times (ISO dates and instants with `Z` or numeric offsets, `YYYY-MM-DD`/slash/dot forms, month-name dates, clock times with `am`/`pm`, timezone abbreviations), and ranges (`A to B`, `A - B`, `between A and B`, `10am-2pm`). `TemporalQueryParser` keeps its custom relative ranges (`last hour`, `this week`, `3 days ago`, `since X`, ...) and sends everything else to the new parser; `since` now uses `parseEnDateStart`. `chrono-node` is no longer a dependency.

  Behaviour matches chrono-node 2.9.1 for every phrase in the frozen parity corpus, verified by `tests/unit/search/enDate.parity.test.ts` (recorded against the real package before removal) and `tests/unit/search/enDate.inventory.test.ts` (pinned to `TemporalQueryParser`'s custom ranges). Two deviations follow from UTC calendar math (`Date.UTC`/`getUTC*`, no `Intl` zone names): instants no longer depend on host `TZ`, and zone abbreviations use UTC-evaluated DST windows. Build review (2026-11-10) recorded two further intentional chrono divergences in `tests/unit/search/enDate.challenger.test.ts`: PM day-part words with bare `00`/`0:xx` resolve to midnight, not chrono's noon; hyphenated `sat-may` keeps the weekday only, not chrono's spurious Saturday-to-1-May range (at the review fixture `2026-09-05T20:52:32.304Z` that range is `2026-09-05T12:00:00.000Z` → `2027-05-01T12:00:00.000Z`; `sat-june` and other unambiguous month compounds still match). Vitest pins `TZ=UTC`.
- Write serialization inside `GraphStorage`, `SQLiteStorage`, `RefIndex`, `JsonlColumnStore`, the tiered index files and the interaction log now uses `src/utils/RunExclusiveMutex.ts`, an in-repo FIFO promise queue, instead of `async-mutex`. It implements only `runExclusive`: the callback's return value passes through, a throw or rejection releases the next waiter, there is no timeout and no queue cap, and a nested call on the same instance waits (no reentrancy), all matching the previous mutex. Waiter settle timing matches too, so the storage trace tests keep their pinned microtask turns. `AsyncMutex` is unchanged and still backs `graphMutex`. `async-mutex` is no longer a dependency; `tslib` stays in the lockfile through the `@emnapi/*` and `@tybys/wasm-util` edges.
- The CLI renders its bordered tables through `src/cli/plainTable.ts`, an in-repo replacement for `cli-table3` that covers only the subset the formatters use (`head`, `colWidths`, `wordWrap`, `push`, `toString`). `colWidths` keep cli-table3's meaning (one space of padding on each side, content width `max(1, colWidth - 2)`); width follows `string-width` 4 (emoji-regex 8 presentations are width 2, `is-fullwidth-code-point` 3 code points are width 2, U+0300–U+036F marks are width 0, other code points are width 1; ANSI SGR is ignored). When `wordWrap` is off, over-wide cells truncate with `…`; embedded newlines expand to multiple grid rows; `null` and `undefined` cells render empty. A token wider than the content width hard-breaks when `wordWrap` is set. JSON and CSV formatter output is byte-identical. The table border glyphs are ASCII (`+`, `-`, `|`) rather than cli-table3's box-drawing characters, which Daniel approved for this patch. `cli-table3` and its `string-width` chain are no longer dependencies.

- The CLI renders colors through `src/cli/ansi.ts`, a six-style in-repo painter (`cyan`, `bold`, `green`, `red`, `yellow`, `gray`), instead of `chalk`. Color is on when `FORCE_COLOR` is empty, `true`, or a pure digit string whose parsed level is at least 1 (values above 3 enable the same as level 3). Color is off when `NO_COLOR` is non-empty (that wins over `FORCE_COLOR`) or `FORCE_COLOR` is `0` or `false`. Non-numeric `FORCE_COLOR` (whitespace, commas, fractions) and a missing `FORCE_COLOR` follow stdout TTY detection. An empty `NO_COLOR` does not disable color. Emitted codes match chalk 6.0.0 at level 1, and `chalk` is no longer a dependency.
- `bun run clean` deletes `dist/` through `scripts/clean-dist.mjs` (`node:fs` `rm` with `recursive` and `force`) instead of the `rimraf` dev dependency. The `clean` command removes `dist/` and exits 0 when it is already absent. `rimraf` and its `glob` / `minimatch` chain are no longer installed for development. The published tarball still omits `scripts/clean-dist.mjs` (not in `files`), but the shipped `package.json` `clean` script now points at that path—the same class of mismatch as before, when `clean` invoked `rimraf` without listing it as a runtime dependency.
- The generated reports in `docs/architecture/` hold no package version and no date. `tools/create-dependency-graph` and `gen-duplicate-baseline.mjs` no longer write them, so a regeneration changes a report only when the code changes. `TEST_COVERAGE.md` and `test-coverage.json` were regenerated: their last run was several releases old.
- `README.md` is stateless: the version line and the code-samples note at the top are gone. npm shows the version.
- The hand-written `docs/architecture` files describe the current design only. Version, date, and phase tags are gone.

## [4.6.0] - 2026-11-06

### Added

- Recursa Phase 1A (`docs/development/RECURSA_SPEC_2026-11-06.md`, #274): record types in `src/types/skills.ts` and `src/types/learning.ts` for the eight Recursa memory types (`skill`, `instruction_set`, `knowledge_revision`, `knowledge_snapshot`, `navigation_node`, `coverage`, `task`, `learning_trace`), with their persistence allowlists.
- Recursa Phase 1B/1C (`docs/development/RECURSA_SPEC_2026-11-06.md`): `SkillManager`, the SKILL.md format and publisher (`SkillFormat`, `SkillPublisher`, `skillTreeFs`), `InstructionSetManager` and `KnowledgeRepository` with digest and revision helpers, plus the storage and schema support they need. Skill lineage gains `producedBy`, and a skill record gains `publishedHash`.
- Recursa Phase 1D: `src/agent/skills` and `src/agent/knowledge` are exported from the `src/agent` barrel, and `ManagerContext` gains lazy `skillManager`, `instructionSets`, `knowledgeRepository` and `skillPublisher` getters. `skillManager` reuses an already-initialised `semanticSearch` and never constructs it; `SkillManager.match` falls back to lexical scoring when the embedding provider rejects or throws. `bun run typecheck` now also type-checks the export-barrel probes via `tsconfig.probes.json`.
- Recursa Phase 2 (harness support, RS-7..RS-9, `@experimental`): `src/agent/harness/` adds `InteractionLog` (append-only JSONL sidecar of model turns, tool calls and outputs addressed `e<n>`, blob spill over `MEMORY_INTERACTION_LOG_INLINE_BYTES`, excerpt-only `select` with a bounded regex, Jaccard `search`), `EvictionIndex` (wired through `ContextWindowManager.setEvictionIndex`, which appends `[evicted]` lines to `retrieveForContext` and `wakeUp`; new `maxEvictionLines` config and `AgentEntity.interactionAddr` field) and `ConcurrencyLimiter` (`runAll`, `runAllWithStats`, `InProcessSubagentRunner`). `ToolCallObserver.setInteractionLog` records tool calls and results.
- Recursa Phase 3 (evaluation + context integration, RS-25..RS-27, `@experimental`): `src/agent/evaluation/` adds `DeterministicJudge`, `LLMRubricJudge` (per-criterion fallback, abort-safe), `Evaluator` with `stratifiedSplit`, and `RubricAudit`/`auditRubrics`. `ContextWindowManager.wakeUp` accepts `knowledge` + `taskHint` (instructions extend L0, skills extend L1); `AgentMemoryManager` gains `setKnowledgeRepository` and a `wakeUp` wrapper; `KnowledgeRepository.loadForContext` gains an additive `sections` option.
- Recursa Phase 4 (leaf learner, RS-14..RS-18, RS-22, RS-23, `@experimental`): `src/agent/learning/` adds `Diagnoser`, `KnowledgeEditor`, `RevisionValidator` (`planValidation`, `decideValidation`), the resumable `LeafLearner` (`start` / `next` / `submit` / `learn`, state in chunked `[leaf-state i/n]` observations with `stateRev` compare-and-swap; apply conflicts start a fresh round, publish failures are recorded, apply is idempotent), `LearningTrace` and `LearningAccountant` (report persisted and returned as `LearnResult.report`). `ManagerContext.learningLoop(deps)` builds a leaf-only loop. `KnowledgeRepository` gains `cloneForValidation` (a `ScratchKnowledge` copy using the lexical matcher shared with `SkillManager.match`), `snapshotForRevision` and `liveDigest`; `applyRevision` labels its snapshot `revision:<id>`.
- Recursa Phase 5 (recursive learner + bootstrapping, RS-10..RS-13, RS-19..RS-21, `@experimental`): `src/agent/learning/` adds `SplitStrategies`, `RevisionMerger` (with `RevisionReconcile` / `RevisionGeneralize`), the resumable `RecursiveLearner` (`plan` / `submitChild` / `merge` / `reflect` over per-child `ChildKnowledgeOverlay`s; results evaluated on live K after an applied merge; even token/time budget split; apply conflicts rebase the next round), `LearningReflector` and `createInProcessLearnHandler`; `src/agent/bootstrap/` adds `CorpusMapper`, `BoundaryRecorder`, `ExplorationNotes`, `PracticeTaskGenerator` and `Bootstrapper`. `ctx.learningLoop` now routes to the recursive learner (`MEMORY_LEARNING_LEAF_THRESHOLD`, default 20) and `ctx.bootstrapper(deps)` is new. Learned skills carry `task:<id>` in `scope.tasks` and a `task` source (`SkillSource.kind` gains `'task'`); `KnowledgeRepository.loadForContext` / `ScratchKnowledge.loadForContext` gain `includeSkillIds` and `maxSkills` (default 20, was a fixed 5) plus `skillIdsForTasks`; fenced untrusted text escapes line-start `#`.
- Recursa Phase 6 (harness / MCP tool surface, spec §3.8, `@experimental`): `src/adapters/RecursaToolAdapter.ts` adds `createRecursaTools(ctx, deps)`, a stateless JSON-in/JSON-out tool set (`list()` / `call()`, never throws) implementing the 14 section 3.8 tools (`recursa.knowledge.load`, `recursa.skills.publish|import`, `recursa.learn.start|next|submit|plan|submitChild|merge|reflect|status`, `recursa.log.append|select`, `recursa.eval.run`) with strict zod-validated arguments (reserved `__proto__`/`constructor`/`prototype` keys refused), stable error codes (`invalid_args`, `not_found`, `invalid_state`, `not_configured`, `solver_required`, `aborted`, `unknown_tool`, `internal_error`) and byte-bounded results; the skills tools are confined to `deps.publishDir` (optional relative `dir`); `eval.run` reports `missing` answers. `SkillPublisher` gains a confinement `root` option (default `process.cwd()`, `ManagerContextOptions.skillPublishRoot` for `ctx.skillPublisher`) that refuses traversal, symlink escapes and `/proc` / `/sys` / `/dev`. `LearningLoop.next` takes an optional `{ signal }`; judge results with an unknown `criterionId` are refused; recursive metrics and validation prior feedback carry the judged criteria. The MCP server itself stays downstream.
- `ManagerContext` getters `freshnessManager` (lazy `FreshnessManager`), `temporalSearch` (lazy `TemporalSearch`) and `auditLog` (`governanceManager.auditLog`), plus the `streamingExporter(path)` factory (a new `StreamingExporter` bound to one output file per call, not cached).
- `AgentMemoryManager.collaborativeSynthesis`: a lazy `CollaborativeSynthesis` over the manager's storage, a `GraphTraversal` of it, the salience engine and `config.collaborativeSynthesis`. `GraphTraversal` now accepts any `IGraphStorage`.
- Root exports: `migrateLegacyProcedures`, `VersionConflictError` and `AttributionRequiredError` (match with `instanceof`), and the types `ProspectiveEntity`, `ProcedureStep` / `Procedure` / `ProcedureMatch` / `ProcedureFeedback` and `IngestProduced` used by documented signatures.
- Env wiring (each read when the owning getter first builds its component; code config wins; an invalid value logs one warning per process): `MEMORY_ENTROPY_FILTER_ENABLED` (default `false`) with `MEMORY_ENTROPY_THRESHOLD` (bits, `>= 0`, default `1.5`) → `WorkingMemoryConfig.entropyFilter`; `MEMORY_DEFAULT_VISIBILITY` (default `private`) → `MultiAgentConfig.defaultVisibility`; `MEMORY_COGNITIVE_LOAD_MAX` (0-1, default `0.7`) → `CognitiveLoadAnalyzer` `loadThreshold`; `MEMORY_CONSOLIDATION_SCHEDULER_ENABLED` (default `false`) as an alias of `MEMORY_AUTO_CONSOLIDATION` (either `true` enables; a `false` never overrides); `MEMORY_LEARNING_CONCURRENCY` (strict integer `>= 1`, default `4`) → child leaf-run concurrency of `createInProcessLearnHandler`. The readers live in `src/agent/AgentEnvDefaults.ts`.
- `examples/` (15 runnable TypeScript examples plus `16-cli.sh`), type-checked by `tsconfig.examples.json` and run on both backends by `tests/examples/examples.test.ts`. Not published: `examples/` is not in `files`, and the root `tsconfig.json` (and so `bun run build`) does not include it.
- `docs/README.md`: an index of every document under `docs/`.

### Changed

- Docs refresh: `README.md`, `docs/guides/{QUICK_REFERENCE,RECIPES,USE_CASES}.md` and the other guides plus `docs/architecture/API.md` were verified against 4.5.0. Every TypeScript fence type-checks against `src/` under the one preamble each guide now states (`ctx`, `graph`, `entities`, `storage` placeholders); stale signatures were corrected (`addWorkingMemory(options)`, `AgentMemoryManager.retrieveForContext(RetrieveContextOptions)`, `IMemoryBackend`, `TFIDFIndexManager(storageDir)`, `StreamingExporter(filePath)`, `loop.start({ taskIds, tasks, budget })`). `docs/PROCEDURAL_GRAPH_FEATURE_PLAN.md` moved to `docs/planning/`.
- `ProspectiveMemoryManager.scheduleConditional` warning now says no `predicateEvaluator` is configured and points to `ManagerContextOptions.prospectivePredicateEvaluator`.
- `ctx.consolidationScheduler` caches its on/off decision at first access (it used to re-read the env on every access while off); restart the process to change it.
- Repo-health batch: `package.json` now sets `sideEffects` to an allowlist of the `sqlite-register` modules and the hashed `dist/chunk-*.js` chunks (the ESM build inlines the registration into one; the bundler warning `ignored-bare-import` is gone) and ships only `scripts/rebuild-native.mjs` (the install-time script) from `scripts/`. The `ManagerContext` comment on the SQLite registration import now describes this behaviour.
- `tools/plan-doc-audit` dry-run exits 0 and reports only; `--strict` exits 1 when flip-eligible items remain. The two flip-eligible plan items were ticked.
- `@internal` tags retagged to `@experimental` on the agent types the agent barrel exports (`DistillationPipeline` and its result types, `skillRecordUtils`, `skillTreeFs`). `sidecarPath` is no longer re-exported from the utils barrel; import it from `utils/sidecarPath.js`.
- Removed the never-released `ToolResult` and `ToolDescriptor` aliases from `src/adapters/RecursaToolAdapter.ts`; use `RecursaToolResult` and `RecursaToolDescriptor`.
- `ManagerContext` (1764 → 776 lines) now delegates its lazy getters to `src/core/context/{Search,AgentMemory,AgentCognition,AgentBookkeeping,KnowledgeGovernance}Facade.ts` next to `StorageInfraFacade`. Internal refactor with no behaviour change; the only surface changes are the new `ProceduralGraphConfig` type export (from `ManagerContext` and the package root) and the protected test probes `_skillManager` / `_instructionSets` / `_knowledgeRepository` / `_skillPublisher` / `_prospectiveMemory`, now typed as their managers instead of `unknown`.

### Fixed

- `TODO.md` and `todo.md` were two tracked files whose names differ only in case. On a case-insensitive file system they were one file, so a checkout showed a false change. The oversize-file list is now a section of `todo.md`, and `TODO.md` is gone.
- `tools/create-dependency-graph` sorts each directory listing by code point. The reports no longer depend on the directory order of the file system, so a run on Windows writes the same files as a run on Linux.
- `MultiAgentMemoryManager.createAgentMemory` (and so `AgentMemoryManager` multi-agent writes) kept only its managed fields and dropped the caller's `tags`, `ttl`, `projectId`, `parentId`, `contentHash` and version-chain fields (`version`, `parentEntityName`, `rootEntityName`, `isLatest`). The caller's entity is now spread first and the managed fields applied on top; a regression test covers both backends.
- Test output no longer carries the expected-failure logs: `ContextWindowManager.wakeUp` test stubs implement `ensureLoaded` and `getEntityByName`, the REST router's deliberate `threw` logs are silenced in their tests with an assertion that they are logged, and `test:ci` passes `--disable-warning=ExperimentalWarning` so `node:sqlite` stops warning in every worker.
- `src/cli/index.ts` registers its process-level `unhandledRejection` / `uncaughtException` safety nets once per process. Re-importing the module added a listener each time and triggered `MaxListenersExceededWarning`; a test now asserts the count stays flat across 20 re-imports.
- `tools/create-dependency-graph` is an ES module package (`"type": "module"`, tsc `NodeNext`). Node no longer re-parses the generator on each `tools:deps` and `tools:check-census` run, and prints no `MODULE_TYPELESS_PACKAGE_JSON` warning. The built `dist/` output is ESM and runs the same.

## [4.5.0] - 2026-11-05

### Performance

- Audit OPT-1..13 (docs/development/AUDIT_2026-11-04.md): hot-path and delta-write optimizations across storage, search, hierarchy, governance and compression. OPT-14/15 are deferred.

### Added

- `MemoryEngine.addTurn` accepts `skipDedup: true` to bypass the four-tier dedup chain (exclusion rules still apply). `SQLiteBackend` with `dedupOnAdd=false` now uses it instead of throwing, completing audit item CMP-7.

- Audit CMP-1..5: new completeness/compat additions, including the opt-in `ctx.bloomPreScreener` (env `MEMORY_FUZZY_BLOOM_PRESCREEN`, strict `'true'`) and the related barrel exports. The pre-screener is approximate (speed over recall): typo queries can miss fuzzy matches when another entity contains the literal token.

- Design pass (docs/development/DESIGN_PASS_2026-11-04.md): `envConfig` helpers for strict env parsing; storage capability guards (`hasDeltaPrimitives`, `withStorageWriteLock`; `@experimental`, `src/core/storageCapabilities.ts`) replace concrete `GraphStorage` casts in managers.
- Batch agent-memory APIs: `ConsolidationPipeline.promoteMemories`, `DecayEngine.reinforceMemories` and `AccessTracker.recordAccessBatch` (one delta write for N entities, per-name error isolation, per-entity fallback without delta primitives).
- `observation:added` and `observation:deleted` are now emitted by `ObservationManager`.
- `ProspectiveMemory` accepts a `predicateEvaluator`, wired through `ManagerContextOptions.prospectivePredicateEvaluator`.
- `ctx.diagnostics({ observationDedup })` option; `DiagnosticsOptions` is exported from `src/utils`.
- `DiskWarmTier` `compactEvery` append mode.
- `StorageInfraFacade` and the `sidecarPath` helper (internal) for storage-adjacent infrastructure.
- Test fakes under `tests/helpers` (in-memory storage fake with delta primitives, temp storage helpers).

### Changed

- Clone consolidation (docs/development/CLONES_REVIEW_2026-11-05.md, from `repo-tools clones`): 23 duplicated function bodies now share one implementation each — `tokenizeUnicodeToSet`, `tokenSetWithoutStopwords`, `estimateTokensFromText`, procedural `compareEdges`, `assertValidSegmentId`, `readGraphMlDataValue`, `dedupByKey`, `deleteFromMapWithFlushRollback`, `entitiesByTypeFromIndexes` / `rebuildRelationIndexes`, `addToSetBucket` / `removeFromSetBucket`, `pruneExpiredEntries`, `snapshotTierStats`, `forEachSearchCache`, `assertNonEmptyString`, plus private helpers in ConflictResolver, IncrementalIndexer, schemas, validators, EntityValidator, GraphEventEmitter and EventManager. Behaviour is unchanged (differential tests against the previous bodies); structural exact-clone groups at 30 nodes fell from 30 to 13, near pairs from 141 to 103. New helpers are exported from the utils barrel.

- `HierarchyManager.setEntityParent` now emits `entity:updated` instead of `graph:saved`. Listeners that relied on `graph:saved` for parent changes must also subscribe to `entity:updated`.

- `ConsolidationPipeline.mergeMemories` delta path (DES-11): re-reads the merged entities and survivor, updates the survivor, retargets relations, deletes and appends all under the storage write lock, with compensating rollback (merged entities, relations and the survivor's pre-merge state) on failure. The merge audit entry is written only after the merge commits. The `saveGraph` fallback is unchanged.
- `IGraphStorage` now declares the batch delta primitives (`appendEntities`, `appendRelations`, `updateEntities`, `deleteEntities`, `deleteRelations`) and `graphMutex` as optional members.
- `ManagerContext` slimmed by delegating storage infrastructure to `StorageInfraFacade`; public getters are unchanged.
- `TransitionLedger` no longer subscribes to `observation:*` events directly.
- `ConsolidationPipeline.promoteMemories`: an access-tracking failure after the promotion write keeps the names in `promoted` and reports a "Promoted, but access tracking failed" error instead of un-counting them.

### Security
- `rimraf` ^6.1.4 (dev). It pulls glob 14.0.3 and minimatch 11.0.4, which clear GHSA-3g3m-2fjr-6pw4 and GHSA-g3hv-75wg-m249. `bun audit` reports no vulnerabilities.

### Deprecated

- `CompressedCache` is deprecated in favour of `CompressedMap`.
- `MEMORY_SQLITE_AUTO_INDEX` / `PartialIndexAdvisor` are a no-op that logs a one-time warning.

### Fixed
- The CLI error-path tests no longer depend on the Node version. Newer Node versions add the file path to an EISDIR message; the test harness removes it (`withoutSyscallPath`), and the reindex test matches the detail with a pattern.

- `RefIndex.persistAll` writes the JSONL sidecar through `durableWriteFile` instead of truncating the live path with `fs.writeFile` on failure. A failed write drops the in-memory maps so the next call reloads the sidecar.
- `GovernanceTransaction.createEntity/updateEntity/deleteEntity` call `storage.ensureLoaded()` before synchronous cache lookups, so the first governed op on a fresh storage no longer reports "not found" or skips the duplicate guard (JSONL and SQLite).
- `SQLiteBackend` preserves caller-supplied ids (`preserveCallerIds`).
- `ManagerContext.close()` now also drops the cached Bloom pre-screener and detaches it from the fuzzy searcher.
- Performance test mocks (`merge-perf`, `query-execution-benchmarks`) updated to the current storage / `searchLayer` contracts.
- Found in review of the design pass: `mergeMemories` no longer loses a write to a merged entity that lands between the snapshot and the delete (race), restores the survivor's pre-merge observations and counters when the merge fails, and no longer records a success audit entry for a failed merge.
- `promoteMemories` no longer reports `promoted: []` with "Entity is not working memory" errors when the batch write persisted and then threw; names already at the target type count as promoted without a fallback re-run.

### Documentation

- Audit DOC-1..8: documentation corrections from the 2026-11-04 audit, including RBAC being code-configured (no `MEMORY_RBAC_*` env vars) and the Bloom pre-screener trade-off.
- Design pass DES-6, DES-9 and DES-19 (docs/development/DESIGN_PASS_2026-11-04.md); stale `RoleProfileManager` and `queryNaturalLanguage` signatures corrected in `docs/architecture/COMPONENTS.md`.

## [4.4.0] - 2026-10-30

### Changed

- Share observation hash bucketing in `ObservationDedupManager` (CLONES P20).
- Clones refactor P3: `removeIdFromPostings` for inverted-index removal (K004).
- Clones refactor P2: `loadProjectedRecords` and `matchesDefined` for agent record list filtering (K002).
- Clones refactor P1: shared `failureChainText` prelude for failure descriptions and lessons in `FailureDistillation`.
- Phase 2 clone cleanup: merged episodic adjacent-event navigation, procedural-graph monotonic timestamps, and tiered-store flush rollback helpers; documented remaining pairs in `docs/analysis/CLONES_REMAINING.md`.
- Re-audit clone ledger after CLONES_REFACTOR_PLAN P1–P23 (`docs/analysis/CLONES_REMAINING.md`, closing docs PR).
- Share post-write snapshot delete helpers in `storageCache` (CLONES P23).
- Share storage cache-state binding in `bindStorageCacheState` (CLONES P22).
- Share default session query collect path in `SessionQueryBuilder` (CLONES P21).
- Add `ParallelSearchExecutor.timeLayer` for semantic and lexical timing (CLONES P19).
- Add `EventManager.collectEvents` for shared event query filtering (CLONES P18).
- Add `loadEntityRelationEnds` for inspect show and neighbors (CLONES P17).
- Add `RefIndex.rewriteReverseBucket` for purge and rename (CLONES P16).
- Add `selectWeightedTurns` for PRD-weighted turn selection in memory backends (CLONES P15).
- Extract `StreamingExporter.writeStreamed` frame for JSONL and CSV exports (CLONES P14).
- Add `SalienceEngine.semanticOr` for shared semantic relevance branch (CLONES P13).
- Add `AccessTracker.recordAccessBatch` for traversal and search tracking (CLONES P12).
- Extract `DecisionManager.closeProposed` for accept and reject (CLONES P11).
- Extract `WorkThreadManager.updateThread` frame for claim, release, and finish (CLONES P10).
- Add `beginUnrefInterval` / `stopUnrefInterval` for consolidation and decay schedulers (CLONES P9).
- Add `fillDefaults` for pure `??` config tables in agent constructors (CLONES P7).
- Use `fillDefaults` for mixed agent and adapter constructors (CLONES P8).
- Add `clampedHalfLifeScore` shared by AccessTracker and DecayEngine static helpers (CLONES P6).
- Add `clearMapWithFlushRollback` for tiered map clears with flush rollback (CLONES P5).
- Extract `writeJsonlRecordsUpdatingCache` and `deleteRecordsByKey` in `src/utils/jsonlRecordFile.ts` for tag-alias and saved-search JSONL persistence (CLONES P4).

### Added

- `docs/plans/CLONES_REFACTOR_PLAN.md` records a MERGE or KEEP verdict for each clone row K001–K051 left by the Phase 2 cleanup, and orders the merges into small pull requests. No `src/` change.
- EMMA M3: `noteHelped` and `retire` on guarded-edit versions, `EntityManager.getLatestPublished`, and default search visibility for published ancestors of draft heads via `SearchFilterChain.publishedAncestorsOfDraftHeads`.
- EMMA M2: `applyGuardedEdit` for one failure-linked bounded edit, optional `causedByFailureId` on version entities and `PGRoundRecord`, `ContradictionDetector.supersede` `SupersedeOptions` (`preserveBody`, draft lifecycle), and audit `metadata.failureId`.
- EMMA M1: optional `blamedComponent` on `FailureRecord`, `FailureManager.lookupByComponent`, and `PlanManager.findNodeOwners` for resolving plan-node blame at record time.
- `uniqueTimeSuffix()` in `src/utils/ids.ts` returns the time in milliseconds, an underscore and 8 hex characters of a random UUID. Generated entity names use it, so two entries created in one millisecond get two names.
- Pin test in `tests/unit/search/SemanticSearch.test.ts` ("replaces a row that another model wrote"). A row of another embedding model, such as the model `unknown` that older releases stored for turn embeddings, stays in SQLite but not in the vector store. `indexAll` embeds the entity again and the write replaces the row under the current model, so no separate migration is needed.
- Pin tests for the time at which `runAction` (`src/cli/commands/helpers.ts`) logs a body error and calls `process.exit` (`tests/unit/cli/actionFrame.test.ts`, "time of the log and the exit"). A synchronous throw in the async body reaches the catch in the first microtask after `program.parse()` returns. The `runAction` JSDoc states why the CLI output and exit code do not change. No source behaviour changed.
- Pin tests for the top-k selection of `InMemoryVectorStore.search`, `QuantizedVectorStore.search` and the heap path of `SalienceEngine.getMostSalient` (84 tests in `tests/unit/search/VectorStore-topk-pins.test.ts`, `tests/unit/search/QuantizedVectorStore-topk-pins.test.ts` and `tests/unit/agent/SalienceEngine-heap-pins.test.ts`). They fix the selected items and their order for equal scores at the k boundary, for NaN, Infinity and -0 scores, for skipped vectors and for odd k or limit values.
- `docs/analysis/DUPLICATE_FUNCTION_AUDIT.md` lists duplicate and near-duplicate functions in `src/`. It groups them into 26 refactor families, proposes a merge target for each family, and records 13 behaviour differences and defects. No source file changed.
- SQLite `embeddings` table: nullable `contentHash` column, written by `storeEmbedding(name, vector, model, contentHash?)` and read by `loadEmbeddingMetadata()`. Existing databases get the column when they open.
- `SQLiteVectorStore` loads persisted vectors on `initialize()`, skips rows of another embedding model, and keeps a content hash per vector (`add(name, vector, contentHash?)`, `getContentHash(name)`). `IVectorStore` gains optional `initialize()` and `getContentHash()`.
- `ContextRetrievalOptions.maxSlots` caps the number of memories that `retrieveForContext` and `retrieveWithBudgetAllocation` return. `prioritize(..., { maxSlots })` takes the same cap. Must-include entities count against the cap and are never cut. Unset means no cap, so the default selection is unchanged.
- `ExcludedEntity.reason` has a new value, `slot_limit`, for entities that the slot cap cut.
- `ContextRetrievalOptions.composeHops` (`0 | 1`). With `1`, query-ranked retrieval adds the one-hop neighbors of the top hybrid hits. Without a query, `composeHops` has no effect.
- `ContextWindowManager.setHybridSearch(search)` attaches a hybrid search. When `context.queryText` is non-blank and a hybrid search is attached, `retrieveForContext` orders candidates by hybrid rank before the salience cut. Only candidates that the hybrid search returns, plus must-include entities, enter the result. If the hybrid search throws, retrieval logs a warning and uses the salience order. The default is off. `ctx.contextWindowManager` calls it only when `MEMORY_CONTEXT_HYBRID_RANKING` is `true`.
- `PrioritizeOptions.preserveOrder` keeps the input order of optional entities during greedy selection, instead of the salience-per-token order.
- `ContextProfile` gains `lookup` and `synthesis`. Auto-detection infers `lookup` for queries that start with who, which, when or where, and `synthesis` for queries that start with why or how. Both checks run after the four task profiles (incident, planning, handoff, review), so a query that matches a task profile keeps that profile.
- `ProfileConfig.retrieval.composeHops` (`0 | 1`). `ContextWindowManager.applyProfile` applies it when the caller leaves `composeHops` unset. The shipped presets leave `retrieval` unset, so default retrieval does not change.
- `MemoryEngine.getRepeatedTurnCount(sessionId)` returns the number of turns that the dedup chain rejected for a session in this process. The count counts only dedup-chain rejections, not exclusion-manager rejections. The count is not persisted, and `deleteSession` resets it.
- `SummarizationService.summarize(texts, query?)` takes an optional query. With a query, the service summarizes even a single text. Without a query, a single text is returned unchanged.
- `ISummarizationProvider.summarize(texts, query?)` takes the same optional query.
- `LLMSummarizationProvider(llm, maxTokens)` is a new export. It sends the texts and the optional query to an `LLMProvider` and clips the reply to a word limit derived from `maxTokens`.
- `SummarizationServiceOptions { llmProvider? }` is a new export. The `SummarizationService(config, options)` constructor builds an `LLMSummarizationProvider` from `options.llmProvider`. When a provider call fails, the service returns the algorithmic summary. The caller passes the LLM provider in code. No environment variable selects it.
- `ContextRetrievalOptions.summarizeExcluded` (off by default). With the flag set, a summarizer attached, and at least one excluded entity with observation text, `retrieveForContext` returns one summary of the excluded entities in `ContextPackage.excludedSummary`. The summary is not counted in `totalTokens`. A summarizer that throws logs a warning and leaves `excludedSummary` unset.
- `ContextWindowManager.setSummarizer(summarizer)` attaches a summarizer. Pass `undefined` to detach it. No production code calls it, so default retrieval does not change.
- `ProfileConfig.retrieval.summarizeExcluded` sets the default for `summarizeExcluded` when the caller leaves it unset. The shipped presets leave `retrieval` unset.
- `MEMORY_CONTEXT_HYBRID_RANKING` (default `false`) opts `ctx.contextWindowManager` in to hybrid ranking. When the value is `true`, the context calls `setHybridSearch` once, so `retrieveForContext` ranks candidates by hybrid search when `queryText` is set. When the value is `false`, the hybrid manager is not built. `AgentMemoryManager` keeps its own `ContextWindowManager` and does not read this variable.

### Changed

- `docs/analysis/optimization-review.md`: the dependency table names `@huggingface/transformers` 4.3.1 as the optional peer of the `local` embedding provider, and the runtime paragraph states the Node 22.12.0 floor and the node22 bundle target. Both lines described the state before #207 and #212.
- README: states that `onnxruntime-node` 1.30.0, which `@huggingface/transformers` 4.3.1 pins, ships no macOS x64 (Intel) binary. Measured from the npm tarballs: 1.22.0 has `darwin/x64`; 1.24.3 and 1.30.0 do not. The README tells Intel Mac users to choose another embedding provider.
- The build target is `node22` and the docs state the Node floor of `engines`, 22.12. Before, `tsup.config.ts` targeted `node18`, and `README.md`, `CONTRIBUTING.md` and `CLAUDE.md` said Node 18. The `engines` field and the dependencies already needed Node 22.12 or later. The published package runs on Node 22.12 or later, and the build no longer lowers syntax for Node 18.
- The `local` embedding provider (`LocalEmbeddingService`) loads Transformers.js from `@huggingface/transformers` and no longer from `@xenova/transformers`. `package.json` declares `@huggingface/transformers` `^4.3.1` as an optional peer dependency. Before, the code imported `@xenova/transformers`, but no field of `package.json` declared it. The pipeline loads the 8-bit model file (`dtype: 'q8'`, `EMBEDDING_DEFAULTS.LOCAL_DTYPE`), which is the file that the old package loaded. The model ID does not change. The `npm audit` of `@xenova/transformers` 2.17.2 shows 5 advisories (1 critical in `protobufjs`, 4 high, including `sharp`); the audit of `@huggingface/transformers` 4.3.1 shows none. If you use the `local` provider, install `@huggingface/transformers` (see `docs/guides/MIGRATION_GUIDE.md`). The error message of a failed load names the install command. `docs/guides/CONFIGURATION.md` lists the embedding variables that the code reads; it listed names that the code does not read.
- CI runs the test suite a second time on the `node:sqlite` driver (`MEMORY_SQLITE_DRIVER=node`), on the ubuntu-latest and Node 24 leg. The job names do not change. The `SQLiteStorage` test that records the table reads and the `ALTER TABLE` statements now spies on the driver that `SQLiteStorage` resolves. Before, it spied on `better-sqlite3` only and failed on the `node:sqlite` driver, which no CI job ran.
- `docs/analysis/DUPLICATE_FUNCTION_AUDIT.md` records three measured outcomes. The IDF pair, the two top-k heaps and the `QuantizedVectorStore` cosine stay separate. Section 6 gives the reason and the measurement for each.
- `CompressionManager.calculateEntitySimilarity` and the prepared comparison of `findDuplicates` share the weighted score in one module function, `weightedEntitySimilarity` in `src/features/CompressionManager.ts`. Each path keeps its own reads of the entity fields, in the same order as before. Behaviour is unchanged for every input that the types allow.
- The cosine loop of `textSimilarity` and `RelationConsolidator` moves to `cosineParts` in `src/utils/textSimilarity.ts`. Each site keeps its own mismatch rule, zero rule and clamp. `QuantizedVectorStore` keeps its own loop. Its input is a `Float32Array`. When it shared `cosineParts`, a measurement showed a slower cosine at every site. Behaviour is unchanged.
- `ProximitySearch.findProximity` and `ProximitySearch.getPositions` share one position scan, `scanTerm`. `findProximity` still stops at the first term that no word contains, so it never reads the later terms. Behaviour is unchanged.
- The alias loader of `TagManager` and the saved-search loader of `SavedSearchManager` share one JSONL line parser, `parseJsonlRecords` in `src/utils/jsonlMapFile.ts`. Each loader keeps its own read and cache code. Behaviour is unchanged.
- `SemanticSearch.search` and `findSimilar` share the conversion of vector hits into results in one module function, `toSemanticResults` in `src/search/SemanticSearch.ts`. Each method keeps its own vector store fetch count. Behaviour is unchanged.
- `GraphTraversal.reconstructPath` and `EvidencePathBuilder.reconstruct` share one parent walk, `walkParents` in `src/utils/relationHelpers.ts`. Each caller keeps its own return shape. Behaviour is unchanged.
- `HybridSearchManager` and `ParallelSearchExecutor` share the score mapping of their semantic, lexical and symbolic layers in `src/search/hybridLayers.ts`. The layer calls stay in each caller, so the error messages do not change. Behaviour is unchanged.
- The full-text candidate lookup of `BM25Search` and `RankedSearch` is one function, `getFtsCandidateNames` in `src/search/ftsCandidates.ts`. Behaviour is unchanged.
- `GraphStorage` and `SQLiteStorage` share their append paths. `GraphStorage` runs all four append methods through `appendLocked`. `SQLiteStorage` runs its single forms through `appendOneLocked` and its batch forms through `appendManyLocked`. Both `SQLiteStorage` helpers serve entities and relations through a descriptor. Behaviour is unchanged. The pins are in `tests/integration/storage-dedup-safety.test.ts`.
- `GraphStorage` and `SQLiteStorage` share their cache and index steps: `upsertEntityInCache`, `upsertRelationInCache` and `removeEntitiesFromIndexes` in `src/core/storageCache.ts`. Behaviour is unchanged. The pins are in `tests/integration/storage-dedup-safety.test.ts`.
- The inline Jaccard similarity of `CompressionManager`, `ConflictResolver`, `DistillationPolicy`, `ObservationDedupManager`, `ProcedureManager`, `MemoryEngine`, `CognitiveLoadAnalyzer` and `HeuristicManager` calls `jaccard` in `src/utils/textSimilarity.ts`. Each site keeps its own empty-set rule. Behaviour is unchanged.
- `HybridScorer.minMaxNormalize` and `GraphRankPrior.minMaxNormalize` delegate to `minMaxNormalize` in `src/utils/searchAlgorithms.ts`. Behaviour is unchanged.
- The CLI command actions share one error frame (`runAction` in `src/cli/commands/helpers.ts`). The frame reads the options, creates the logger and the context, and logs an error from the body once before it exits with code 1. Output, exit codes and the order of the setup calls are unchanged. The error log and the exit run one microtask step later than before.
- Cache eviction and TTL cleanup in the search layer share three helpers in `src/utils/searchCache.ts`: `evictOldest`, `evictInsertionOrder` and `cleanupExpiredEntries`. `GraphRankPrior` and `TFIDFEventSync` share `CoalescingTimer` in `src/utils/timing.ts`. `QueryPlanCache` writes analysis and plan entries through one private method. Behaviour does not change.
- The sleep, timeout and chunk helpers of the utilities and the search layer share one implementation. `src/utils/timing.ts` also holds `sleep`, `createTimeout` and `withTimeout`. `chunkArray` accepts a readonly array. Behaviour is unchanged.
- `TransactionManager` and `BatchTransaction` share their entity and relation operation code (`applyGraphOperation` in `src/core/TransactionManager.ts`). Behaviour is unchanged.
- `SQLiteStorage` shares its column migrations (`ensureColumns`), its entity bind values and its relation lookups by direction (`relationsFor`). Behaviour is unchanged.
- Segment storage shares its ownership check and its temp file write with `durableWriteFile` (`assertSegmentOwnership`, `writeSyncedTmp`). Behaviour is unchanged.
- The working-memory entity check has one function, `requireWorkingMemoryEntity`, in `src/agent/workingMemoryGuard.ts`. `WorkingMemoryManager.extendTTL`, `markForPromotion`, `promoteMemory` and `confirmMemory` and `ConsolidationPipeline.promoteMemory` call it. The lookup, the three error texts and their order do not change. Behaviour does not change.
- Four lifecycle pairs share code. `PlanManager.markPlanComplete` and `abandonPlan` call a private `finishPlan`. `WorkThreadManager.complete` and `cancel` call a private `finish`. `FailureManager.markResolved` and `AgentReflectionManager.archive` map the write error with `versionedWriteFailure` in `src/agent/versionedWriteFailure.ts`, which maps `VersionConflictError` to `conflict` and `EntityNotFoundError` to `vanished-mid-update`. The results, the error texts and the number of microtask turns until a call settles do not change.
- The seven rule builders in `src/utils/validators.ts` (`minLength`, `maxLength`, `pattern`, `range`, `minItems`, `maxItems`, `email`) share one private builder, `typedRule`. The dot-path getter is `getFieldByDotPath` in `src/utils/fieldPath.ts`. `validators.ts` and `EntityValidator` call it. Behaviour does not change.
- The type guards for failure, plan, reflection, heuristic, exclusion, decision, project-context and tool-affordance memory share one factory, `recordGuard`, in `src/types/agent-memory.ts`. The eight exported guards keep their names and signatures. Behaviour does not change.
- `DiskWarmTier` and `BrotliColdTier` extend `MapFileTier`, which holds their lock, lazy load and shared operations. `JsonlColumnStore`, `DiskWarmTier` and `BrotliColdTier` read and write JSONL through `src/utils/jsonlMapFile.ts`. File formats, warning texts and results do not change.
- `entityUtils.filterByTags` matches each entity with `hasMatchingTag`. Results do not change.
- `SearchFilterChain.entityPassesFilters` takes its importance, entity type and date checks from `entityUtils.entityPassesFilters`. A date bound that cannot be parsed is still ignored, as before. Results do not change.
- `QueryCostEstimator` names its default method list once, in `DEFAULT_SEARCH_METHODS`. The list and the results do not change.
- The FNV-1a hash has one body, `fnv1aHash` in `src/utils/entityUtils.ts`. `fnv1a32`, which routes segments, re-exports it. The signed string hash has one body, `hash31`, used by the pattern, content and mock embedding hashes. Behaviour does not change. The `fnv1a32` comment no longer says that `BloomFilter` uses the same function. `BloomFilter.doubleHash` uses a two-seed variant.
- CSV cell escaping has one function, `escapeCsvCell`, in `src/utils/entityUtils.ts`. The CLI CSV output, the `IOManager` CSV export and the streaming CSV export call it. `escapeRegExp` in the same file is shared by `AutoLinker` and the GraphML import. The GraphML and GEXF exports share one `escapeXml` in `src/features/IOManager.ts`. Behaviour does not change.
- `GovernanceTransaction.recordMerge` and `recordArchive` share one private recorder, and the audit snapshot redaction is one function. The audit entries do not change.
- `OpenAIEmbeddingService.embedBatch` and `LocalEmbeddingService.embedBatch` call `embedBatchWithProgress` with no callback. Each of these two services has one batch code path. Behaviour does not change.
- `computeLowercase(entity)` in `src/utils/indexes.ts` is the one place that builds the lowercase view of an entity. `LowercaseCache`, `SQLiteStorage` and `PostgreSQLStorage` call it. Behaviour does not change.
- The `TypeScript` workflow has a new job, `Architecture docs`. It installs `@danielsimonjr/repo-tools` 2.3.0 and runs `repo-tools check . --docs=docs/architecture` and `repo-tools docs check src`. A stale Verification table or an exported symbol without a doc comment now fails the pull request. The six `ci (...)` job names are unchanged.
- The Verification tables in four architecture documents (`ARCHITECTURE.md`, `COMPONENTS.md`, `DATAFLOW.md`, `OVERVIEW.md`) carry the values of the current whole-repository parse again: `entryRoots` 12, `reachableFiles` 292 and `dormantFiles` 0. `repo-tools check . --docs=docs/architecture` exits 0 again. Only the values change.
- With `SQLiteStorage`, `ctx.semanticSearch` (and so `ctx.hybridSearchManager`) now keeps vectors in the `embeddings` table and reuses them across restarts. JSONL storage is unchanged.
- **Breaking:** `ContextPackage` has two new required fields, `sourceTokens` and `compressionRatio`. Code that builds a `ContextPackage` object by hand must set both fields. `sourceTokens` is `totalTokens` plus the tokens of every excluded entity. `compressionRatio` is `sourceTokens / totalTokens`, or `1` when nothing is excluded.
- The `key=value` observation codec of session checkpoints, work threads and procedure steps lives in one module, `src/agent/keyValueLine.ts`. The stored line format does not change.
- Agent managers share duplicated private helpers: visibility filtering, conflict text similarity, episode timelines, causal neighbours and chains, tool-call completion, and the token-budget loop of context retrieval. Behaviour does not change.
- The decay scheduler's scheduled and manual cycles share one routine. `runNow()` now documents that it calls no `onDecayComplete`, `onForgetComplete` or `onError` hook. Hook order is unchanged: `onDecayComplete` runs before forgetting.
- Six sites that compute an exponential half-life factor call one helper, `halfLifeFactor(ageHours, halfLifeHours)` in `src/utils/halfLife.ts`: two in `AccessTracker`, two in `DecayEngine`, one in `DistillationPolicy` and one in `FreshnessManager`. Behaviour does not change.

### Fixed

- `RefIndex.renameEntity(x, x)` returns the ref count without deleting the reverse bucket or rewriting the sidecar.
- Tag-alias and saved-search sidecars persist through `durableWriteFile` instead of truncating the live path with `fs.writeFile` on failure.
- `EntityValidator.validateSync` attaches `void result.catch(() => {})` when a rule returns a Promise so later rejections are not unhandled.
- `AgentMemoryManager.retrieveForContext` uses configured `contextWindow.defaultMaxTokens` when `maxTokens` is omitted instead of hard-coding 4000.
- `SessionQueryBuilder.searchWithRecencyRanking` applies `withOffset` / `withLimit` via `paginate`, matching `search` and `execute`.
- `JsonlColumnStore.delete` restores the full map snapshot on flush failure so key order matches the pre-delete iteration order.
- `ObservationDedupManager.findJaccardDuplicates` skips groups whose occurrences share one normalized hash when `minOccurrences >= 2`, so case-only pairs stay in the exact tier only.
- `JsonlColumnStore.clear` runs under the same mutex as `put`, `delete`, and `batchPut`, so a concurrent clear cannot flush an empty map while another mutation is still flushing.
- `SQLiteStorage.fullTextSearch` returns the live matches when the full-text index holds a posting of a row that no longer exists. Before, the ranked query raised `SQLITE_CORRUPT_VTAB`, the catch block returned an empty list, and nothing was logged. A release that replaces a row with `INSERT OR REPLACE` leaves such a posting, and the repair at open runs only once per store. The ranked query now retries with the name read from the `entities` table, which skips the stale posting. The search logs one warning per storage that names `compact()`. `compact()` rebuilds the index and re-arms the warning. Any other search failure is now logged before the call returns an empty list.
- Two memories, copies, merges, semantic patterns, merge audit records or dream-cycle pattern entities made in the same millisecond no longer share a name. Before, the second entry replaced or duplicated the first, and the first merge audit record was lost. Affected names: `MultiAgentMemoryManager` (`memory_`, `copy_`, `merged_`, in both merge branches), `ConsolidationPipeline` (`semantic_pattern_`, `merge_audit_`) and `DreamEngine` (`pattern:`). The `reflection-` cluster id in `ReflectionStage` stays: nothing reads it.
- `SQLiteStorage` identifies the cause when its SQLite build lacks the FTS5 module. Previously, `node:sqlite` in Node older than 22.16.0 stopped with `no such module: fts5`. The error now states that Node 22.16.0 or later, or `better-sqlite3`, is required. The README states the Node floor for the `node:sqlite` driver.
- `SQLiteStorage` closes the writer and read connections when the first start fails. Previously, a failed start left 5 connections open (the writer and 4 readers). Open connections keep the database file locked on Windows.
- `FileSegmentStorage.loadAll` and `FileSegmentStorage.saveAll` read the segment folder one time (`readdir`) and touch only the segment files that exist. Before, they made one file system call for each segment. At the 1024-segment cap, a one-entity save and load made 2047 sequential calls. Under CPU load, each call waits for the scheduler, so the time increased with the load: with 24 CPU-bound processes on 12 cores, the save took 63 s and the load took 53 s. Now the same save takes approximately 1.1 s and the load takes 0.34 s. In the full test suite, the test "writes only the occupied segment at the cap" takes 246 ms (before: 3,989 ms). A new test counts the calls to the segment files: 2, not 2048.
- `QuantizedVectorStore.search(query, k)` uses the k rule of `InMemoryVectorStore.search`. A k of 0, a negative k or NaN gives no results, and a fractional k rounds down. Before, the search returned `slice(0, k)`, so a negative k returned every result but the last ones: for k = -1, every result but the last.
- The SQLite tests remove their database files. Before, each SQLite test in `SQLiteBackend.test.ts` and `MemoryEngineStorage.test.ts` left a `.db` file, a `-wal` file and a `-shm` file in the temporary folder. The test did not close its connection, Windows does not delete an open file, and an empty `catch` hid the `EPERM` error. Now each test closes its `ManagerContext` before the removal. The shared helper `tests/test-utils/sqlite-files.ts` removes the three files and does not catch an error, so a connection that stays open fails the test.
- `MemoryEngine.addTurn` stores the embedding of a turn under the `model` of its embedding service. Before, it asked for a `getModelName()` method, which no embedding service has, and stored every turn embedding under the model `'unknown'`. `SQLiteVectorStore` loads only the rows of its own model, so semantic search did not load these vectors after a restart. A test pins the model name for the default `local` provider (`Xenova/all-MiniLM-L6-v2`).
- SQLite `appendRelation` and `appendRelations` update a relation of an existing key in its row (`INSERT ... ON CONFLICT DO UPDATE`). Before, the write was `INSERT OR REPLACE`, which deleted the old row and added a new row at the end, so a reload returned a re-appended relation at a different position than JSONL. Every field still takes the value of the new relation. The relations table has no triggers and no child tables, so the old write changed no other data.
- `saveGraph`, `appendEntity`, `appendEntities`, `appendRelation` and `appendRelations` store a copy of the objects that they get, on JSONL and SQLite. PostgreSQL does the same in its `saveGraph`, `appendEntity` and `appendRelation`. Before, the cache kept the caller's objects: a later change to a caller object reached the cache but not the disk, and a later append of the same name rewrote the caller's object. The created events send the stored copy. `SessionManager.getActiveSession` returns the stored session, so it shows a later storage update. The object that `startSession` returns does not change after the call. `TypeIndex` holds the type of each name, so an append or a delete of an entity that a caller changed in place no longer leaves the name in its old type. The copy takes about 0.5% of the time of a SQLite `saveGraph` and about 3.4% of a JSONL `saveGraph` (10,000 entities and 10,000 relations).
- `SalienceEngine.getMostSalient(context, limit)` returns no entities for a limit of 0, a negative limit or NaN. Before, it rejected with a `TypeError` when one or more agent entities existed. `getTopSalient` uses the same rule: a negative limit returned all entities but the last ones, and now returns none. Both methods floor a fractional limit, so they return the same entities for every limit. Before, the heap path of `getMostSalient` kept one more entity than the sort path for a fractional limit. The rule is the limit rule of `InMemoryVectorStore.search`.
- `calculateTFIDF` takes its IDF from `calculateIDF` again. Before, it built one token set per document and threw a `TypeError` on a hole in `documents`. Now a hole counts in the document total and never holds the term, as in `calculateIDF`. For one term, `calculateIDF` also tokenizes each document once, and it takes about half the time of the token-set path (2000 documents, Bun and Node).
- **`appendEntity` and `appendEntities` update an entity of an existing name in place.** Before, the write was `INSERT OR REPLACE`, which deletes the old row first. With foreign keys on, that delete removed every relation of the entity. It also set the `parentId` of the children of the entity to null. After the next open of the database, the relations and the child links were gone. The delete also left the posting of the old row in the full-text index. `recursive_triggers` is off, so the `entities_ad` trigger does not fire. The FTS5 integrity check of the index failed after the write. A ranked `fullTextSearch` then threw `SQLITE_CORRUPT_VTAB`, which the method swallows. The call returned no results. The write is now `INSERT ... ON CONFLICT(name) DO UPDATE`. The new write keeps the rowid and fires `entities_au`. A repeated name keeps its row position on a reload, as it does in the cache and in the JSONL file. A database from an older release gets one full rebuild of the full-text index on its first open. `PRAGMA user_version` records the rebuild. A deletion that bypasses the triggers can still leave a posting. `compact()` clears it.
- `vitest` and `@vitest/coverage-v8` move from 5.0.0 to 5.0.5 in `bun.lock`, and their ranges in `package.json` rise to `^5.0.5`. Vitest 5.0.0, 5.0.1 and 5.0.2 never remove the root temp folder of a run: each run left one folder, with the transformed modules in its `ssr/` subfolder, in the system temp directory. Measured here with a fresh install of each version: two runs of one test file leave two new folders with 5.0.0, 5.0.1 and 5.0.2, and none with 5.0.3, 5.0.4 and 5.0.5. Dev tooling only: the published package does not change. The full suite passes with 5.0.5 (381 files, 9,834 tests), and a coverage run works.
- `RankedSearch` reads its full-text candidates without the rank column, so the candidate query skips the scoring of the whole match set. Before, a stale full-text posting made `RankedSearch` return an empty list. One source of such a posting is `appendEntity` on an existing name, because the replace does not fire the delete trigger. `RankedSearch` now returns the live matches. `SQLiteStorage.fullTextSearch` with its default rank still returns an empty list in that state.
- `GraphStorage` skips a malformed JSONL line and warns once per load on both read paths. Before, the mmap path (`MEMORY_USE_MMAP=true` and a file above `MEMORY_MMAP_THRESHOLD_BYTES`) threw `Failed to parse line <n>`. Before, the `fs.readFile` path skipped the line with no warning. Now both paths count each skipped line and write `[GraphStorage] <file>: skipped <n> malformed line(s)`. A line that parses but cannot be sanitized (for example, an object nested 100000 levels deep) also counts as malformed. Before, the mmap path threw a `RangeError` for such a line. The `fs.readFile` path skipped it with no warning.
- `CompressionManager.calculateEntitySimilarity` measures the name length after lowercasing, as `calculatePreparedSimilarity` does. Before, a name whose lowercase form has another length (for example `İx`) could score differently on the two paths.
- `BatchProcessor` clears the item timeout timer when the item settles. Before, the timer stayed pending until the timeout passed, even after the item finished. The timer is now owned by `withTimeout` in the internal module `src/utils/timing.ts`.
- `FileSegmentStorage.saveAll` writes each staged segment file and the recovery manifest with the mode of `durableWriteFile`: `0o600`, or the tighter mode of the existing file. Before, these files got the default mode from the umask, usually `0o644`. `saveSegment` already wrote `0o600`.
- `SearchFilterChain` excludes an entity whose `createdAt` or `lastModified` cannot be parsed, when a created or modified bound is set. Before, such an entity passed every date bound.
- `HierarchyManager.getDescendants` and `getSubtree` return when stored `parentId` fields form a cycle. Before, the walk never ended and the process ran out of memory. Each entity is listed once, and the root is never listed as its own descendant.
- `QueryCostEstimator.recommendMethod(query, entityCount, preferredMethods)` marks the best method of `preferredMethods` as recommended. Before, it marked the best method of the default list, so the flag could be `false` for the method that the call returned.
- `DefaultDistillationPolicy.scoreRecency` scores an entity modified in the future as 1, not above 1. The score stays in [0, 1]. An unparseable timestamp still gives NaN.
- `repo-tools docs check src` passes again: the `searchNodesRanked` implementation signature now has its own doc comment.
- `SemanticSearch` now initializes its vector store before the first read, so a persisted `SQLiteVectorStore` is searchable without a full re-index. `indexAll` re-embeds an entity when its content hash differs from the stored hash. The hash is `entity.contentHash`, or a SHA-256 of the embedding text when the entity has none.

### Security

- `zod` moves from 4.4.3 to 4.6.7 in `bun.lock`, and its range in `package.json` rises from `^4.4.3` to `^4.6.6`. The advisory GHSA-mrhx-c7xc-m3w5 (HIGH) covers `zod` before 4.6.6: it can exhaust memory while it validates oversized constrained collections. `zod` is a runtime dependency, so the range now excludes every affected version. `bun audit --audit-level=high` reports no vulnerabilities, and the `Audit dependencies` step of the `ci (ubuntu-latest, 22)` job passes again.
- `vite` moves from 8.0.16 to 8.1.6 in `bun.lock` (with `rolldown` 1.1.5 and four small helper packages), through `bun audit fix`. The advisory GHSA-587h-7wmj-h5pm (HIGH, `launch-editor` before 8.1.6, reached through `vitest > @vitest/mocker > vite`) made `bun audit --audit-level=high` fail in CI on every branch. Dev tooling only: no change to `package.json` or to the published package. Typecheck passes and 8,239 tests pass.

## [4.3.0] - 2026-10-18

### Security

- `brace-expansion` moves from 5.0.9 to 5.0.12 in `bun.lock`. Two HIGH advisories apply to 5.0.9:
  GHSA-qhr7-859c-m2p7 (denial of service by uncontrolled recursion on nested brace groups, affected
  range `>=4.0.0 <5.0.11`) and GHSA-6j4f-fj2g-mc7p (denial of service by uncontrolled recursion in
  `parseCommaParts`, affected range `>=4.0.0 <5.0.10`). The `bun audit --audit-level=high` step in CI
  failed on every run while 5.0.9 was locked. It now reports no vulnerabilities across 261 packages.
- The package is a transitive DEVELOPMENT dependency only, through `rimraf` > `glob` > `minimatch` >
  `brace-expansion`, and it is not part of any published artifact. `minimatch@10.2.6` accepts
  `^5.0.8`, so 5.0.12 satisfies the existing range: the fix is one line of `bun.lock`, with no
  manifest change and no `overrides` entry. Suite unchanged at 357 files / 8196 tests, all passing
  before and after.

- `source-map-js` moves from 1.2.1 to 1.2.2 in `bun.lock`. One HIGH advisory applies to 1.2.1:
  GHSA-68fv-2mgg-jv7q (denial of service of the event loop through indexed source-map section
  offsets, affected range `>=1.0.0 <1.2.2`, first patched version 1.2.2). The
  `bun audit --audit-level=high` step in CI failed the scheduled TypeScript run on `master` at the
  Ubuntu / Node 22 leg while 1.2.1 was locked, and the steps after the audit were skipped on that
  leg. It now reports no vulnerabilities across 261 packages.
- The package is a transitive DEVELOPMENT dependency only, through `@vitest/coverage-v8` > `magicast`
  and through `vite` > `postcss` (`vitest` takes `vite` as a peer). It is not part of any published
  artifact. The parents accept `^1.2.1`, so 1.2.2 satisfies the existing ranges: the fix is one line
  of `bun.lock`, with no manifest change and no `overrides` entry. The lockfile hash equals the registry
  hash, and the four `tools/*` lockfiles audit clean. On a fresh install the audit reports no
  vulnerabilities and `bun install --frozen-lockfile` makes no change. Suite unchanged at 357 files /
  8196 tests, all passing.

### Added

- `SQLiteStorage.fullTextSearch` takes an optional `rank` flag. If `rank: false` is set, the query returns the
  matching names only. It does not compute `bm25()`. It does not sort. Every `score` is 0. The rows come
  back in storage order. The default is `true`, so existing callers see no change. If `limit` is at least
  the number of matches, the set equals the ranked set. If `limit` is below that number, rank does not choose
  the kept rows. `IGraphStorage.fullTextSearch` has the same optional flag. A backend that cannot skip ranking
  ignores the flag. `PostgreSQLStorage` is such a backend.

### Changed

- `BM25Search.search` no longer reloads the whole graph for each query. Outside `NODE_ENV=production`,
  `loadGraph()` returns a deep-frozen copy of every entity. That copy cost more than the search itself on a
  large corpus. The method now reads the corpus size from the storage cache. The method takes the candidate
  names from `fullTextSearch(query, { limit, rank: false })`. The method scores them from the in-memory index.
  The method resolves entities through `getEntityByName` for the returned hits only. It builds `matchedFields`
  for the returned hits only. Before, it built them for every candidate. Outside production each returned
  entity is still a frozen copy, so a caller cannot change the storage cache through a result.
- Results of `BM25Search.search` are unchanged on an index that holds no stale posting (see Fixed for the
  case that differs). Entity, score and `matchedFields` equal the earlier implementation on all 757 queries
  of a probe set against a 31,292-entity catalogue at limit 50, and on 60 of them also at limits 1, 10 and
  200, in both `NODE_ENV` modes (937 comparisons per mode, 0 differences).
- Time of `BM25Search.search` at limit 50 on that catalogue, 190 queries, each run on both builds with the order
  alternated. Median with the 25th to 75th percentile: 651 ms (435 to 974) before and 173 ms (108 to 348) after
  with `NODE_ENV=development`; 403 ms (274 to 651) before and 146 ms (90 to 263) after with
  `NODE_ENV=production`. Any value other than `production` gives the development behaviour. A scheduled
  Defender scan used about five cores during the run, so the absolute values are higher than on an idle
  machine. The two builds shared that load.
- `BM25Search.search` with a `limit` below 1 returns no results. A negative `limit` used to drop the last result
  instead of returning an empty list.

### Fixed

- **`BM25Search.search` returns the live matches when the full-text index holds a posting of a replaced
  row.** The entity upsert is `INSERT OR REPLACE`. The delete trigger of the external-content index does not
  fire for a replaced row. `recursive_triggers` is off, so the old row id stays in `entities_fts`. A ranked
  query that reads the name through the index hits that posting. SQLite throws `SQLITE_CORRUPT_VTAB`.
  `fullTextSearch` swallows the error, and the search returned no results. The unranked query joins to
  `entities` and skips the posting. The default ranked query of `fullTextSearch` is unchanged by this release
  and still has the fault. `compact()` clears the stale rows.
- **The Dependabot bun.lock workflow no longer leaves a PR BLOCKED.** GitHub holds the
  `pull_request` runs that the workflow's lockfile push triggers at `action_required`, and a
  `workflow_dispatch` run never reaches the PR's required checks. The workflow now approves the
  held runs on the commit that it pushed, in place of the dispatch step. `head_ref` now reaches
  the shell through `env:`, and only a Dependabot push cancels an in-flight run.

- **Removed the dead root `npm` Dependabot entry.** No dependency-update ecosystem works on a
  Bun-managed root right now: `bun` fails with "Unsupported bun.lock 'lockfileVersion' 2" and `npm`
  aborts during file fetching with "npm_and_yarn ecosystem cannot update bun.lock". Each error
  recommends the other. Measured fleet-wide 2026-10-01: 19 dead updater jobs. The entry was failing
  weekly and proposing nothing, so it was removed and the reason recorded in `dependabot.yml`.
  Security alerts are unaffected; automated remediation is what stops. `github-actions` updates
  continue.

### Fixed (stale `rebuild-native.mjs` copy under tools/migrate-from-jsonl-to-sqlite)

- `tools/migrate-from-jsonl-to-sqlite/scripts/rebuild-native.mjs` was the OLD, pre-fix copy of this
  repo's own `scripts/rebuild-native.mjs`: its `loads(pkg)` only did `require('better-sqlite3')`,
  which detects a MISSING module but not one that is PRESENT and broken - ABI-mismatched to the
  running Node, or failing at lazy load. better-sqlite3 compiles its native binding lazily, in the
  `Database` constructor, so requiring the JS wrapper alone never touches it. This copy is not dead
  code: `tools/migrate-from-jsonl-to-sqlite/package.json` has its own `postinstall`/`rebuild:native`
  scripts pointing at it, and the tool carries its own `better-sqlite3` dependency and
  `node_modules` separate from the repo root - so it is fixed in place, matching this repo's own
  already-fixed copy, rather than deleted.
- `loads()` now opens a `:memory:` database and runs `SELECT 1` before declaring success. Proven
  with a `Module._load` stub that returns a `Database` class whose constructor throws until a fake
  rebuild runs: the OLD `loads()` reported "loads" against that stub and exited 0 having detected
  nothing; the fixed version reports the failure, rebuilds, and verifies the reload
  (`tests/unit/tools-migrate-rebuild-native.test.ts`). Suite: 357 files / 8196 tests, all passing.

### Fixed (wave 2 step 8: numeric configuration validation)

- `ManagerContext` numeric environment variables are validated before use. The parser used `parseFloat`, which accepts a numeric prefix followed by text (`MEMORY_ENGINE_JACCARD_THRESHOLD='10abc'` became `10`) and accepts `Infinity`. It now uses `Number`, rejects a non-finite value, and rejects a value outside the range documented for that variable. A rejected value logs a warning and falls back to the documented default, so a misconfigured deployment degrades instead of failing at import.
- Ranges are applied to 30 call sites: 17 probability and weight knobs take `[0, 1]`; 8 count and interval knobs must be integers of at least 1; 7 rate and threshold knobs must be at least 0.

### Fixed (declared Node floor)

- `engines.node` was `>=18.0.0` and the package could never run there. The runtime dependencies
  require **22.12.0** — `commander@15` (`>=22.12.0`, the binding one), plus `better-sqlite3@13` and
  `chalk@6` (each `>=22`) independently. Note the floor is 22.12.0 and not a bare 22, so the
  obvious reading of the two `>=22` deps would still have been slightly wrong.
- This was never cosmetic. `better-sqlite3@13` is a native addon built against a Node 22+ ABI, so
  it genuinely fails on 18/20 — and npm only *warns* on `EBADENGINE` by default, so the install
  succeeds and the failure surfaces later, at runtime, in the consumer's application.
- The claim had never been exercised: the CI matrix is `node: [22, 24]`, so 18 and 20 are not
  tested and never were. A declared floor that no job runs is a guess with a version number on it.
- README updated to match.


### Fixed (wave 2 step 6: search eligibility)

- `RankedSearch.searchNodesRanked` no longer loses project-scoped results when a larger project shares the corpus. The `projectId` constraint now selects which entities are eligible to be scored, instead of filtering the already-truncated top-k list. IDF still comes from the whole tag/importance-filtered corpus, so scores are unchanged. Reproduced before the change: a query scoped to `project-b`, against 201 higher-scoring `project-a` documents, returned no results; it now returns the eligible document. A graph boost (`MEMORY_RANKED_GRAPH_BOOST`) still widens the scoring window, so the boost applies before the final truncation.
- Performance: the change scores fewer entities for a project-scoped query. The measured medians overlap run-to-run variance on the test machine, so no speedup figure is claimed.

### Documentation

- The `Key Statistics` section of `ARCHITECTURE.md` and the figure lines in `COMPONENTS.md`, `DATAFLOW.md` and `OVERVIEW.md` state the current `tools/create-dependency-graph` figures: 292 `src/` files, 103,641 lines, 2,030 exports, and 374 test files with 281 of 292 source files covered by a direct-import test. The heading no longer says `(Unreleased)`. The intro names the two files that supply the figures and the two commands that regenerate them (`bun run tools:deps`, `bun run tools:deps:full`). The dated regeneration history and the "from 39 pre-optimization" remark leave the section. The `utils/` row of Module Distribution reads 35 files, as in `dependency-summary.compact.json`, and the 12 rows sum to 292. No Verification value changes: the gate reads only the Verification tables.
- 62 `@throws {Type}` tags in 18 source files become `@throws Type`, so that each file uses one doc-comment dialect (code-docs rule M5). Two tags also name the error that the code throws: `RelationManager.invalidateRelation` names `RelationNotFoundError` (was `Error`), and `GovernanceTransaction.createEntity` names `GovernanceError` (was `KnowledgeGraphError`). The change touches comments only: the compiled output without comments is identical for all 18 files. `repo-tools docs check src` passes (1326 of 1326 exported symbols, 0 MUST issues).
- The architecture-docs gate (`repo_map.py check . --docs docs/architecture`) passes. Each Verification table now uses only `repo_map` metric names, with values from a whole-repository parse. Figures from `tools:deps` (`src/` scope) move to a list below each table and name their source. The generated reports are regenerated with `bun run tools:deps:full` (371 test files; 281 of 292 source files have a direct-import test).
- The code-docs gate (`code_docs.py check src`) passes: 1326 of 1326 exported symbols have a doc comment. 255 issues are fixed: missing comments, comments without a summary line, and `@param` names that do not match the signature.
- Three source files change so that the code-docs parser can read them, with no runtime change. `CueTagContentGraph.ts` writes its NUL separator as the `'\u0000'` escape, not a raw byte. `ManagerContext.queryNaturalLanguage` and `SearchManager.getSearchCostEstimates` use named type imports in place of inline `import()` types.
- The Verification tables in six architecture documents (`AGENT_MEMORY.md`, `API.md`, `ARCHITECTURE.md`, `COMPONENTS.md`, `DATAFLOW.md`, `OVERVIEW.md`) carry the values of the current whole-repository parse again: `totalSourceFiles` 697, `totalLinesOfCode` 237161, `totalTypeOnlyImports` 737, `reachableFiles` 291, `dormantFiles` 1 and `typeOnlyCircularDeps` 24. `repo-tools check . --docs=docs/architecture` exits 0 (30 claims in 6 documents). Only the values change: the prose, the column names and the generated reports stay as they were.
- The Verification sections of the six architecture documents and the comment in `tools/create-dependency-graph/create-dependency-graph.ts` name `repo-tools` as the tool that writes and checks the values: `repo-tools map . --out=<dir>` regenerates them and `repo-tools check . --docs=docs/architecture` checks them. The Source cell of each of the 30 claim rows reads `repo-tools map`, not `repo_map.py`, because the rows hold whole-repository figures (697 files, 237161 lines) and not the `src/` figures of `dependency-graph.json`. No Claim or Value cell changes. In the TypeScript file only comment text changes, with the same line count, so the compiled output is identical and no Verification value moves.

## [4.2.0] - 2026-09-15

### Fixed (wave 1 step 4: transaction isolation and persistence)

- Concurrent `BatchTransaction.execute` / `ctx.batch` and `TransactionManager.commit` calls no longer lose acknowledged updates. Both now hold the storage write lock (`graphMutex`) from the graph load until the save or rollback ends. Measured: 100 concurrent batches kept 1 of 100 updates on master and 100 of 100 on this change; batch throughput is unchanged within run-to-run noise.
- `AsyncMutex` release functions are idempotent. `acquire({ signal })` cancels a queued request, which then never runs. `BatchOptions.signal` exposes this for batches.
- `durableWriteFile` never truncates the live file. Windows `EPERM`/`EBUSY`/`EACCES` renames are retried with backoff, then fail with `DurableReplaceError`; the previous file stays intact and the synced new content stays in the newest tmp file. `FileSegmentStorage` had the same truncating fallback and now uses the shared helper.
- `durableWriteFile` and segment commits fsync the parent directory after the rename. Platforms that report `EISDIR`, `EPERM` or `EINVAL` skip this step.
- Segment storage keeps corrupt recovery manifests as `_manifest.json.corrupt-<ms>` for diagnosis. A failed segment rename now throws `SegmentCommitIncompleteError` and keeps the manifest and tmps, so the commit completes on the next load or save. Before, the remaining tmps were deleted and the store could load a torn mix of old and new segments.
- `TransactionManager` rollback restores the exact pre-commit state. It no longer rewrites the file through the backup restore path when nothing was saved.
- `PostgreSQLStorage.saveGraph` runs the truncate and re-insert in one database transaction.

### Documentation

- JSONL storage is single-process: an in-process lock cannot coordinate a second process. Stated in the README, the configuration guide, the API reference and the `GraphStorage.graphMutex` JSDoc.

### CI

- The Node runtime smoke now fails when its deadline expires. Before, a hung import printed PASS and exited 0. The smoke is now `scripts/node-runtime-smoke.mjs`: it loads `dist/index.cjs` and `dist/sqlite.cjs`, opens an in-memory SQLite database, and executes statements. `SMOKE_SIMULATE_HANG=1` proves the failure path.
- The graph census check is now source-backed. CI installs the graph tool's locked dependencies, runs `bun run tools:check-census` against the committed inventory, regenerates the reports from `src` for the duplicate-symbol gate, and fails if the regenerated `file-inventory.json` differs from the committed one. Before, the gate read a committed report with `--no-regen`, and that report was stale (3 test files missing).
- Regenerate `docs/architecture` reports from current source (676 files: 291 src, 369 tests).

### Benchmarks

- Add a step-1 baseline record: `benchmarks/baseline-bench.mjs`, `benchmarks/baseline.config.json` and one labelled result file under `benchmarks/results/`. The harness measures the built `dist` output: cold import time, RSS, event-loop delay, search latency (first call and warm), write throughput and bytes written, and lock wait. It embeds the `review-bench.ts` CPU cases. Run it with `bun run bench:baseline`. The default test run does not execute it.

### Tests

- The FileSegmentStorage symlink-recovery test now probes symlink support once. Where the environment denies symlink creation (for example Windows without Developer Mode, EPERM), the test skips and its name shows the reason. Where symlinks work, the confinement assertion runs unchanged.

### Security

- **REST tenancy: API keys scoped to projects.** `APIKeyStore.issue({ projectIds })` records the projects a key may access; `load()` validates the list (at most 1000 non-empty ids of at most 256 characters). The `RestRouter.withDefaults` routes filter `GET /entities` and `GET /search` by those projects before pagination, so totals and cursors reveal no other records. A direct `GET` or `DELETE /entities/:name` outside the key's projects returns the same 404 as a missing entity. `POST /entities` with a scoped key must name an allowed `projectId` (403) and gets 409 for an existing name. Entities without a `projectId` are hidden from scoped keys. Scoped keys need `entities:read` for `GET` under the default scope mapping. Keys without `projectIds` and the explicit `allowUnauthenticated` opt-in keep full access.
- **REST request budgets.** With `auth` set, a default pre-authentication limiter (60 failures per client address, 1 per second refill) returns 429 to invalid keys from an address whose budget is empty; only failed authentications consume it, and no body is read for them. `RestRouterOptions.rateLimiter` adds an optional per-key limiter. `serve()` ends a slow JSON body with 408 after `bodyTimeoutMs` (default 10 s). `dispatch()` applies `maxBodyBytes` itself. `RestRouterOptions.limits` bounds the search query length, name length, observation count and observation length.
- **RateLimiter memory bounds.** Buckets expire after `bucketTtlMs` idle time and at most `maxBuckets` (default 10 000) exist, with least-recently-used eviction. New `peek()` checks a bucket without consuming a token. State is per process.
- **Default-open keys are visible.** A key without `projectIds` can access ALL projects. When a `RestRouter` with `auth` starts, it logs one warning per process with the number of unscoped, non-revoked keys (for example `3 API keys have no projectIds and can access all projects`). The warning contains no key material. New `APIKeyStore.unscopedKeyCount()` and `ApiKeyAuthMiddleware.unscopedKeyCount()`. ADR-012 in `docs/development/ARCHITECTURE_DECISIONS.md` records the tenancy model and a proposal (needs owner approval) to require explicit `projectIds` in the next major version.
- **Review hardening.** The failure budget no longer blocks valid keys: a valid key from an exhausted address still passes, and requests without `clientAddress` skip the budget. IPv6 clients share one bucket per /64. IPv4-mapped IPv6 spellings share the IPv4 bucket, and invalid addresses share one bucket. A scoped `DELETE` returns 409 when a relation (read through the relation index) connects the entity to an existing entity the key cannot see. A scoped search with at most 8 projects runs once per project, so the search result cap is not consumed by other tenants' matches; above 8 it runs one search and filters. A scoped create that a concurrent create pre-empts returns 409.
- **Copilot review fixes.** `RateLimiter.peek()` no longer refreshes a bucket, so expiry order stays consistent. `APIKeyStore` rejects sparse `projectIds` arrays. `bodyTimeoutMs` must be at most 2 147 483 647 ms (the Node timer range). The default `limits` match the entity schema (name 500, `entityType` 100 as the new `maxEntityTypeLength`, observation 5000 characters), empty or whitespace-only fields return 400, a `ValidationError` from `createEntities` returns `400 Invalid entity` instead of 500, and `GET`/`DELETE /entities/:name` bound the path name.
- **REST 4xx bodies use fixed messages.** A thrown error with a 4xx status now returns a fixed message for the status (for example `Unprocessable Entity`) instead of the error text. Unknown routes return `Not Found` without echoing the path. Router-raised input errors keep their fixed messages.
### Fixed

- **Search cache isolation across storages.** `BasicSearch` cache keys (`searchNodes`, `searchByDateRange`) now include a unique per-storage id (`getCacheOwnerId`). Before this fix, two stores searched with the same query both returned the results of the first store.
- **Per-storage generation counters.** `bumpEntityGeneration(owner?)` and `bumpRelationGeneration(owner?)` take the storage instance. A write to storage A no longer invalidates the cached results of storage B. A call with no owner still invalidates all entries.
- **Cached search results can no longer be poisoned.** `SearchCache` stores a deep copy and returns a deep copy on every hit. `BasicSearch` also returns a copy on a cache miss, so a caller that edits a result does not change later hits or the live storage entities.
- **Mutation copies are fully independent.** `getGraphForMutation()` (JSONL, SQLite and PostgreSQL) and the JSONL `renameEntity` rollback copy now deep-copy every nested record. Before this fix, an edit to a nested field such as relation `metadata` or entity `observationMeta` on a mutation copy changed the live cache without a save.

### Changed

- **`loadGraph()` ownership contract.** The result is a read-only borrowed view. In production it is still the live cache, with no copy. When `NODE_ENV` is not `production`, it is a deep-frozen copy, so code that mutates the result throws a `TypeError`. The contract is documented on `IGraphStorage` and on each storage. Code that edits a `loadGraph()` result, or an entity that a manager returns from it (for example `EntityManager.getEntity`), must copy the data first. Consequences outside production: repeated calls no longer return the same object, a test spy cannot attach to the frozen arrays, and each call costs a copy plus a freeze (16-24 ms median at 10k entities and 20k relations). Benchmarks therefore measure this copying path unless they run with `NODE_ENV=production`. `cachedGraph` is unchanged: it is the live cache in every environment, and its JSDoc now says so.
- **Search cache entries no longer keep a storage alive.** An entry keeps its owner's generation counters, not the storage instance.
- **New exports** in `utils`: `deepCopyPlain`, `deepFreeze`, `borrowGraphView` and `isReadViewGuardEnabled`.

### Documentation

- Add a source dependency inventory and a ten-step plan for speed, stability, and security in docs/analysis.

## [4.1.0] - 2026-09-13

### Added

- **Procedural Graph** — `await ctx.createProceduralGraph(config)` async factory (`Promise<ProceduralGraphManager>`) for validated create/import, frozen-revision sessions with guidance, offline `evolve` with caller-supplied rollout/evaluate/refiner/tokenizer callbacks, and a one-way `procedureToGraphInput` adapter. JSONL / SQLite / in-memory backings; default sidecar `<basename>-procedural-graph.jsonl`. `@experimental`.
- **Procedural Graph post-build hardening** (review against the feature plan):
  - `ProceduralGraphManager.stats(graphId)` — operational snapshot (head identity, graph size, revision / rejection counts, last validation fingerprint) with no prompt or trace bodies (feature plan §14).
  - `PGEvolutionOptions.maxWallClockMs` — wall-clock budget for a whole `evolve` run (§8.6); stops with `stoppedBecause: 'wall-clock-exhausted'`.
  - `PGEvolutionStopReason` now distinguishes `'not-found'` (missing graph / revision) and `'policy-denied'` from `'conflict'` / `'aborted'`.
  - A throwing `rollout` no longer escapes `evolve()`: under `taskFailurePolicy: 'fail-round'` the round is recorded as `evaluation-error` with a `rollout-failed` diagnostic and skipped; under `'score-zero'` the task contributes an empty, zero-scored trajectory.
  - `PGRejectionRecord.graphId` — rejections are attributed explicitly; the previous fallback (resolve by retained revision id, else the alphabetically first graph) only applies to legacy records.
  - `parseSnapshot` / `importGraph` / `createGraph` return `missing-attribute` warnings when an imported edge omits `condition` / `guidance` / `pitfalls` (normalized to `null`, PG-02).
  - `completeWithBudget` reports `truncated: true` when output was cut at `maxOutputChars`; a refiner parse failure on truncated output carries an `output-truncated` diagnostic first.
  - Guidance and refiner prompts get a trailing untrusted-data handling note (`DATA_HANDLING_NOTE`) outside `paperCompatible` mode; paper-compatible prompts stay byte-identical to Appendix B.5.
  - `createProceduralGraphBacking` applies the same path-traversal check as `ManagerContext` to JSONL / SQLite paths.
  - `ManagerContext.close()` logs and swallows a rejected `ProceduralGraphManager.dispose()` instead of leaking an unhandled rejection.
  - `ManagerContextOptions.storageType` is honoured: it selects the backend when `MEMORY_STORAGE_TYPE` is unset (the option was previously declared but ignored; the env var keeps its documented precedence).
  - The SQLite procedural-graph backing applies `MEMORY_SQLITE_SYNCHRONOUS` like the primary backend (`resolveSQLiteSynchronousMode()` exported from `SQLiteStorage`).
  - Legacy rejection records without `graphId` resolve to the only graph or fail loudly; they are never filed under the alphabetically first of several graphs.
  - `localizeForGuidance()` exported; `ProceduralGraphSession` reuses it instead of a private copy of the locate/extract logic.

### Fixed

- **The leak-heuristic guard measures the algorithm, not the machine.** `hardening.test.ts` asserted `elapsed < 2000 ms` for a 400 KB trajectory scan; it passed in isolation and failed at 2058 ms under full-suite contention — a 3% miss that says nothing about the code. It now scans 1x and 20x the data on the same box and asserts the ratio stays under 60x (measured: 16x, i.e. linear; a quadratic regression would be ~400x), so contention scales both measurements together and cannot produce a false red.
- **`AsyncMutex` timeout now bounds one critical section, not the whole drain.** The deadline was armed when a waiter ENQUEUED, so its budget had to cover every predecessor as well as itself — the effective per-operation budget was `timeoutMs / queueDepth`. That contradicted the class's own defaults: at `maxQueueLength` 1000 a full queue allowed 30 ms per operation. Measured per-op cost is flat (~5 ms at depths 10–200), so the lock was never degrading; a slow CI runner was simply timing out on work that was progressing. The deadline now starts when a waiter reaches the HEAD of the queue, so it reports a stalled holder rather than a deep queue. Fixes the `known-issue-fixes.test.ts` flake on windows/node-24 under full-suite load (`AsyncMutex acquire timeout (30000ms)` at depth 100).
- **Segmented storage no longer writes empty segment files.** `saveAll` materialised every segment, so saving a single entity at the 1024-segment cap wrote 1024 files — 1023 of them empty — costing ~7.6 s per save. `loadSegment` already maps `ENOENT` onto an empty segment, so an absent file and an empty file describe the same graph. An empty segment whose file already exists is still written, to truncate it; skipping that would resurrect deleted entities. `segments-review-fixes.test.ts` drops from 17.7 s to 5.1 s and no longer needs its 120 s per-test override.

- **Disk-tier concurrency:** serialize warm/cold shard operations to prevent simultaneous first-use writes and reloads from losing entries; preserve eviction order on failed deletion.
- **Authorization and REST security:** isolate API-key authorization snapshots, validate restored credentials and expiry, limit JSON request bodies to a configurable 1 MiB by default, authenticate before buffering, return 400/413 for invalid input, and redact internal server errors.
- **Persistence and native startup:** complete partial writes across durable graph/segment paths; verify `better-sqlite3` by opening/querying/closing a database rather than loading only its JavaScript wrapper.
- **Fuzzy correctness:** workers now match entity types and misspelled observation words consistently with the main-thread matcher; tag cache keys preserve caller arrays and distinguish comma-containing tags.

- **Zero lint warnings.** Cleared all 55 pre-existing `oxlint` warnings across `src/`: unused catch bindings, template literals over `unknown`/`never` values (now stringified explicitly), `[object Object]` risks in `PostgreSQLStorage.rowToEntity`, `errorSuggestions`, and `validateNonEmpty` (typed column/value helpers), redundant union constituents (`ContextProfileManager`, `LLMQueryPlanner`, `SchemaValidator`, the CLI `decision` command), a `this` alias in `DistillationPipeline`, a mixed sync/async `Promise.all` in `SummarizationService`, an unbound `similarity` method in `ReconstructiveMemory`, dead destructuring defaults in `ContextWindowManager`, and useless regex escapes / control-character regexes in `ContextWindowManager` and `IOManager`. No behavior change intended; the full suite is unchanged.
- **Claude Code on the web can run lint and tests again.** New `SessionStart` hook (`.claude/hooks/session-start.sh`, registered in `.claude/settings.json`) provisions the Bun version pinned in `package.json` `packageManager` via npm and runs `bun install --frozen-lockfile`; the web container's bundled Bun predates the `bun.lock` format. Runs only when `CLAUDE_CODE_REMOTE=true`.
- **`CLAUDE.md`** now describes the real lint toolchain (`oxlint` plus the two project rules) instead of the removed ESLint 9 config.


- **Several storage-backed manager and CLI paths did not ensure storage was loaded first.**
  `EntityManager`, `ProjectContextManager`, and the `decision` / `exclusion` / `heuristic` /
  `projectContext` / `toolAffordance` CLI commands now await `ensureLoaded()` before querying
  storage or performing storage-backed decision mutations, preventing empty or stale behavior on
  a cold `ManagerContext`.
  Found by the coverage work in the same change — the tests are what exposed it.


- **`master` was red on all six CI legs: the Node runtime smoke ran BEFORE the build.** The step
  added in d5c64da imports `./dist/index.cjs`, but it was placed above `Build`, so the artifact it
  loads did not exist yet -- every leg failed with `Cannot find module .../dist/index.cjs`, which
  reads like a packaging or exports defect rather than a step-ordering one. Moved below `Build`,
  with a comment recording why the order is load-bearing.
  The check itself is correct and worth keeping: `package.json` declares `main` and
  `exports.require` as `./dist/index.cjs`, and the rest of CI runs under Bun, so without this step
  nothing ever loads the shipped CJS artifact under Node. Verified by running the step's exact
  command against a real local build: "PASS: loaded cleanly under Node".

### Changed

- **Search and policy performance:** share bounded Levenshtein matching across workers and main-thread search; flatten authorization context once and choose policy outcomes in one pass. See [review measurements and compatibility notes](docs/development/REVIEW-2026-09-12.md) and `benchmarks/review-bench.ts`.

- **Procedural Graph performance.** JSONL backing persistence is now append-only (`durableAppendFile`; O(delta) per write instead of re-serializing the whole state) with self-healing: a torn trailing line is compacted at `open()` and a failed append forces a full atomic re-publication on the next write. SQLite backing caches prepared statements per connection and indexes `pg_rejections(graph_id, recorded_at)`, `pg_rounds(graph_id)`, and `pg_revisions(graph_id, created_at)`. `findCycleClosingEdges` is iterative (no recursion-depth limit). Candidate preparation, cycle repair, and validation no longer re-clone and re-hash already-immutable graphs; `ProceduralGraphSession` pins the graph by reference. The PG-11 trajectory-leak heuristic indexes the trajectory block once with a rolling hash (was O(|field| × |block|) per field). `parseEditSet` runs one Zod pass per edge instead of two.

- **Hand-written architecture docs aligned to the 2026-09-10 census.**
  `OVERVIEW.md`, `ARCHITECTURE.md`, `COMPONENTS.md`, `DATAFLOW.md`, and
  `API.md` now use 291 source files / 100,890 LOC / 1,960 exports, document
  Procedural Graph (`await ctx.createProceduralGraph`, evolve deps include
  `tokenizer`), and cite `bun run tools:deps` instead of `npx tsx` / `repo_map.py`.

- **Regenerated `docs/architecture/` dependency reports** via
  `create-dependency-graph.ts --include-tests` after Procedural Graph landed
  (291 source files, 361 tests, 96.2% direct-import coverage, 0 dormant files).

- **README documents the Bun toolchain.** Consumer install is `bun add` and
  the CLI one-liner is `bunx --package @danielsimonjr/memoryjs memory --help`.
  Repo tool wrappers are `bun run tools:deps` / `bun run audit:plans`; direct
  tool entrypoints remain `node tools/…` (Node shebang + Usage). npm registry
  badges and URLs stay; Node remains the published production runtime
  (`engines.node` >= 18). TypeScript badge/requirements now say 7.0+ to match
  `typescript: ^7.0.2`.

- **TypeScript raised to `^7.0.2`.** The build blocker was removed in the previous
  entry; this removes the lint blocker. ESLint cannot run on TS 7, and two of this
  repo's rules could not move to oxlint -- so they were REIMPLEMENTED rather than
  dropped, because both guard documented failure classes.

  - `scripts/lint-rules.mjs` implements the `src/types` leaf-layer rule (S10) and
    `no-unused-updateentity-return` against a real AST. The leaf-layer rule covers
    BOTH halves of the old config: static imports AND inline `import('...')` type
    annotations -- the second being the escape hatch behind 37+ type-only cycles,
    invisible to any import-only check because it sits in a type position.
  - `oxlint --type-aware` carries the other three rules at their original severities,
    including `no-floating-promises` (type-aware, via tsgolint) and `no-console` with
    the CLI/logger exemptions intact.

  **The rule tests came with them.** `tests/unit/eslint/` used ESLint's `RuleTester`
  and would have died with the plugin, taking its 15 cases with it. They now live in
  `tests/unit/lint-rules/` driving the new functions directly -- every original valid
  and invalid case preserved, plus coverage for the inline-`import()` form.

  **On the standing rule to prefer what TypeScript or Bun already provide:** neither
  can do this, and it was measured rather than assumed.
  `Bun.Transpiler.scanImports` sees a runtime import but returns `[]` for both
  `import type` and `import('...')` type positions -- exactly the constructs rule 1
  exists to catch -- and Bun exposes no AST, so rule 2's question ("is this call's
  return value used?") is unanswerable there. TypeScript 7 does not ship its
  programmatic Compiler API. `oxc-parser` is the same engine oxlint already runs here.


- **Declaration files are now emitted by `tsc`, not by tsup.** `tsup.config.ts` sets
  `dts: false`; `scripts/emit-dts.mjs` runs `tsc --emitDeclarationOnly` and produces
  the `.d.cts` half; `scripts/check-exports.mjs` verifies every file named by the
  `exports` map exists. Same published layout, no behaviour change -- verified by a
  real consumer typechecking against the built package under BOTH `import` and
  `require` resolution.

  **Why: this removes the repo's TypeScript 7 build blocker.** tsup generates
  declarations through `rollup-plugin-dts`, which needs TypeScript's programmatic
  Compiler API -- TS 7.0 does not ship it (expected in 7.1), so `dts: true` crashes
  with `useCaseSensitiveFileNames`. tsup's BUNDLING is esbuild and unaffected. The
  new pipeline is TypeScript-version-agnostic and was verified on both 5.7.2 and
  7.0.2.

  **Three defects were found while building it, each by a check rather than by luck:**
  - A plain `.d.ts` -> `.d.cts` copy is WRONG. The declarations reference siblings as
    `from './core/index.js'`; inside a `.d.cts` TypeScript reads that as requiring an
    ES module and rejects it with TS1479. The copies existed, passed a file-existence
    check, and gave a CommonJS consumer zero types. Relative specifiers are rewritten
    `.js` -> `.cjs`.
  - The first rewrite missed bare side-effect imports (`import './x.js';` -- no
    `from`, no parentheses), leaving exactly one file broken.
  - The self-check originally reused the rewrite's own regex, so it was blind to
    precisely what the rewriter could not see. It is now syntax-agnostic: any
    relative `.js` specifier surviving into a `.d.cts` fails the build.

  TypeScript stays at `^5.7.2` for now: the remaining TS 7 blocker here is `lint`.
  `typescript-eslint` cannot run on TS 7, and this repo's ESLint config carries two
  things oxlint 1.82 cannot yet take -- `no-restricted-syntax` (unimplemented) and
  the project-local `memoryjs/no-unused-updateentity-return` (JS plugin paths are
  rejected by its config parser). Those guards are load-bearing, so they are not
  being dropped to make a version number move.


- **Bun pinned to 1.4.2** in `packageManager`, `engines.bun` and the CI workflow, and
  `tsconfig.json` now declares `"types": ["node"]` explicitly.

- **TypeScript stays at `^5.7.2`: TypeScript 7 is BLOCKED here by `tsup`.** TS 7.0
  shipped without the stable programmatic Compiler API (due in 7.1), so
  `rollup-plugin-dts` -- which tsup uses to emit declarations -- crashes with
  `TypeError: Cannot read properties of undefined (reading 'useCaseSensitiveFileNames')`.
  Upstream: tsup issues #1405 and #1408. Measured here from CLEAN installs, because a
  polluted `node_modules` made the same build fail on TS 5 too and briefly looked like
  a pre-existing breakage: clean install + TS 5.7.2 builds, clean install + TS 7.0.2
  fails. Revisit when TS 7.1 lands.


- **Docs and scripts finish the Bun toolchain migration.** CI already installed and
  ran via Bun (`bun.lock` authoritative; Node remains the shipped runtime). Root
  `package.json` now declares `packageManager: bun@1.4.0`, `prepublishOnly` uses
  `bun run`, and contributor docs / Claude agent commands no longer tell people to
  `npm install` a lockfile that does not exist.

### Noted

- **AsyncMutex measured: linear, not degrading — but its two defaults contradict each other.**
  The windows/node-24 flake filed earlier was blocked on "does the mutex degrade non-linearly
  under load?". Measured on the real `addObservations` workload: per-op is **flat at ~5 ms**
  and total is **linear** in queue depth (10 -> 55 ms, 100 -> 506 ms, 200 -> 841 ms). So no
  degradation, and the CI run that hit the 30 s ceiling at depth 100 was on a runner roughly
  **59x slower** than this machine — contention, not a lock defect.

  The measurement did surface a genuine design contradiction. The timeout starts at ENQUEUE
  rather than on reaching the head of the queue, so the tail waiter's 30 s has to cover the
  whole drain — confirmed, `worst-acquire == total` at every depth. The effective budget is
  `30 s / N`, and with the class's own `maxQueueLength = 1000` a full queue permits just
  **30 ms per operation**. At 5 ms that holds; under CI's slowdown it does not, and depth 100
  is almost exactly the breaking point — which is why the depth-100 test is the one that fails.

  Recommended: start the deadline when a waiter reaches the HEAD of the queue, so the timeout
  bounds one critical section rather than every predecessor. That is a semantics change, so it
  is filed for the owner rather than applied.

- **Flaky windows/node-24 timeout filed, deliberately not "fixed".** The nightly run
  34094099357 failed `ci (windows-latest, 24)` on two concurrency tests in
  `known-issue-fixes.test.ts` — an `AsyncMutex acquire timeout (30000ms)` and a 30 s test
  timeout — while the other five legs passed. The same commit `2a6fe6ea` had gone green twice
  before on identical code, and the file passes 3/3 locally on Windows with node v24.19.0, so
  it only fails inside the full 321-file suite. That points at contention, not logic. Filed in
  `todo.md` with the reasoning that widening the 30 s budget would bury the real question —
  whether 100 serialized acquisitions should approach 30 s at all, or whether the mutex
  degrades non-linearly under load. Needs a measurement of acquisition time vs. queue depth.

## 2026-09-03 - CI now exercises the NODE runtime, not just Bun

- Every CI step ran through `bun run` while `setup-node` was installed and never invoked, so
  the production runtime was never exercised. Bun is the dev toolchain; Node is what ships.
- Added a Node smoke step importing the shipped entry (`./dist/index.cjs`) under Node; fails on a throw, a
  syntax error, or an unresolvable import. A server that self-starts on import passes after 5s.
- **Proven failure-capable before adoption** (on librarian-mcp): corrupt artifact -> exit 1,
  missing dependency -> exit 1, good artifact -> exit 0. The missing-dependency case is the
  class that forced six repos to revert during the Bun migration.
- Smoke run locally against this repo's own artifact before the step was added.

## [4.0.0] - 2026-09-03

### Changed — BREAKING

- **`RestRouter.withDefaults(ctx)` now THROWS unless authentication is configured.** Mounting the
  default routes without an `auth` handler previously succeeded silently, leaving the REST surface
  unauthenticated by default. It now requires an explicit `allowUnauthenticated: true` opt-in.
  Fail-closed rather than fail-open.
  **Migration:** callers relying on the old behaviour must pass `allowUnauthenticated: true`
  (local-only dev listeners) or supply `auth`. This is a breaking change for any consumer calling
  `withDefaults` without auth, and should carry a major bump at release.

### Security

- **Prototype-pollution guard on JSONL ingestion.** `GraphStorage` and `FileSegmentStorage` now
  reject parsed lines that are `null`, arrays, or non-objects, and route the rest through
  `sanitizeObject` before use. A crafted JSONL line could previously reach object construction
  unfiltered.
- **Path validation before CLI writes.** `decision --out` now resolves and validates the target with
  `validateFilePath` before `writeFileSync`, closing an arbitrary-write path.
- **Dynamic `new Function()` serialization removed** from `taskScheduler`; the doc comment no longer
  describes a mechanism the code has stopped using. Runtime validation still rejects non-function
  task inputs.

## [3.4.0] - 2026-08-29

### Fixed

- **Removed a duplicate, empty `## [Unreleased]` heading.** Two existed: the live one at the top and
  an empty one immediately above `## [3.3.2]`. An entry filed under the lower heading would sit
  below a released version and read as part of history rather than as pending work — invisible in
  exactly the place a reader looks for what is coming. Pre-existing, not introduced by a recent
  edit (verified: two headings before and after `541d42d`). Surfaced by a Copilot-authored commit
  on PR #113; extracted and applied directly, since that PR is stale and conflicted.

- **Auto-merged Dependabot commits could land on the default branch with no CI run.** The
  auto-merge workflow merges with `GITHUB_TOKEN`, and GitHub's recursion guard suppresses workflow
  triggers for pushes made with that token, so `on: push` never fires for those commits. Measured
  across this repo's recent history before changing anything. The merge gate itself holds — branch
  protection requires the checks, and auto-merge cannot merge until they pass on the pull request —
  so what is lost is post-merge telemetry: the default branch's own history goes dark for every
  auto-merged bump. CI now also runs on a nightly `schedule` (07:00 UTC) and on `workflow_dispatch`,
  so the branch is exercised regardless of who pushed it and a gap can be backfilled on the spot.
  Chosen over granting the auto-merge workflow a PAT, which would restore the trigger but widens
  that token's blast radius to close a telemetry hole rather than a gate hole. (45718fd)

### Added

- **`createObservableDataModelFromGraph({ onWrite })` / `adapter.write()`.**
  React `DataProvider` still cannot mutate the graph (`set()` / `delete()`
  throw `ReadOnlyMemoryGraphDataError`). Orchestrators (Neural Computer's
  LLM handler) pass `onWrite` and call `adapter.write(path, value)`, which
  is async so it can await `withTransaction`. This is a seam, not a graph
  mutation DSL — the host maps `{path, value}` onto entity/relation APIs.
- **Dependabot auto-merge workflow.** Queues `--auto --squash` for patch and minor
  updates, which merges only after branch protection is satisfied; a major update is
  labelled and commented instead, never queued. The comment asks the two questions a
  green build cannot answer: whether the new version raises its Node `engines` floor
  above this package's own, and whether the bump is a runtime dependency or dev-only.

### Changed

- **CI now runs a matrix: ubuntu / windows / macOS x Node 22 / 24.** It previously ran
  one leg, ubuntu on Node 22. This package builds a NATIVE module (better-sqlite3 via
  `scripts/rebuild-native.mjs`), and a broken native binding on Windows or macOS is
  invisible to a single-OS run. Sibling repos already gate this way.
- The dependency audits run on one leg only. Six identical audits turn a registry
  hiccup into six red jobs and prove nothing the first run did not.
- Added `concurrency` with `cancel-in-progress`, so a re-push supersedes its own
  in-flight run rather than queueing a second full matrix behind it.


## [3.3.2] - 2026-08-25

### Fixed — 3.3.1 broke installs for every consumer

- **`postinstall` referenced a file the package did not ship.** 3.3.1 added
  `postinstall: node scripts/rebuild-native.mjs`, but `files` listed only
  `dist`, `README.md` and `LICENSE`. The script was therefore absent from the
  published tarball, and every `npm install` of 3.3.1 as a dependency died with
  `Cannot find module .../scripts/rebuild-native.mjs`. 3.3.0 was unaffected: it
  had no `postinstall` at all.
- `files` now includes `scripts`, verified with `npm pack --dry-run` against the
  actual tarball rather than inferred from the field.
- Found the way it should be found: by installing the published package into a
  real consumer, not by re-reading the source that looked correct.

**Upgrade from 3.3.1.** No `postinstall` hardening was added on purpose — wrapping
it in shell operators is precisely the cmd.exe failure `rebuild-native.mjs` exists
to fix.

## [3.3.1] - 2026-08-25

### Fixed

- **The native-addon rebuild on install is portable and now proves itself.** `postinstall`
  runs `scripts/rebuild-native.mjs`; it previously assumed a layout that does not hold on
  every installer, and it reported success without ever loading the addon it had just
  built. It is now portable across install layouts and load-tests the result, so a rebuild
  that silently produced nothing fails loudly instead of surfacing later as
  *"Could not locate the bindings file"* at first query.
- **CI runs on Bun end to end.** Scripts and installs use Bun, the npm cache directive the
  migration invalidated is gone, and every job that runs Bun now installs it first — three
  separate ways the pipeline could go green without actually exercising what it claimed.
- **Architecture Verification claims refreshed.** 17 stale metrics across 6 documents; the
  drift gate is green again. Worth noting from the refresh: `typeOnlyCircularDeps` has grown
  6 -> 14, while orphaned files fell 3 -> 1 and dormant 5 -> 3.

## [3.3.0] - 2026-08-15

### Added — `node:sqlite` fallback driver

**The SQLite backend now works where the `better-sqlite3` native addon cannot be built.**

`better-sqlite3` obtains its binary from an `install` script
(`prebuild-install || node-gyp rebuild`), not from a prebuilt platform package. Any
installer that skips install scripts therefore leaves a `better-sqlite3` directory with
no `better_sqlite3.node` in it, and every call dies with *"Could not locate the bindings
file"*.

That is not hypothetical. The Claude Code plugin installer runs no install scripts, and
the deployed **memory-mcp plugin was completely unusable** because of it — its `.mcp.json`
pins `MEMORY_STORAGE_TYPE=sqlite`, so every tool call hit the missing addon. The contrast
with other native deps in the same tree is the tell: `@rolldown/binding-win32-x64-msvc`
and `lightningcss-win32-x64-msvc` ship their binary *inside* a platform-specific package,
so they install fine without scripts.

`loadDatabaseCtor` now prefers the native addon and falls back to Node's built-in
`node:sqlite` (Node 22.5+), which needs no addon and reads the same on-disk format. If
neither is available the **original** better-sqlite3 error is rethrown, because that error
names the missing bindings and is what a reader needs.

- New `src/core/nodeSqliteAdapter.ts` — a deliberately narrow `better-sqlite3`-shaped
  facade covering only what `SQLiteStorage` uses: `exec` / `prepare` (+ `run`/`get`/`all`)
  / `pragma` / `transaction` / `close`. It is a compatibility shim, not a
  reimplementation, and should not grow into one.
- `MEMORY_SQLITE_DRIVER=node` forces the fallback. That exists so the SQLite suite can run
  against **both** drivers — a fallback nothing exercises is a fallback that only appears
  to work.

**Equivalence is demonstrated, not asserted:** all **133 tests across the 8 existing
SQLite test files pass unmodified on both drivers**. The suite also caught a real gap in
the first draft — `pragma(source, { simple: true })` must return the first column of the
first row rather than the row array, which `SQLiteStorage` itself never uses but its tests
do. Full suite: 7,790 tests pass.

`sqlite-lazy-load.test.ts` now scrubs `MEMORY_SQLITE_DRIVER` from its child process env,
so the native lazy-load contract stays under test in both driver modes rather than failing
for a reason unrelated to the contract it protects.

**Nothing consumer-facing below this line.** The rest is repository hygiene and CI: `src/` is
byte-identical to `v3.2.0`, and the npm `files` field is `["dist","README.md","LICENSE"]`,
so the published package would not change. **No release is warranted** — publishing a
3.2.1 would ship an identical tarball under a new number and tell consumers something
changed when nothing did.

### Security — CI supply chain

- `.github/workflows/claude.yml` restricted to trusted actors; `typescript.yml` hardened
  (supply-chain checks). Neither ships in the package.

### Removed — machine-local agent config

- `.claude/settings.local.json` and its two `.bak-*` copies, plus
  `.mcp.json.bak-deepthinking-removal`. These were one developer's machine state committed
  to a shared repo; `.gitignore` now covers them.
- `docs/analysis/AUDIT_IN_PROGRESS.md` — a branch marker that read *"This branch contains
  focused security… fixes"*. It landed on `master` via #104, where "this branch" names
  nothing and the audit it described is complete (shipped in 3.2.0). A file whose own text
  is false on the branch it sits on is drift, not documentation; the substance is in the
  `[3.2.0]` entry below.

## [3.2.0] - 2026-08-11


### Security — harden storage, search, governance, and agent boundaries

Closes the findings from a full security + performance review of 3.1.0:

- **XSS:** `visualizeGraph()` escapes JSON for HTML script context and HTML-escapes the title.
- **Path confinement:** backup restore/delete use the validated path; segment recovery manifests only accept confined relative filenames under `segmentsDir`.
- **Governance:** import/ingest/archive/compress and observation/relation mutations honor EntityManager governance hooks when enabled.
- **Visibility / RBAC:** multi-agent privileged dumps are explicit; transfer/merge/conflict check ownership and visibility; corrupt RBAC revoke lines fail closed; unassigned agents deny by default; scope matching is delimiter-aware.
- **DoS:** linear wildcard matching (no `.*` ReDoS); fuzzy query/field caps + two-row Levenshtein; worker timeout no longer falls back to a full sync rescan; `maxTurnsPerSession` enforced.
- **Import/export:** CSV/GraphML validated like JSON; streaming/CLI CSV formula escaping; shared GraphML entity decoder (`&amp;` last).
- **Files:** sensitive writes use `0600`; atomic-write fallback only on known Windows rename errors; SQLite `foreign_keys` restored in `finally`.
- **Embeddings:** llama.cpp `baseUrl` restricted to loopback by default, with timeouts and sanitized errors.
- **LLM prompts:** untrusted content fenced as data-only in planner/distiller/reconstructor.
- **Integrity:** JSONL relation dedup uses collision-safe keys; CLI destructive numeric options require finite in-range values.

### Performance — adjacency, FTS, hybrid, and agent hot paths

- SQLite warm-cache relation lookups use O(1) adjacency maps (indexes were previously bypassed).
- Ranked/BM25/hybrid lexical search can use SQLite FTS5 candidates; hybrid skips zero-weight channels and runs per-layer early termination without re-running full hybrid.
- Graph BFS uses head-pointer queues; `findAllPaths` has path/expansion caps.
- MemoryEngine prefer indexed `contentHash` / session queries for dedup.
- Vector search uses bounded top-K; induced subgraph packaging uses adjacency indexes.
- Pattern/duplicate detection uses candidate budgets; context window metadata-prefilters before salience; TF-IDF maintains incremental DF; cache-pressure registration is wired; single-segment writes when only one segment changes.

### Fixed — budget the two remaining tests that would time out on a narrow machine

Follow-up to `0740654`, which raised the 1024-segment test's budget after it failed on a
12-core box at 30,614 ms against the 30,000 ms default. That fix was correct and
incomplete: it addressed the test that happened to fail, not the class.

Measured the whole suite per **test** (the budget is per test, not per file) with
`--reporter=verbose` on a 32-core machine, and compared against the one known 12-core data
point — 9,169 ms here, 30,614 ms there, a **3.3x** ratio under full-suite I/O contention:

| test | here | projected on 12 cores | budget |
|---|---|---|---|
| `known-issue-fixes` › 100 concurrent addObservations | **9,278 ms** | ~31,000 ms | *default 30 s* |
| `ProcedureManager` › successive successes converge | 8,892 ms | ~29,700 ms | *default 30 s* |
| `ProcedureManager` › successive failures converge | 7,254 ms | ~24,200 ms | *default 30 s* |

The first is the **slowest single test in the suite** — slower than the one that actually
failed — and it carried no explicit budget at all. All three now have 120 s, matching
`0740654`. **No assertion was touched:** a wall-clock budget is a statement about the
machine, not about the code, and widening one to hide a real slowdown would be the
[flaky-test anti-pattern](https://github.com/danielsimonjr/memoryjs) this project rejects.
These are legitimately slow concurrency and convergence tests, not regressions.

Gate after the change: typecheck, lint, and `test:ci` — 306 files / 7,720 tests — green.

> **Why this release exists.** The `better-sqlite3` bump below has been on `master` since
> it was written, but npm still served 3.0.0 with the old `^11.7.0` range — so every
> consumer installing from the registry still hit the Node 24 failure the fix had already
> solved. Pushed is not published. Surfaced by `librarian-mcp`, which could not take a
> dependency on this package at all: `^11.7.0` resolves to 11.10.0, which ships no Node 24
> prebuild, so the install fell through to a source build and died on a machine with no
> MSVC C++ toolset.

### Security

- Cleared both high-severity advisories that had been failing CI's `npm audit` gate since
  2026-08-07: `brace-expansion` 5.0.8 -> 5.0.9 (via eslint -> minimatch) and `nanoid`
  3.3.16 -> 3.3.18 (via tsup -> postcss, which also moved 8.5.23 -> 8.5.26). Lock-only —
  both were reachable inside their existing ranges, so `npm update` fixed them and no
  `overrides` entry was needed. An override pinned to an exact version becomes the blocker
  the moment that version is itself flagged, so not adding one is the point.
- Typecheck, lint, test and build all green.


### Added

- **`LlamaCppEmbeddingService` — embeddings from a local `llama-server`.** Talks to
  llama.cpp's OpenAI-compatible `/v1/embeddings`, so any GGUF the server was started
  with can produce embeddings. Motivated by a librarian application indexing ~62,000
  documents from a personal Dropbox: that corpus holds medical, financial and
  employment records, so cloud embedding is not permitted, while the existing `local`
  provider is pinned to transformers.js all-MiniLM-L6-v2 at 384 dimensions. Selected
  with `MEMORY_EMBEDDING_PROVIDER=llamacpp`, pointed with `MEMORY_EMBEDDING_BASE_URL`
  (default `http://127.0.0.1:8080`).

  **Dimensions are discovered, never assumed** — the load-bearing difference from the
  other two providers, which are each pinned to one model and can safely hardcode a
  constant. A llama.cpp server serves whatever GGUF it was launched with, so a constant
  would be a guess, and a vector store built on the wrong dimension does not error: it
  returns confident nonsense. `dimensions` reads 0 until probed (deliberately not a
  plausible default) and is then *enforced* — restart the server with a different model
  and later calls throw rather than quietly writing incomparable vectors beside the
  existing ones.

  Two further alignment guards, both protecting against failures nothing downstream can
  detect: batch results are reordered by the response's explicit `index` rather than by
  array position, since a server that parallelises would otherwise attach each
  document's vector to a *different* document; and a short response throws instead of
  padding.

  Verified end-to-end against a real `llama-server`, not mocks:

  | model | dims | cos(related) | cos(unrelated) | separation | throughput |
  |---|---|---|---|---|---|
  | `qwen3-vl:4b` | 2560 | 0.9495 | 0.8382 | 0.111 | 18.6/s |
  | `qwen3-embedding:8b` | 4096 | 0.8253 | 0.5583 | **0.267** | 10.3/s |

  Both discovered dimensions match `ollama show` independently. The dedicated embedding
  model gives 2.4× the semantic separation at half the throughput — the right trade for
  retrieval, since a vision-language model is not trained to embed. L2 magnitude
  1.000000 in both cases, so cosine equals dot product.

### Fixed

- **`JsonlColumnStore` silently lost writes under concurrency.** `ensureLoaded`
  checked `cache !== null` and then `await`ed `loadFromDisk()` — so two concurrent
  callers each received their **own** `Map`, and since `flush` rewrites the entire
  sidecar from that map, the later flush erased the earlier entity outright.
  Measured: creating three entities in one bulk save left exactly **one** in the
  sidecar, with nothing reported. Fixed by memoising the in-flight load promise and
  serialising every read-modify-write through `async-mutex` — the same pattern
  `RefIndex` already uses for its JSONL file, and `batchPut` is now serialised too.
  `reload()` carries a generation counter so a load already in flight cannot resolve
  afterwards and reinstate the very snapshot the caller asked to discard.

  The class documented the opposite: *"in-process callers are fine because every
  mutation is awaited end-to-end."* That was false for this codebase's own primary
  caller — `ObservationManager` mirrors from synchronous event listeners that fire
  `void shadowWriteColumn(...)`, so the writes overlap by construction.

- **Shadow column-store writes are now ordered and drainable
  (`ObservationManager.drainShadowWrites()`).** The mirror ran from sync event
  listeners that discarded their promises, so nothing could observe completion. Two
  consequences: `close()` could not wait for in-flight mirror writes, meaning a
  process that recorded an observation and exited promptly could lose the sidecar
  update; and deleting an entity emitted both `entity:deleted` and `graph:saved`,
  whose handlers raced — a resync holding a pre-delete snapshot could resurrect the
  entity as a ghost observation. Writes now run as a serial chain in emission order,
  and `getObservationsFor` drains before reading so an awaited public API returns
  consistent state without callers knowing the mirror exists.

- **`resyncFromStorage` was O(N²) in file writes.** It looped `put()` per entity, and
  each `put` rewrites the whole sidecar — so one resync cost N full-file writes, and a
  resync fires on every save. Now a single `batchPut` (one flush), with redundant
  queued resyncs coalesced since each reads storage as it stands when it runs.
  Measured on the 2000-entity write-path benchmark: 69.7× → 30.6× sequential/batch
  ratio.

- **`better-sqlite3` bumped `^11.7.0` → `^12.11.1`; the package was uninstallable on
  Node 24.** v11 predates Node 24 and ships no prebuilt binary for it, so `npm install`
  fell back to `node-gyp` and failed for want of an MSVC toolchain — a fresh clone could
  not be installed at all on a current Node. v12 has prebuilds. Verified the native
  module loads and that FTS5, BM25 and porter stemming all work (SQLite 3.53.2).

### Changed

- **`tests/performance/**` no longer runs in the default parallel suite; use
  `npm run test:perf`.** Those tests assert wall-clock budgets, which are meaningless
  while ~300 test files compete for the same cores. `write-path-benchmarks` completes
  in 2.7s alone and 35–58s in-suite, and its verdict flipped on machine load rather
  than on code: the `batch` term alone moved 37ms → 1129ms between runs, swinging the
  measured ratio from **71× (which passed)** to **30× (which failed)**, because the
  10-second slack term dominates at small absolute times. An assertion decided by the
  scheduler cannot detect a regression, and leaving it in the default gate only trains
  readers to ignore a red suite.

  `test:ci` already excluded this directory for exactly this reason; the default run
  now matches, and `test:perf` runs the whole directory with `--no-file-parallelism`
  so the numbers mean something. Previously a genuine perf regression was invisible in
  CI (excluded) and unattributable locally (flaky) — nothing could have caught one.

  This also resolves the long-standing suite flakiness: **7,720 tests pass on three
  consecutive full runs**, where before a *different* test failed each time
  (`AgentMemoryManager > createRoleAwareSalienceEngine`, then
  `columns-review-fixes > sidecar lives at <basename>-observations.jsonl`).

- **Architecture docs are now drift-gated.** Every authored document under `docs/architecture/`
  carries a `## Verification` block naming the metrics it depends on, so
  `repo_map.py check` fails when the code moves underneath them. Previously nothing verified
  these documents at all — they could go stale silently, which is how a doc claim survives for
  months after it stops being true.

  The three design/decision notes (`KNOWLEDGE_GRAPH_CORE_FEASIBILITY.md`,
  `mmap-binding-decision-gate.md`, `Toctou_and_Batch_Transaction_Design.md`) carry an explicit
  `<!-- repo-map:no-verification -->` opt-out instead: they record a decision and its rationale
  and make no repo-wide metric claim. The opt-out is deliberately explicit and visible in the
  source — never inferred from a missing section, because "no section" and "checked, matched"
  must not look identical to a gate.

- **`npm run tools:deps:full`** — regenerates every report the dependency tool produces,
  including `TEST_COVERAGE.md`, which needs `--include-tests`. Plain `tools:deps` silently omits
  it, so that file could only be refreshed by a manual invocation nobody would guess: a
  staleness trap in itself.

### Changed

- **`create-dependency-graph` now emits a do-not-edit banner** at the top of all five generated
  Markdown reports (`DEPENDENCY_GRAPH.md`, `FILE_INVENTORY.md`, `TEST_COVERAGE.md`,
  `duplicate-symbols.md`, `unused-analysis.md`), carrying the drift gate's
  `<!-- repo-map:no-verification -->` marker and naming the command that regenerates them.

  The marker is emitted **by the generator** rather than added by hand for a specific reason: a
  hand-added marker survives exactly until the next regeneration, and then the gate fails a full
  cycle later looking like a brand-new bug. Any annotation a generated artifact needs must come
  from its generator.


### Removed

- **CI: the `npm publish` job.** Packages are now published from a workstation
  rather than from GitHub Actions. The job was configured for npm trusted
  publishing (OIDC), which never matched the trusted-publisher config on
  npmjs.com, so it would have failed on every future GitHub release. The
  `release: [published]` trigger went with it — it existed only to fire that
  job, and without it a release would just re-run CI redundantly.

  The `ci` job (typecheck, lint, test, build, audit, duplicate-symbol check on
  push and PR) is unchanged and remains the gate. Publishing is now
  `npm publish` locally with an `NPM_TOKEN`. Trade-off accepted: local
  publishes ship without a provenance attestation, which requires a CI OIDC
  context (`--provenance` fails locally with `EUSAGE … provider: null`).

## [3.0.0] - 2026-07-24

**Major release: knowledge-graph-as-core convergence.** The graph is now the
computational core, not just the storage core — connectivity signals in
ranking/salience/decay, stable entity ids + atomic rename, blob decomposition,
an 18-item speed/security optimization program (delta persistence: SQLite
writes 84×; ranked search ~170× at 4k entities), enforced governance, and the
brainapi2-inspired feature set (event reification, evidence paths, relation
consolidation, queryable provenance, ingest modes, audit/doctor CLI).

**Breaking changes** (see MIGRATION_GUIDE for details):
- `UpdateEntitySchema` strips unknown keys via an explicit allow-list
  (previously `.passthrough()`); `updateEntity` applies validated data
  (tags now lowercased on update, matching create).
- Batch mutations emit per-item events (`entity:created` etc.) instead of
  only `graph:saved`; `graph:saved` fires only for true full-graph writes.
- Duplicate-symbol renames (back-compat aliases where noted): agent
  `ReflectionManager` → `AgentReflectionManager` (alias
  `ReflectionMemoryManager` retained), textSimilarity `tokenize` →
  `tokenizeStripped`, `RuleEvaluator` `Rule` → `EvaluatorRule`,
  APIKeyStore `ValidationResult` → `KeyValidationResult`, MemoryValidator
  `Contradiction` → `MemoryContradiction`, reconstruction
  `DistillationResult` → `ConversationDistillationResult`, CLI
  `mergeConfig` → `mergeCliConfig`.
- Direct-constructor users of `ProcedureManager` / `SessionCheckpointManager`
  now pass a `RelationManager` (`ctx` facade users unaffected).
- `AccessTracker.getAccessStats` / `flush` are synchronous (v2.0 change
  carried forward in this line).

### Fixed

- **`ManagerContext.close()` — the facade had no way to release the storage
  handle.** `SQLiteStorage.close()` existed, but nothing on `ManagerContext`
  called or exposed it, so a consumer using the SQLite backend through the
  facade could never release `mem.db` / `-wal` / `-shm`. POSIX permits
  unlinking an open file, so this was invisible on Linux/macOS; **on Windows
  it made the database undeletable/unmovable (`EBUSY`)** and leaked a handle
  per context in long-running processes. `close()` delegates to the backend
  when it supports it (duck-typed) and is a safe, idempotent no-op for the
  JSONL backend.
- **Windows-only test failures across three separate cross-platform bugs**
  (all green on Linux CI, all failing on Windows — these paths had never been
  exercised on Windows):
  - `governance-enforcement` teardown removed the temp dir without closing the
    context → `EBUSY: unlink mem.db`. Now closes every tracked context first
    (uses the new `ManagerContext.close()`).
  - `sqlite-lazy-load` shelled out via `execFileSync('npx', …)`; `execFileSync`
    spawns no shell and Windows `npx` is `npx.cmd`, resolvable only through
    PATHEXT → `spawnSync npx ENOENT`. Now invokes the locally-installed `tsx`
    CLI through `process.execPath`, which is also deterministic (pinned
    devDependency, never a network fetch) and skips npx's resolution overhead.
  - the same test's probe `import()`ed a bare absolute path; the ESM loader
    requires a `file://` URL on Windows → `ERR_UNSUPPORTED_ESM_URL_SCHEME`.
    Now uses `pathToFileURL()`.
- **Flaky `ObservationColumnStore` sidecar assertion**: the column store
  mirrors writes from a `GraphEventEmitter` subscription (fire-and-forget), so
  awaiting `addObservations` does not guarantee the sidecar has flushed. The
  test read it immediately and intermittently saw an empty file under parallel
  I/O load. Now polls, matching the existing `waitForAudit` pattern.
- **`tsx` promoted to an explicit devDependency**: the test suite already
  required it, but only implicitly via `npx`, i.e. a network fetch at test time.
- **Security: `brace-expansion` 5.0.7 → 5.0.8** (GHSA-mh99-v99m-4gvg, high —
  DoS via unbounded expansion). Transitive through `eslint → minimatch`, so
  dev-only and never shipped to consumers, but it hard-failed the CI audit gate.
- **Lazy `better-sqlite3` load (S9 completion)**: the native addon is now
  loaded via `createRequire` on first `SQLiteStorage` instantiation rather
  than at module evaluation, so importing the root/core package entry no
  longer loads it. JSONL-only consumers never pay the addon load and never
  hit its `NODE_MODULE_VERSION` ABI-mismatch failure mode. SQLite behavior
  is unchanged when actually used.
- **Fuzzy-search worker pool in bundled builds**: `FuzzySearch` resolved
  the Levenshtein worker at a single hard-coded relative path that only
  matched the unbundled `dist/search` layout, so after code-splitting the
  worker pool was silently disabled in production bundles (search fell back
  to single-threaded). `resolveWorkerPath` now probes an ordered candidate
  list across all layouts and prefers the extension matching the host
  module.

### Added (brainapi2-inspired features)

- **Event reification (R1)**: `ctx.eventManager` — actions become
  first-class `event` hub entities with role-typed relations
  (`actor_of`/`targeted`/`occurred_in`/`participant_in`), `flow:<key>`
  grouping, indexed `queryEvents`, chronological `getFlow`, and a
  `whoDidWhat()` convenience join. `@experimental`.
- **Evidence paths (R2)**: `explain: true` on `HybridSearchManager.search`
  and `LLMSearchExecutor` — results gain `evidencePaths` (anchor→result
  shortest relation chains per layer, depth/path caps, honest truncation
  flag). Explain off is verified byte-identical.
- **Relation consolidation (R3)**: `RelationConsolidator` — three-tier
  Janitor pass (spelling-variant merge, embedding-similarity dedup ≥0.90,
  LLM neighborhood validation returning corrective feedback that never
  auto-mutates) + report-only `RelationConsolidationStage`. `@experimental`.
- **Queryable provenance (R4)**: `memory audit log|history|verify|stats`
  CLI over the hash-chained audit log; ingest runs write `ingest-<id>`
  manifest entities (per-chunk hashes/offsets), link created entities via
  `derived_from`, and stamp observations with `observationMeta.sourceRef`
  — evidence paths extend answer → relation → observation → source chunk.
- **Ingest cost/quality dial (R5)**: `IngestOptions.mode:
  accurate|balanced|lightweight` (default balanced = prior behavior;
  lightweight never calls the LLM; accurate invokes a structural validate
  hook — the RelationConsolidator seam) + `tokenUsage` accounting (exact
  when the provider reports usage, chars/4 approximate otherwise).
- **NL-guided traversal (R7)**: `lookFor` free-text neighbor ranking on
  `GraphTraversal.getNeighborsWithRelations` and hybrid neighbor
  expansion; new depth-bounded `findPathWithin`.
- **`memory doctor` (R9)**: CLI preflight for the documented gotchas —
  Node version, better-sqlite3 ABI, workers built, storage-file sanity,
  strict-literal env-flag lint, embedding-provider reachability.

### Performance

- **Delta persistence (S2)**: manager mutations no longer deep-copy and
  rewrite the whole graph. New batch storage primitives on both backends;
  O(changed) writes. Measured: SQLite sequential creates 23 → 1,972 ops/s
  (84×), JSONL 6.1×. Per-item events now fire for batch mutations;
  `graph:saved` only for true full-graph writes.
- **Ranked-search IDF hoist (S1)**: O(N²·terms) → O(N·terms) with
  bit-identical scores; ~170× at 4k entities. Storage-event generation
  counter replaces the O(N) cache key (also fixes observation-only-update
  staleness).
- **SQLite tuning (S3)**: `synchronous=NORMAL` (override via
  `MEMORY_SQLITE_SYNCHRONOUS`), busy_timeout/cache_size/temp_store,
  prepared-statement caching, O(1) cache maintenance.
- **GraphRankPrior granularity (S4)** + **TF-IDF batch sync (S5)** +
  **generation-based search-cache invalidation (S6)**.
- **Load time (S7–S10)**: `sideEffects: false` + 9 subpath exports with
  ESM chunk splitting; chrono-node fully lazy (root import no longer loads
  it); StorageFactory no longer statically imports SQLiteStorage (`./sqlite`
  subpath; root-barrel eager load is a documented v3 follow-up); types
  layer is now a leaf (type-only cycles 39 → 4, ESLint-enforced). Warm
  root import ~220ms → ~150ms; `./search` subpath ~40ms.

### Security

- **Governance enforced (Sec1)**: `ctx.governanceManager` +
  `MEMORY_GOVERNANCE_ENABLED='true'` wires policy checks + fire-and-forget
  audit into all EntityManager mutations (`GovernanceError` on denial);
  `canUpdate` now receives the update patch. Previously the env var was a
  no-op and no mutation path was governed.
- **AuditLog tamper-evidence (Sec5)**: seq + SHA-256 `prevHash` chaining,
  `verifyChain()`, 0o600 file mode, malformed-line reporting, honest
  trust-boundary docs. **PII redaction wired (Sec6)**: opt-in `redactPii`
  on exports/backups and `redactAuditSnapshots` on governance.
- **Mass assignment closed (Sec7)**: `UpdateEntitySchema` strips unknown
  keys via an explicit allow-list (name/id spoof-proof); updateEntity now
  applies validated data. **Prototype-pollution parity (Sec4)** +
  whitelist-only rollback restore in GovernanceManager.
- **REST auth (Sec9)**: `ApiKeyAuthMiddleware` (Bearer/X-Api-Key,
  timing-safe, scope checks) + `RestRouter` auth option. **RBAC fixes
  (Sec2)**: default-role key-presence semantics, 0o600 sidecar, corrupt-line
  surfacing. **`memory env` masks the API key (Sec3)**. **Decompression
  bomb caps (Sec8)**: 256MB default, `MEMORY_MAX_DECOMPRESSED_BYTES`.
  **CI hardening (Sec10)**: `npm ci`, `npm publish --provenance`, audit +
  duplicate gates.

### Changed

- **Export-collision cleanup: dead-code deletion, duplicate consolidation, and
  renames of colliding symbols.** Background: several symbols shared a name
  across modules whose barrels all reach the package root through `export *`
  chains. Under ESM semantics an ambiguous name (same name, *different*
  bindings) is silently **excluded** from the star-export — so those "public"
  symbols were in fact unimportable from the package root. This release
  deletes dead code, consolidates true duplicates onto one binding (same
  binding via multiple barrels is *not* ambiguous, restoring root
  importability), and renames the same-name-different-meaning symbols.
  - **Deleted (dead code)**:
    - `src/workers/index.ts` — orphan barrel; not a tsup entry
      (`levenshteinWorker.ts` is built directly), not exported by
      `src/index.ts`, zero imports anywhere.
    - `withErrorHandling` (`src/cli/commands/helpers.ts`) — definition-only,
      zero call sites.
  - **Consolidated (true duplicates)**:
    - `cosineSimilarity` — canonical implementation now lives in
      `src/utils/textSimilarity.ts` (gains `VectorStore`'s
      dimension-mismatch throw and float-error clamp);
      `src/search/VectorStore.ts` re-exports the same binding, so
      `cosineSimilarity` is importable from the package root again.
    - `BackupMetadata` / `BackupInfo` — canonical shapes now live in
      `src/features/IOManager.ts` (optional compression fields are the honest
      read-side shape for pre-compression backup metas on disk);
      `src/features/BackupManager.ts` re-exports the same bindings
      (type-only, so no import cycle at runtime). No runtime behavior change.
  - **Renamed** (old → new; the renamed side was the collision loser — the
    listed keeper retains the original name). Migration list:
    - `ReflectionManager` (`src/agent/`) → `AgentReflectionManager` (file
      renamed to `AgentReflectionManager.ts`; `src/search/ReflectionManager`
      keeps the name). The agent barrel's `ReflectionMemoryManager` alias is
      preserved (same binding).
    - `Rule` (`src/agent/RuleEvaluator.ts`) → `EvaluatorRule`
      (`ExperienceExtractor`'s public textual `Rule` keeps the name).
    - `ValidationResult` (`src/security/APIKeyStore.ts`) →
      `KeyValidationResult` (schemas' `{valid, errors}` shape keeps the
      name; the `APIKeyValidationResult` barrel alias is preserved).
    - `mergeConfig` (`src/cli/config.ts`) → `mergeCliConfig` (internal to
      the CLI bundle; `AgentMemoryConfig.mergeConfig` keeps the name).
    - `Contradiction` (`src/agent/MemoryValidator.ts`) →
      `MemoryContradiction` (`ContradictionDetector`'s public v1.8 shape
      keeps the name; the `MemoryValidatorContradiction` barrel alias is
      preserved).
    - `DistillationResult` (`src/types/reconstruction.ts`, `@experimental`)
      → `ConversationDistillationResult` (`DistillationPipeline`'s keeps
      the name; the `ReconstructionDistillationResult` barrel alias is
      preserved).
    - `tokenize` (`src/utils/textSimilarity.ts`) → `tokenizeStripped` (it
      strips punctuation in place, `'foo-bar'` → `'foobar'`;
      `utils/searchAlgorithms.tokenize` — the space-substituting version —
      keeps the name; the `textTokenize` barrel alias is preserved).
      Tokenization behavior is unchanged everywhere.

## [2.9.0] - 2026-07-23

### Added

- **Graph connectivity as a first-class search ranking signal** (knowledge-
  graph-as-core convergence, Gap 1 — see
  `docs/architecture/KNOWLEDGE_GRAPH_CORE_FEASIBILITY.md`). New
  `GraphRankPrior` (`@experimental`): cached, event-invalidated normalized
  PageRank provider over `GraphTraversal`, with degree-only fallback beyond
  `maxPageRankEntities` (default 50k). `HybridScorer` gains a fourth `graph`
  channel (default weight 0 — prior behavior preserved); `HybridSearchManager`
  can feed it and optionally expand results with damped one-hop neighbors
  (`expandNeighbors`); `RankedSearch.setGraphPrior()` applies an opt-in
  PageRank boost. Wired via `ctx.graphRankPrior` / `ctx.hybridSearchManager`;
  env knobs `MEMORY_HYBRID_GRAPH_WEIGHT` and `MEMORY_RANKED_GRAPH_BOOST`
  (default 0 = the prior is never constructed, zero overhead).
- **Graph connectivity in salience scoring and decay protection** (Gap 2).
  `SalienceEngine` gains a `connectivityWeight` factor (normalized entity
  degree, cached per ranking batch); `DecayEngine` gains
  `connectivityProtection` — well-connected entities decay slower in the
  legacy decay path (PRD variant untouched). Both default to 0 = off with
  bit-identical scores to prior behavior (asserted by tests). Env knobs:
  `MEMORY_SALIENCE_CONNECTIVITY_WEIGHT`, `MEMORY_DECAY_CONNECTIVITY_PROTECTION`
  (plus `AGENT_MEMORY_*` variants). Shared degree math in
  `src/agent/connectivity.ts` (`@internal`).

- **Stable entity ids + `renameEntity` primitive** (graph-core prerequisite).
  `Entity.id` — opaque UUID assigned at creation, preserved across updates,
  renames, and both backends' persistence (`name` remains the public key;
  `id` is forward-compat infrastructure for v2 reference migration). SQLite
  DBs migrate automatically (guarded `ALTER TABLE` + idempotent NULL-id
  backfill at init). New `renameEntity(oldName, newName)` on both storage
  backends atomically rewrites `Relation.from`/`to`, children `parentId`,
  and version-chain fields; segment-routing-aware on JSONL, single
  FK-guarded transaction on SQLite (FTS5/embeddings/caches stay consistent).
  `EntityManager.renameEntity` validates like `createEntities`, remaps
  `RefIndex` aliases (the RefIndex is now actually wired into EntityManager
  via ManagerContext — previously never connected), and emits a new
  `entity:renamed` event plus `entity:deleted`/`entity:created` so derived
  views (TF-IDF, embeddings, `GraphRankPrior`) stay consistent without new
  event handling. `IGraphStorage.renameEntity` is optional so third-party
  and test implementations remain valid.

### Fixed

- **`SQLiteStorage` now has a `GraphEventEmitter`** (`storage.events`),
  emitting the same typed events at the same mutation points as the JSONL
  backend (parity asserted by a recorded-sequence test; `renameEntity`
  emission stays manager-level for exactly-once semantics). This fixes a
  family of silent staleness/crash bugs on the SQLite backend: TF-IDF
  event sync never fired, `GraphRankPrior` never invalidated, and the
  columnar observation store (`MEMORY_OBSERVATIONS_COLUMNAR=true`)
  crashed at wiring time. `IGraphStorage.events` is declared as an
  optional member (same third-party-compat precedent as `renameEntity`).
- **`GraphRankPrior` missed manager-level batch mutations on both
  backends** — manager CRUD persists via `saveGraph` and emits only
  `graph:saved`, which the prior didn't subscribe to, leaving stale
  PageRank after `createEntities`/`deleteEntities`/relation changes.
  Now also invalidates on `graph:saved` (regression-tested on JSONL and
  SQLite).
- **Dependency advisories resolved** via `npm audit fix` + upstream merge:
  `brace-expansion` DoS (GHSA-3jxr-9vmj-r5cp), `js-yaml` quadratic CPU
  (GHSA-52cp-r559-cp3m). 0 vulnerabilities.
- **`SQLiteStorage` was missing the `graphMutex` field** that every
  manager-level batch mutation path acquires (`EntityManager.createEntities`
  etc.), so batch mutations crashed on a raw SQLite backend. Added the
  `AsyncMutex` mirroring `GraphStorage`.

- **`EntityManager.listEntities(filter?)`** — public bulk-enumeration API
  (TypeIndex fast path when filtering by `entityType`); replaces the
  `entityManager['storage']` private-access pattern at all three call
  sites (`WorldModelManager`, procedure/checkpoint migrators).
- **`HybridSearchResult.matchedLayers` now includes `'graph'`**, removing
  the interim downcast in `HybridSearchManager` (`HybridSearchLayer` kept
  as a `@deprecated` alias) and teaching `EarlyTerminationManager` to
  count the graph layer for result diversity.

### Changed

- **`ProcedureStore` decomposed from JSON-blob observations into real graph
  structure** (Gap 3). Steps are now first-class `procedure-step` entities
  (`parentId` = procedure; `[order]`/`[action]`/`[timeout]`/`[param]`
  observations with escape-safe JSON key=value encoding) linked via
  `has_step`, `precedes`, and `has_fallback` relations; procedure metadata
  becomes human-readable scalar observations (`[success-rate]:`,
  `[execution-count]:`); triggers live in tags only. `load()` auto-migrates
  legacy `[procedure-steps]:`/`[procedure-meta]:` entities in place;
  `migrateLegacyProcedures()` bulk-migrates; `decodeProcedure` stays exported
  as the `@deprecated` legacy decoder. **Breaking (internal surface):**
  `ProcedureStore`/`ProcedureManager` constructors now also take a
  `RelationManager` — callers going through `ctx.procedureManager` are
  unaffected.
- **`WorkThreadManager` thread blob decomposed** (Gap 3, continued). Threads
  are no longer one serialized-JSON observation: scalar fields become
  `[title]`/`[status]`/`[owner]`/`[priority]`/timestamps observation lines,
  metadata becomes escape-safe `[meta]:` key=value lines, and
  `parentId`/`blockedBy` are rehydrated from the `child_of`/`blocked_by`
  relations (the graph edges are now the source of truth). Legacy threads
  auto-migrate on load; `migrateLegacyWorkThreads()` bulk-migrates. Public
  API unchanged.
- **`SessionCheckpoint` blobs decomposed** (Gap 3, completed). Each
  checkpoint is a `session-checkpoint` entity (`parentId` = session) with
  scalar + escape-safe per-item observation lines, `has_checkpoint` and
  `snapshots` relations. Legacy `[CHECKPOINT] {json}` observations
  auto-migrate on read (blob lines stripped from the session);
  `migrateLegacySessionCheckpoints()` bulk-migrates. Method signatures
  unchanged; constructor now takes `entityManager`/`relationManager`
  (facade wired). This completes blob decomposition for all managers named
  in the feasibility assessment.
- **Graph-core contracts documented** (Gap 4): `InMemoryBackend` is
  explicitly ephemeral-by-design (durability belongs to `SQLiteBackend`
  through the Entity/Relation graph); `ReconstructiveMemory`'s CTC graph is
  a specialized index, with bridge persistence into the entity graph as the
  default system-of-record path.

- **`DreamEngine.runDreamCycle` now shares a single graph load across read
  phases.** A local `sharedGraph` memo serves the temporal-anchoring,
  entropy-pruning, entity-enrichment, and pattern-promotion phases from one
  `loadGraph()` call, eliminating up to 4 redundant loads per cycle. The memo is
  invalidated after consolidation and compression — the only phases that
  *replace* the graph object (in-place `updateEntity` writes stay visible
  through the live cache reference both storage backends return, so they need no
  invalidation). Salvaged from the perf-optimize-dream-engine-caching branch
  (its destructive file deletions were discarded). Full suite (7363) stays green.

### Security

- **Forced `esbuild` to `^0.28.1` via `overrides`** (was 0.27.7), closing the
  low-severity dev-server arbitrary-file-read advisory (GHSA, `< 0.28.1`). The
  bump jumps esbuild past tsup's declared `^0.27.0` floor, so it's pinned through
  an override rather than a dependency bump — verified safe: tsup build (ESM +
  CJS + DTS) and the full vitest suite (7363 passed) are green on 0.28.1. Dev
  tooling only; never shipped in the published package.
- **Bumped `@danielsimonjr/workerpool` to `^10.2.0`** (lockfile 10.1.0 → 10.2.0),
  which carries the upstream fix for an RCE in worker-function serialization.
  The app-level sink was already removed in master (`taskScheduler.ts` no longer
  uses `new Function()`); this bump closes the library-level exposure as
  defense-in-depth. Typecheck, build, and the full suite (7363 passed) stay green.

## [2.8.1] - 2026-05-18

### Fixed

- **`WorkerTaskManager.cancel` now propagates through `WorkerpoolPromise.cancel()`
  for mid-execution cancellation.** The v2.7.0 doc claimed cancel-mid-flight
  was "best-effort because workerpool doesn't expose hard-cancel" — that was
  incorrect. workerpool has always shipped `WorkerpoolPromise.cancel()`
  (`@danielsimonjr/workerpool` types/core/Promise.d.ts:79) and rejects with
  `CancellationError` when called. WorkerTaskManager now retains the
  workerpool-promise reference per running task in `liveExecPromises` and
  invokes `.cancel()` on it when a handle cancels post-dispatch.
  `TaskHandle.cancel()` returns `true` for both pre-dispatch eviction and
  successful mid-flight cancellation; `false` only when the underlying
  workerpool-promise has already settled. The `TaskHandle` JSDoc reflects
  the new two-tier contract.
- **New test** `cancel mid-execution propagates to the workerpool promise`
  in `tests/unit/utils/WorkerTaskManager.test.ts` verifies the propagation:
  spins a delayed mock exec, asserts the task is `RUNNING`, calls cancel,
  and asserts the result promise rejects with a cancellation-shaped error.
  The mocked `Pool.exec` now returns a workerpool-shaped promise with
  `.cancel()` + `.pending` (mirrors the real `WorkerpoolPromise` interface).
- No workerpool-side changes were needed — verified by reading
  `WorkerpoolPromise.cancel(): this`, the `Pool.exec` typed return, and the
  full feature surface (circuit breaker, memory pressure, retry, ready
  promise, event emitter, warmup, comprehensive types, dual ESM/CJS build).
  Honest finding documented in `todo.md`.

## [2.8.0] - 2026-05-18

### Added

- **tsvector FTS for `PostgreSQLStorage`** —
  `fullTextSearch(query, { limit? }): Array<{ name; score }>`. Backed by
  a `GENERATED ALWAYS AS ... STORED` tsvector column with weighted
  contributions (name × A, observations × B, tags × C) and a GIN index
  for fast lookup. Uses `plainto_tsquery` so callers can pass free-form
  text without needing to learn `&`/`|`/`!` query syntax. Empty or
  whitespace-only queries short-circuit to `[]` without issuing SQL.
  Results are ranked via `ts_rank` and ordered descending; default
  limit is 50.

  Schema migration is idempotent — a `DO $$ ... END $$` guard on
  `information_schema.columns` skips the `ALTER TABLE ADD COLUMN`
  when the `fts_vector` column already exists. Safe to re-run on every
  startup; safe to deploy against an existing v2.6.0/v2.7.0 database.

  ```typescript
  const ctx = new ManagerContext('postgres://localhost/mydb');
  // After indexing entities, search:
  const matches = await (ctx.storage as PostgreSQLStorage)
    .fullTextSearch('authentication flow', { limit: 10 });
  // [{ name: 'AuthService', score: 0.62 }, ...]
  ```

  PostgreSQL 12+ required for generated columns. Earlier versions need
  a trigger-based equivalent — not shipped in v1.

### Tests

- 5 new tests at `tests/unit/core/PostgreSQLStorage.test.ts` cover the
  FTS surface: empty-query short-circuit (no SQL issued), name-weighted
  ranking above observations + tags, `limit` enforcement, exact-match
  scoring, and zero-match (`"quantum-flux-capacitor-xyz"`) returning
  `[]`. Mock `pg` extended with a word-overlap scorer that mirrors the
  weighted (3 / 2 / 1) tsvector behaviour without needing real
  PostgreSQL. Total `PostgreSQLStorage.test.ts` → 22 tests, all green.

## [2.7.0] - 2026-05-17

### Added

- **`WorkerTaskManager`** (`src/utils/WorkerTaskManager.ts`) — thin
  facade over the existing `WorkerPoolManager` + `TaskQueue`. The two
  pieces compose well but require boilerplate to use together. Manager
  owns named pools per `workerType`; queue owns priority scheduling,
  concurrency caps, timeouts, and cancellation. `WorkerTaskManager`
  unifies them behind a single submission API:

  ```typescript
  // One-shot
  const r = await wtm.submit<number>(
    'levenshtein', 'levenshteinDistance', ['kitten', 'sitting'],
    { priority: TaskPriority.HIGH, timeout: 5000 },
  );

  // Cancellable handle
  const handle = wtm.submitWithHandle<number>(
    'levenshtein', 'levenshteinDistance', ['kitten', 'sitting'],
  );
  setTimeout(() => handle.cancel(), 100);
  const dist = await handle.result;
  ```

  Cancellation semantics: cancel-before-dispatch evicts cleanly (returns
  `true`); cancel-mid-execution is best-effort (workerpool doesn't
  expose hard-cancel and terminating mid-task is destructive — sets a
  flag the wrapping fn can observe, returns `false`).

- **`batchProcessViaWorkers(items, workerType, methodName, mapArgs, opts?)`**
  — the recommended pattern for agent-system batch operations that
  benefit from CPU parallelism (entropy filtering across many memories,
  pairwise similarity for contradiction detection, batch embedding when
  the provider is local + compute-bound). Fans out one task per item
  through the shared priority queue; preserves input order in the
  returned results array. Empty input is a zero-cost no-op. Rejects on
  first task failure.

  > Sizing note: for small batches (≪ ~50 items) the postMessage
  > serialisation overhead usually dominates the gain — benchmark
  > before adopting.

- **`getWorkerTaskManager()`** — singleton accessor used internally by
  `batchProcessViaWorkers`. Exposed so agent-system diagnostics
  (`ctx.diagnostics`) can fold queue + pool stats into reports.

### Tests

- `tests/unit/utils/WorkerTaskManager.test.ts` (10 tests) covers
  routing across worker types, error propagation, handle status
  transitions, cancel-before-dispatch eviction, cancel-after-completion
  no-op, stats aggregation, and the `batchProcessViaWorkers`
  fan-out / empty-input / first-failure paths. Mocks `WorkerPoolManager`
  with a programmable in-memory `Pool` so tests run without spinning up
  real worker threads.

## [2.6.0] - 2026-05-17

### Added

- **PostgreSQL backend** (`src/core/PostgreSQLStorage.ts`) — full
  `IGraphStorage` implementation backed by a PostgreSQL connection pool.
  Wired into `StorageFactory` and `createStorageFromPath` under
  `type: 'postgres'` (alias: `'postgresql'`) and selectable via
  `MEMORY_STORAGE_TYPE=postgres`. The constructor receives a Postgres
  connection string (e.g. `postgres://user:pass@host:5432/db`) where
  other backends receive a file path.

  Schema:
    - `entities` table — first-class columns for every well-known
      `Entity` field (name, entity_type, observations, parent_id, tags,
      importance, created_at, last_modified, ttl, confidence, project_id,
      version, parent_entity_name, root_entity_name, is_latest,
      superseded_by, content_hash, valid_from, valid_until,
      observation_meta, lifecycle_status) plus a JSONB `extra` column
      that holds the v2.1.0 subclass-manager records (`heuristicRecord`,
      `decisionRecord`, `projectContextRecord`, `toolAffordanceRecord`,
      `exclusionRule`, `prospectiveRecord`, `failureRecord`, `planRecord`,
      `reflectionRecord`).
    - `relations` table — `(from_name, to_name, relation_type)` primary
      key plus optional JSONB `metadata` + bitemporal `valid_from` /
      `valid_until` columns.
    - GIN indexes on `tags` and `idx_entities_{entity_type, project_id,
      content_hash}` btree indexes for common filter paths.
    - Idempotent `CREATE TABLE IF NOT EXISTS` + `CREATE INDEX IF NOT
      EXISTS` schema bootstrap on first use.

  Behavioural parity with SQLiteStorage / GraphStorage:
    - In-memory cache + name / outgoing / incoming relation indexes
      hydrated by `loadGraph` so the synchronous `IGraphStorage`
      getters (`getEntityByName`, `getRelationsFor`, etc.) all return
      from the cache.
    - Write-through cache updates on `appendEntity` / `appendRelation`
      / `updateEntity`.
    - `saveGraph` is a truncate-and-reinsert in v1 (correct, simple;
      diff-based replacement deferred).
    - `appendEntity` uses `ON CONFLICT (name) DO UPDATE` so re-inserts
      are upserts — matches the SQLite backend's append-or-update
      semantics.
    - `appendRelation` uses `ON CONFLICT DO NOTHING` to dedup on the
      composite primary key.

  Dependency model: `pg` is declared as an **optional peer
  dependency** (`peerDependenciesMeta.pg.optional = true`). Users who
  don't need the postgres backend never see it. When a user requests
  the postgres backend without `pg` installed, the constructor surfaces
  a friendly error: `"The 'pg' package is required for the PostgreSQL
  backend but is not installed. Run: npm install pg @types/pg"`.

  Tests: `tests/unit/core/PostgreSQLStorage.test.ts` (17 tests) mocks
  the `pg` module with a tiny in-memory SQL interpreter that supports
  the five distinct statement shapes the storage class issues
  (DDL, TRUNCATE, INSERT entities, INSERT relations, SELECT *). All
  IGraphStorage contract surfaces covered: lazy load, cache hydration,
  append / update round-trip with v2.1.0 subclass-manager record fields,
  upsert idempotency, sync getters, clearCache, close. Real-database
  integration tests are intentionally separate from this unit suite —
  run with `MEMORYJS_TEST_PG_URL=postgres://...` against a real instance.

  Search & FTS: v1 ships LIKE-based search via the cache; the
  `to_tsvector` / `tsquery` path with GIN-indexed FTS is deferred to a
  follow-up.

## [2.5.0] - 2026-05-17

### Removed

- **16 test-only orphan modules + their test suites + 1 dependent
  benchmark.** Each module was implemented and unit-tested but never
  wired to a production code path, never re-exported via `src/index.ts`
  / `dist/index.d.ts`, never consumed by Memory-mcp. The dep-graph
  audit (`tools/create-dependency-graph --include-tests`) flagged them
  as test-island components; cross-referenced honestly against `src/`,
  `tests/`, `tools/`, the public `.d.ts`, and the Memory-mcp consumer
  before removal.

  Modules removed (and their tests, ~256 test cases):

  | Module | Path |
  |---|---|
  | IDatabaseAdapter | `src/adapters/IDatabaseAdapter.ts` |
  | IVectorDBAdapter | `src/adapters/IVectorDBAdapter.ts` |
  | EntityProxy | `src/core/EntityProxy.ts` |
  | BufferMmapBackend | `src/core/mmap/BufferMmapBackend.ts` |
  | WriteAheadLog | `src/core/WriteAheadLog.ts` |
  | AnomalyDetector | `src/features/AnomalyDetector.ts` |
  | CRDT | `src/features/CRDT.ts` |
  | BackgroundIndexer | `src/search/BackgroundIndexer.ts` |
  | LSH | `src/search/LSH.ts` |
  | Node2Vec | `src/search/Node2Vec.ts` |
  | PartitionedInvertedIndex | `src/search/PartitionedInvertedIndex.ts` |
  | QueryLanguage | `src/search/QueryLanguage.ts` |
  | SearchStream | `src/search/SearchStream.ts` |
  | SPARQL | `src/search/SPARQL.ts` |
  | SynonymManager | `src/search/SynonymManager.ts` |
  | BrotliCompressionAdapter | `src/utils/compression/BrotliCompressionAdapter.ts` |

  Also removed: `tests/performance/compression-adapter-benchmarks.test.ts`
  (depended on `BrotliCompressionAdapter`).

  **No public-API change**: `dist/index.d.ts` had zero hits for any
  of these symbols before removal. Anything reaching past the public
  surface (`import { ... } from '@danielsimonjr/memoryjs/dist/search/SPARQL.js'`)
  was always unsupported and would now break — but no in-house caller
  exists. Pre-removal test count: 7308. Post-removal: 7051 (256 tests
  removed, one unrelated `ObservationColumnStore` flake unchanged).

- **8 redundant `XxxMemoryEntity` type aliases** in
  `src/types/agent-memory.ts` (`FailureMemoryEntity`,
  `PlanMemoryEntity`, `ReflectionMemoryEntity`,
  `HeuristicMemoryEntity`, `ExclusionMemoryEntity`,
  `DecisionMemoryEntity`, `ProjectContextMemoryEntity`,
  `ToolAffordanceMemoryEntity`). Each was `type X = Y` indirection
  left over from a prior rename; the canonical `XxxEntity` names
  are unchanged and remain the public-API surface.

## [2.4.0] - 2026-05-17

### Added

- **`memory cache` subcommand group** (`src/cli/commands/cache.ts`):
  - **`cache stats`** — per-tier snapshot for the four global search
    caches (`basic` / `ranked` / `boolean` / `fuzzy`) showing
    `hits` / `misses` / `size` / `hitRate`. Stats are process-local — a
    fresh CLI invocation always sees zeros.
  - **`cache clear`** — bust all four search caches. Idempotent; safe
    after manual graph edits to drop stale results.
  - **`cache cleanup`** — sweep TTL-expired entries without dropping
    live ones.
- **`memory reindex`** (`src/cli/commands/reindex.ts`) — rebuild
  search-side indexes that get out of sync if the graph file is
  modified outside the running process. Rebuilds both the TF-IDF/BM25
  ranked index and the spell-checker vocabulary by default; `--ranked`
  or `--spell` to scope. Per-target timing in the JSON output. Each
  target failure is captured independently — a spell-rebuild crash
  doesn't mask a ranked-rebuild success.
  - **`ctx.rankedSearch` constructor caveat**: the default
    ManagerContext getter constructs `RankedSearch(storage)` without
    a `storageDir`, so `buildIndex()` refuses (`Index manager not
    initialized`). The reindex command constructs an ad-hoc
    `RankedSearch(ctx.storage, dirname(options.storage))` so the
    rebuild persists alongside the JSONL.
- **REPL extensions** (`src/cli/interactive.ts`): the
  `memory interactive` shell now recognises `check [--apply]`,
  `heuristics`, `spell <query>`, `cache [clear]`, and `reindex` so the
  live-debug flow stays useful through the v2.3.0+ surface.

### Tests

- `tests/unit/cli/cache-reindex.test.ts` (6 tests via commander
  `parseAsync`): cache stats four-tier shape, cache clear/cleanup,
  reindex default (both targets), reindex `--ranked`-only, reindex
  `--spell`-only.

## [2.3.0] - 2026-05-17

### Fixed

- **`OPTIONAL_PERSISTED_ENTITY_FIELDS` in `src/core/GraphStorage.ts`
  now admits the v2.1.0 subclass-manager record fields**
  (`heuristicRecord`, `decisionRecord`, `exclusionRule`,
  `projectContextRecord`, `toolAffordanceRecord`, plus the older
  `prospectiveRecord`, `failureRecord`, `planRecord`,
  `reflectionRecord`). The persistence allowlist was the sibling bug to
  the v2.1.1 `UpdateEntitySchema` strict-mode rejection: subclass
  managers wrote domain records via `createEntities`/`appendEntity`,
  but the allowlist silently stripped them on serialisation, so a
  reload of the JSONL returned base `Entity` shapes without the records
  and downstream `list()` / `match()` / `get()` calls returned empty.
  Surfaced while dogfooding the new `memory heuristic list` CLI
  subcommand against a smoke graph — heuristic created, persisted as a
  bare entity, list returned 0. 7302-test `npm run test:ci` suite stays
  green after the change.

### Added

- **`memory heuristic` subcommand group** — `add`, `list`, `count`,
  `get`, `match`, `reinforce`, `contradict`, `conflicts`, `remove`,
  `clear` over `ctx.heuristicManager`. JSON output. Fills the gap left
  by the smoke-only access route in v2.1.0.
- **`memory obs-dedup` subcommand group** — `find` and `find-jaccard`
  over `ctx.observationDedupManager` with `--entity-type` (single or
  comma-list), `--project-id`, `--session-id`, `--min-occurrences`
  (≥2), `--max-groups` filters.
- **`memory spell` subcommand group** — `suggest`, `rebuild`, `size`
  over `ctx.spellChecker`. `suggest` supports `--limit`,
  `--min-score`, `--max-distance`.
- **`memory check` repair command** — detects orphan relations (relation
  whose `from`/`to` references a missing entity), missing parents
  (entity whose `parentId` references a missing entity), and hierarchy
  cycles. Dry-run by default; `--apply` deletes orphan relations and
  clears missing parentIds. Cycles are always reported but never
  auto-repaired (no safe default for which edge to break). Exit code
  non-zero when issues exist without `--apply`; zero when issues are
  successfully repaired via `--apply`. Hierarchy cycle reporting
  attaches the cycling node to assist human review. New file:
  `src/cli/commands/check.ts`. Four-test suite at
  `tests/unit/cli/check.test.ts` exercises clean-graph,
  broken-graph-dry-run, broken-graph-apply (with on-disk verification),
  and clean-graph-apply (no-op) paths.

## [2.2.0] - 2026-05-17

### Added

- **CLI engineering surface — diagnostic + inspection commands** —
  Eight new top-level CLI subcommands turn `memory` / `memoryjs` into
  a fast troubleshooting tool that works directly against the library
  when the MCP server isn't responding. All commands emit JSON by
  default (pipe-friendly).

  **Diagnostic** (`src/cli/commands/diag.ts`):

  - **`memory diag`** — one-shot snapshot: memoryjs version, node
    runtime, platform/arch/pid, storage path + size + entity/relation
    counts, current ISO timestamp. Good first command when something
    feels off.
  - **`memory env`** — full catalog of memoryjs env vars with
    documented defaults vs resolved current values and a `set` flag.
    `--all` includes vars with no documented default. Mirrors the
    Environment Variables section of `CLAUDE.md`.
  - **`memory health`** — fast integrity checks: storage:loadGraph,
    entities:distinct-names, relations:no-orphans,
    hierarchy:no-cycles-no-missing-parents. Each check reports per-step
    duration; exits non-zero with a structured report if any check
    fails.
  - **`memory version`** — compact one-line JSON: `memoryjs`, `node`,
    `platform/arch`. Useful for piping into other tooling.

  **Inspection** (`src/cli/commands/inspect.ts`):

  - **`memory show <entity>`** — verbose snapshot: observations (via
    ObservationManager), outgoing + incoming relations, tags,
    importance, timestamps, parent, immediate children, full
    ancestors list. JSON output.
  - **`memory tree [root]`** — hierarchy tree. With explicit root,
    returns that subtree; without, all root entities. `--ascii`
    renders with ├── / └── connectors for human reading; default is
    nested JSON.
  - **`memory neighbors <entity>`** — incoming + outgoing relations
    with in/out degree counts.
  - **`memory size`** — graph + storage footprint: entity / relation
    / observation counts, distinct tag count, avg observations per
    entity, file byte size, line count.

  **REPL touch-up** (`src/cli/interactive.ts`): the existing
  `memory interactive` shell now recognises `show <name>`,
  `tree [root]`, `neighbors <name>`, `diag` / `health`, and `size` —
  same code path as the subcommands, modest ~80 line additions to
  keep the live-debug experience useful.

  **Tests**: `tests/unit/cli/diag.test.ts` (5 tests including a
  deliberately-broken graph with an orphan relation that fails the
  health check) + `tests/unit/cli/inspect.test.ts` (8 tests covering
  show / tree JSON / tree ASCII / neighbors / size against a seeded
  parent/child hierarchy). Both use commander's `parseAsync` in-process
  rather than spawning subprocesses.

  **Bugs caught during development:**

  - `getEntityByName` reads an in-memory `nameIndex` that's only
    hydrated by `loadGraph()`. The first draft of `snapshotEntity`,
    `buildTree`, and `neighbors` called the sync lookup without first
    awaiting the graph load, so every CLI invocation returned "entity
    not found" even against a populated graph. Fix: call `loadGraph`
    before the lookup. Tip: `entity get` worked because
    `entityManager.getEntity` loads on demand.
  - ASCII tree connector logic conflated "root has empty prefix" with
    "children of root have empty prefix" — children rendered at column
    zero with no `├──` / `└──` markers. Fix: track `isRoot` separately
    from `prefix`, so children of the root get connectors but no
    inherited indentation.

## [2.1.2] - 2026-05-16

### Added

- **`memory smoke` / `memoryjs smoke` CLI subcommand** —
  per-category end-to-end smoke test that exercises every major manager
  surface (entity, relation, observation, search ×3, tag, hierarchy,
  graph algorithms, IO export, analytics, validation, decision×3,
  heuristic×2, project context×2, tool affordance, exclusion,
  observation dedup, spell ×1). 30 steps run against a fresh temp graph
  in ~150 ms; flags: `--storage <path>` (override the temp dir),
  `--keep` (preserve the graph + print its path for interactive
  dogfooding), `--verbose` (print each step as it runs). Exit code is
  non-zero if any step fails. New file:
  `src/cli/commands/smoke.ts`; wired via `commands/index.ts`. Unit
  tests at `tests/unit/cli/smoke.test.ts` use commander's `parseAsync`
  instead of spawning a subprocess for fast in-process assertion.

## [2.1.1] - 2026-05-16

### Fixed

- **`UpdateEntitySchema` now uses `.passthrough()` instead of `.strict()`**
  so the v2.1.0 subclass managers (`DecisionManager`, `HeuristicManager`,
  `ProjectContextManager`, `ToolAffordanceManager`, `ExclusionManager`,
  `ObservationDedupManager`) can attach their domain-specific record
  fields (`decisionRecord`, `projectContext`, `heuristic`, `lastModified`,
  etc.) via `EntityManager.updateEntity()` without tripping
  `"Invalid update data"` validation errors. The bug surfaced as
  `accept_decision`, `reject_decision`, `supersede_decision`,
  `reinforce_heuristic`, `record_heuristic_contradiction`,
  `upsert_project_context` (post-create update path), and the
  `append_project_*` / `remove_project_*` / `clear_project_context`
  tools failing with `"Error: Invalid update data"` when consumed from
  Memory-mcp (memoryjs's own DecisionManager unit tests passed because
  they used a mock `EntityManager` that skipped validation — the real
  `EntityManager` path was never exercised end-to-end). 7282-test
  `npm run test:ci` suite stays green after the change. Discovered while
  writing handler tests for Memory-mcp v12.3.0's Phase 16 tool surface.

## [2.1.0] - 2026-05-15

Phase 3 of the memory-types expansion is fully shipped
(`do_not_remember` + Decision Rationale + Project Context) along with
3B.8 Heuristic Guidelines Manager, cross-entity Observation Dedup,
Tool Affordance (memory type + ToolCallObserver producer pipeline +
MCP adapter), Spell Correction, and REST Router rate-limit + pagination
helpers. Two soft-breaks (HeuristicManager storage-backed refactor —
the class was `@experimental`; `MemoryEngine.AddTurnResult.entity`
became optional, only matters on the opt-in `ExclusionManager` write-block
path) fit the project's `@experimental` / opt-in stability policy and
land in a minor bump.

### Breaking

- **`HeuristicManager` is now storage-backed** (Phase 3B.8a). Constructor
  signature changed from `new HeuristicManager()` to
  `new HeuristicManager(storage, entityManager)`. All write methods are
  now async — `add` returns `Promise<HeuristicId>` instead of `string`;
  `reinforce` / `recordContradiction` return a new discriminated
  `HeuristicUpdateResult` (`'updated' | 'not-found' | 'conflict' |
  'vanished-mid-update'`) — `'conflict'` surfaces `EntityManager.updateEntity`
  `VersionConflictError`, matching the #55 OCC pattern. `match` /
  `detectConflicts` / `list` / `size` are now async; `get(id)` stays sync
  via `storage.getEntityByName`. The class keeps its `@experimental` tag.
  Callers using `ctx.heuristicManager` (the new lazy getter — Added below)
  see no breakage. Direct `new HeuristicManager()` consumers — only the
  in-tree smoke test existed — must update construction + await calls.
- **`FailureManager` and `ReflectionManager` constructors now require an
  `EntityManager`** as the second positional argument
  (`new FailureManager(storage, entityManager, config?)` /
  `new ReflectionManager(storage, entityManager, config?)`). `markResolved`
  and `archive` now route their writes through `EntityManager.updateEntity`
  with `expectedVersion` OCC instead of `storage.updateEntity` directly,
  fixing the read-check-write race where two concurrent writers could each
  observe an open/unarchived entity and have the later write silently
  overwrite the earlier one's `reason` / `archivedAt`. Both result-type
  unions (`MarkResolvedResult` and `ArchiveReflectionResult`) gain a new
  `'conflict'` variant that surfaces when `VersionConflictError` is caught.
  Callers using `ctx.failureManager` / `ctx.reflectionManager` (the
  documented path) are unaffected — `ManagerContext` wires `entityManager`
  automatically. Direct-construction consumers must update call sites and
  handle the new `'conflict'` arm. Closes Sprint cross-cut #55.

### Changed

- **`PatternDetector.detectPatterns`** now accepts an optional `entityNames?: string[]`
  parameter parallel to `observations`. When provided, the returned
  `PatternResult.sourceEntities` lists the entities whose observations actually
  matched the pattern (deduplicated, sorted). Length mismatch throws. Omitting
  the argument preserves the previous `sourceEntities: []` behavior.
- **`ReflectionStage`** now narrows reflection `evidence` to entities that
  contributed observations to a qualifying pattern (`confidence >= minConfidence`),
  instead of attributing evidence to every scanned candidate. Closes Sprint 8
  follow-up #54.

### Added

- **`MCPToolObserverAdapter`** (`src/adapters/MCPToolObserverAdapter.ts`,
  Phase Tool C) — light MCP protocol shim. `wrapToolCall(envelope,
  handler)` extracts the tool name from the envelope (supports
  `{name}` / `{tool}` / `{method: 'tools/call', params: {name}}`
  shapes, falls back to `'unknown'`), runs the handler inside an
  `observeStart` / `observeComplete` window, and re-throws on error
  after `observeError`. Static `extractToolName(envelope)` exported
  for callers that want the name without observation. **Structural
  typing** — no `@modelcontextprotocol/sdk` dep added.
- **`ToolCallObserver`** (Phase Tool B) — canonical producer pipeline
  for `ToolAffordanceManager`. `observeStart(toolName, args?)` returns
  a `callId`; `observeComplete(callId, meta?)` / `observeError(callId,
  error)` / `observePartial(callId, reason)` close the observation,
  compute `durationMs`, and call `recordOutcome`. `cancel(callId)`
  drops the in-flight entry without recording. No-op on unknown
  `callId` (defensive — won't pollute stats with phantom outcomes).
  Public `events` EventEmitter fires `toolCall:start` /
  `toolCall:complete` / `toolCall:error` / `toolCall:partial` for
  telemetry. Exposed via `ctx.toolCallObserver` lazy getter (auto-wires
  `toolAffordanceManager`). Phase Tool C (MCP adapter) follows.
- **`ToolAffordanceManager` + `'tool_affordance'` memory type** (Phase
  Tool A, catalog Type 8) — per-tool rolling outcome statistics for
  adaptive tool selection. One record per `toolName`; entity name is
  `tool-affordance-${toolName}`. `recordOutcome(toolName, {outcome,
  errorMessage?, durationMs?})` creates on first call, appends to a
  rolling window (default 100; oldest dropped), recomputes
  `successRate`, refreshes `commonFailureModes` (top-N by frequency),
  updates `avgDurationMs`. `rollingStats(toolName)` returns the flat
  `{success_rate, total_calls, common_failure_modes, avg_duration_ms}`
  shape. `suggestTool(taskHint, {limit?, minScore?})` substring-matches
  against tool names and ranks by `successRate × recencyFactor`
  (recency decays linearly from 1.0 at ≤1 day to 0.1 at ≥30 days).
  `get(toolName)` sync via name index; `list()` enumerates; `remove()`
  drops. OCC-protected mutations; `VersionConflictError` re-thrown to
  the caller (no auto-retry — producers like the upcoming
  `ToolCallObserver` decide on retry policy). Exposed via
  `ctx.toolAffordanceManager` lazy getter. New types:
  `ToolAffordanceRecord`, `ToolAffordanceEntity`, `ToolAffordanceId`,
  `ToolCallOutcome`, `ToolAffordanceManagerConfig`, `RecordOutcomeInput`,
  `ToolAffordanceStats`, `SuggestToolOptions`, `ToolSuggestion`;
  `isToolAffordanceMemory` type guard. Phase Tool B (`ToolCallObserver`
  producer pipeline) follows.
- **`RateLimiter`** (`src/adapters/RateLimiter.ts`) — in-memory
  token-bucket rate limiter for REST handlers. `check(key)` consumes a
  token and returns `{ allowed, remaining, resetAt? }`. Bucket creation
  is lazy on first check; `prune(maxAgeMs)` drops stale buckets.
  Single-process; multi-host deployments need a shared backend (deferred).
- **`paginate` + `parsePaginationParams`** (`src/adapters/pagination.ts`) —
  composable pagination helpers. `parsePaginationParams(query, {maxLimit?,
  defaultLimit?})` falls back to defaults on garbage input; `paginate(items,
  params)` returns `{ page, total, nextCursor? }`. Default limit 50,
  max 200. Wired into `RestRouter.withDefaults` for `/entities` and
  `/search` — both now respect `?limit=&offset=` and surface
  `total` + `nextCursor` in responses.
- **`SpellChecker`** (`src/search/SpellChecker.ts`) — spell-correction layer
  over the existing `NGramIndex`. Two-stage: bigram Jaccard pre-filter
  (default `ngramSize: 2` — trigrams miss short transpositions like
  "alcie" → "alice") + Levenshtein re-rank for final ordering.
  `suggest(query, {limit?, minScore?, maxDistance?})` returns
  `Array<{correction, score, distance}>` sorted by score desc, distance
  asc. Vocabulary auto-built from entity names + tag values
  (configurable). Lazy on first `suggest()`; explicit `rebuild()` after
  bulk entity churn. Exposed via `ctx.spellChecker` lazy getter.
- **`ContextWindowManager.wakeUp` project-context layer** (Phase PC B) —
  `WakeUpOptions` gains `maxProjectContextTokens?: number` (default 300);
  `WakeUpResult` gains `projectContext: string` (empty when no
  `projectId` is supplied or no record exists). When `projectId` is set,
  `wakeUp` dynamic-imports `ProjectContextManager` (mirrors the L0 /
  L1.5 dynamic-import pattern), calls `forContext(projectId, {budgetChars})`,
  and includes the rendered prose in `totalTokens`. Consumers
  concatenate `projectContext` ABOVE `l0` for system-prompt assembly —
  the result type is flat. **Additive** (new field on `WakeUpResult`,
  not breaking).
- **`ProjectContextManager` + `'project_context'` memory type** (Phase 3
  Project Context, Phase PC A) — structured project-knowledge memory.
  One record per `projectId` (uniqueness enforced; entity name is
  `project-context-${projectId}`). Schema: `facts[]` / `conventions[]` /
  `commands[]` (name+command+purpose) / `glossary[]` (term+definition).
  `upsert(projectId, partial)` merges with append+dedup on arrays and
  overwrite on scalars; mutations OCC-protected via
  `EntityManager.updateEntity({expectedVersion})`. Typed appenders:
  `appendFact` / `appendConvention` / `appendCommand` /
  `appendGlossaryTerm`. Removers: `removeFact` / `removeConvention` /
  `removeCommand` (by name) / `removeGlossaryTerm` (by term). `clear()`
  wipes the four arrays but keeps the entity. `get(projectId)` is sync.
  `forContext(projectId, {budgetChars?})` formats the record as a prose
  summary for the Phase PC B `ContextWindowManager.wakeUp` L0 layer.
  Exposed via `ctx.projectContextManager` lazy getter. New public types:
  `ProjectContextRecord`, `ProjectContextEntity`,
  `ProjectContextCommand`, `ProjectContextGlossaryTerm`,
  `ProjectContextUpsertInput`, `ProjectContextManagerConfig`,
  `ForContextOptions`; new type guard `isProjectContextMemory`. Phase
  PC B (wakeUp integration) and Phase PC C (CLI + docs close) follow.
- **ADR markdown dual-write on `DecisionManager`** (Phase Dec B):
  - `exportAsAdrMarkdown(id)` — synchronous; renders a stored decision
    as ADR-format markdown (`# title`, `## Status`, `## Context`,
    `## Decision`, `## Consequences` bullet list, `## Alternatives`
    bullet list, optional `Supersedes:` link). Throws when the
    decision is not found.
  - `DecisionManager.parseAdrMarkdown(text)` — static; parses a
    hand-written or previously-exported ADR into a `DecisionInput`.
    Returns `null` when required `## Context` or `## Decision` sections
    are missing or empty. Status / supersedes in the markdown are
    informational only — imports flow through `propose()` and start as
    `'proposed'`. Bidirectional bridge between existing `docs/adrs/`
    markdown and the runtime store.
- **`DecisionManager` + `'decision'` memory type** (Phase 3 Decision
  Rationale, Phase Dec A) — runtime-queryable ADR-equivalent memory.
  `propose(input)` creates a `'proposed'` decision; lifecycle:
  proposed → accepted | rejected; accepted → superseded. All lifecycle
  mutations (`accept` / `reject` / `supersede`) route through
  `EntityManager.updateEntity({expectedVersion})` and return discriminated
  result types (`AcceptDecisionResult` / `RejectDecisionResult` /
  `SupersedeDecisionResult`) with `'conflict'` / `'illegal-transition'`
  / `'not-found'` / `'vanished-mid-update'` arms — matching the #55
  pattern across the agent-memory track. `findByContext(query)`
  substring-searches across `context` / `decision` / `consequences`.
  `getChain(id)` walks the `supersedes` link backward (cycle-protected)
  to the original proposal. `list({status?, sourceSessionId?,
  sourceProjectId?, limit?})` supports filtered enumeration. Exposed via
  `ctx.decisionManager` lazy getter. Phase Dec B (ADR markdown
  dual-write) and Phase Dec C (CLI + docs close) follow. New public
  types: `DecisionRecord`, `DecisionEntity`, `DecisionId`,
  `DecisionLifecycle`, `DecisionStatus`, `DecisionInput`,
  `DecisionEntityOptions`; new type guard `isDecisionMemory`.
- **Exclusion wiring on the two hot write paths** (Phase Excl B):
  - `MemoryEngine.addTurn` consults `exclusionManager.check(content)` before
    duplicate detection. When a rule matches, returns
    `{ blocked: true, blockedByRuleId, blockedReason?, duplicateDetected: false,
    importanceScore: 0 }` and emits `memoryEngine:writeBlocked`. No entity
    is created. `AddTurnResult.entity` is now `AgentEntity | undefined`
    (narrow on `!result.blocked`).
  - `WorkingMemoryManager.createWorkingMemory` consults the same check
    before the entropy gate; throws `MemoryWriteBlockedError` (new export
    from `src/utils/errors.ts`, lightweight pattern matching
    `LowEntropyContentError`) when a rule matches.
  - `MemoryEngineConfig` and `WorkingMemoryConfig` gain an optional
    `exclusionManager` field. `ManagerContext.memoryEngine` auto-wires
    `this.exclusionManager`; direct-construct `MemoryEngine` to opt out.
    `WorkingMemoryManager` consumers opt in via
    `agentMemory({ workingMemory: { exclusionManager } })`.
- **`ExclusionManager` + `'exclusion'` memory type** (Phase 3 `do_not_remember`,
  Phase Excl A) — user-supplied content-pattern exclusion rules.
  `add(input)` validates and (when `scope` is `'past-only'` or `'both'`)
  hard-deletes existing entities whose observations contain the
  pattern, returning the rule with `deletedCount` populated.
  `check(content, entityType?)` returns
  `{ blocked, ruleId?, reason? }` against active forward-blocking
  rules. `findMatchingMemories(input)` is a dry-run preview.
  `remove(id)` drops the rule but does NOT restore previously deleted
  memories (the contract is "user said forget"). Distinct from
  `PiiRedactor` (structural redaction) — this is free-form content
  filtering. **v1 ships `substring` matching only**; `regex` is
  deferred (ReDoS surface needs careful design). Exposed via
  `ctx.exclusionManager` lazy getter. Phase Excl B will wire
  `check()` into `MemoryEngine.addTurn` and `WorkingMemoryManager.add`.
  New public types: `ExclusionRule`, `ExclusionEntity`,
  `ExclusionMode`, `ExclusionScope`, `AddExclusionRuleInput`,
  `ExclusionCheckResult`; new type guard `isExclusionMemory`.
- **`ObservationDedupReportStage`** (Phase B) — diagnostic
  `PipelineStage` that calls `ObservationDedupManager.findDuplicateObservations`
  (and optionally `findJaccardDuplicates` when `includeJaccard: true`),
  emitting one `[info]`-prefixed entry per duplicate group on
  `StageResult.errors`. Mirrors `ReflectionStage`'s diagnostic convention
  — never mutates, `transformed` always 0. Not auto-registered on the
  default `ConsolidationPipeline`; consumers `registerStage()` explicitly
  when they want periodic reporting.
- **`ObservationDedupManager`** (Phase A) — read-only cross-entity
  duplicate-observation finder. Complementary to `MemoryEngine` (which
  is turn-/session-scoped, pre-write) and `CompressionManager.findDuplicates`
  (which groups whole similar entities). Surfaces observation *strings*
  that appear verbatim or near-verbatim across distinct entities.
  `findDuplicateObservations(filter?)` runs the SHA-256 exact tier;
  `findJaccardDuplicates(filter?)` runs the token-Jaccard tier
  (configurable `jaccardThreshold`, default 0.85). Filter supports
  `entityType` / `projectId` / `sessionId` scoping plus `minOccurrences`
  (default 2) and `maxGroups` (default 100) circuit-breakers. New public
  types: `DuplicateObservationOccurrence`, `DuplicateObservationGroup`,
  `ObservationDedupFilter`, `ObservationDedupManagerConfig`. Exposed via
  `ctx.observationDedupManager` lazy getter. Report-only — no mutations;
  merge/strip actions are deferred follow-ups.
- **`'heuristic'` memory type** (Phase 3B.8a) — added to `MEMORY_TYPES`
  with companion `HeuristicEntity`, `HeuristicId` (branded), `Heuristic`
  record (promoted from `HeuristicManager.ts` to `src/types/agent-memory.ts`),
  and `isHeuristicMemory` type guard. Heuristics now persist across
  process restarts.
- **`ctx.heuristicManager`** lazy getter on `ManagerContext`, wired with
  `(storage, entityManager)`. Closes the "not wired into ManagerContext"
  half of 3B.8.
- **`HeuristicExtractionStage`** (Phase 3B.8b) — pluggable `PipelineStage`
  that crystallises resolved `FailureRecord`s (with `resolvedReason` +
  `alternative_taken`) and qualifying `ReflectionRecord`s (with
  `experienceType` set and `generalization_confidence >= minConfidence`)
  into `HeuristicEntity` records. One heuristic per reflection
  `keyInsight`; content-hash dedup (`h_${sha256(condition|action)}`)
  makes repeat runs idempotent. Configurable `minConfidence` /
  `maxPerRun` / `failureConfidence` / `reflectionConfidenceCap`.
  `runOnResolution(failureId)` helper mirrors
  `ReflectionStage.runOnSessionEnd` for explicit single-failure passes.
  Not auto-registered on `ConsolidationPipeline` — construct and
  `registerStage()` explicitly (or call `runOnResolution` from a
  `markResolved` hook). Docs close (3B.8c, pending #70) follows.
- **`HeuristicManager.add` accepts an optional `id`** for content-addressed
  idempotency: if supplied and an entity with that id already exists,
  `add` returns the existing id without writing. Caller-managed
  `(condition, action)`-based ids — see `HeuristicExtractionStage` for
  the canonical sha256 pattern.
- **`ReflectionStageConfig.experienceExtractor`** (optional). When supplied,
  `ReflectionStage` builds a `TrajectoryCluster` from the qualifying
  candidates and uses `ExperienceExtractor.synthesizeExperience(cluster).type`
  as the new reflection's `experienceType`. Omitting it preserves the prior
  behavior (`experienceType` left undefined). Closes Sprint 8 follow-up #53.
- **`CollaborativeSynthesis.ConflictResolutionPolicy`** gains a
  `{ strategy: 'trust_level' }` variant. `resolveConflicts` now sorts
  candidates by categorical `TrustLevel` (via `inferTrustLevel(entity.source)`
  + `compareTrustLevel`) descending, with `lastModified` as recency tiebreak —
  mirroring `ConflictResolver.resolveTrustLevel`. Closes Sprint 6 follow-up #51.

## [2.0.0] - 2026-05-14

Major release. Bundles the Phase 2 memory-types expansion (Sprints 4–8 —
all additive) and a seven-theme function/API-call consistency &
efficiency pass driven by an RLM audit. Four of the seven audit themes
carry **breaking changes**; see the Migration guide below.

### Migration from 1.x

All breaking changes are small, mechanical call-site updates — full
detail in each theme's entry below.

- **`async` removed from 3 methods** (Theme 3). `AccessTracker.getAccessStats`
  now returns `AccessStats` (was `Promise<AccessStats>`), `AccessTracker.flush`
  returns `void`, `ConsolidationPipeline.isPromotionEligible` returns
  `boolean`. → Drop `await` from calls; rewrite any `.then()`/`.catch()`/
  `.resolves` on their results as synchronous. (`await` on a non-Promise is
  harmless, so plain `await`-ed call sites keep working.)
- **Absent-value sentinel is now `undefined`, not `null`** (Theme 5), on
  `AgentMemoryManager.copyMemory`/`mergeCrossAgent`,
  `MultiAgentMemoryManager.transferMemory`/`copyMemory`/`mergeCrossAgent`,
  `ProcedureStore.load`, `OptimizedInvertedIndex.getPostingList`,
  `TFIDFIndexManager.loadIndex`/`getIndex`,
  `TemporalQueryParser.parseTemporalExpression`. → Replace `=== null` /
  `!== null` checks on their results with `=== undefined` / `!== undefined`
  (or loose `== null` / `!= null`, which catch both). Truthy checks are
  unaffected.
- **`listRefs` filter unwrapped** (Theme 6) on `RefIndex` and
  `EntityManager`. → `listRefs({ entityName: 'X' })` becomes
  `listRefs('X')`; `listRefs()` with no argument is unchanged.
- **`BM25Search.remove()` removed** (Theme 7). → Use `removeDocument()` —
  identical signature and behaviour.

Non-breaking-but-notable: a new `Result<T, E>` type (`src/types/result.ts`)
and a documented error-handling policy (`CONTRIBUTING.md`) — see Theme 1.

### Removed (API audit Theme 7: naming-verb consistency) — **BREAKING**

Theme 7 was the most opinion-laden audit finding, and verification bore
that out — 7 of its 9 claims are defensible **style judgment calls**, not
defects (the codebase is internally consistent on un-prefixed accessors
like `stats()`/`size()`/`health()`, on algorithm acronyms `bfs`/`dfs`,
and on fluent-builder prepositions), and 1 is a **false positive**:
`SQLiteBackend`'s `get_weighted` / `delete_session` / `list_sessions`
`snake_case` is *interface-mandated* and explicitly documented in
`MemoryBackend.ts` as a deliberate verbatim match to the Context Engine
PRD spec (MEM-04) — renaming would break that alignment.

One genuine fix:

- **`BM25Search.remove()` removed** — it was an undocumented legacy alias;
  `removeDocument()` (which had merely delegated to it) is the preferred
  name and now carries the implementation directly. **Migration:**
  replace `bm25.remove(name)` with `bm25.removeDocument(name)` — identical
  signature and behaviour.

Verified: typecheck + lint exit 0; `BM25Search` suite 28/28.

### Changed (API audit Theme 6: parameter-style consistency) — **BREAKING**

Verification of the audit's 10 flagged "parameter-style inconsistency"
classes against the audit's *own* rule (positional for ≤3 required
params; options object for 4+ params or any optional param) found **8 of
10 were false positives** — methods with optional params correctly use a
trailing options object, and the "mixed within a class" the audit
flagged is each method correctly matching its own shape. (`SearchCache`
was misread entirely — its `Record<string, unknown>` parameter is a
schema-less *cache key*, not an options bag.) `PartialIndexAdvisor.record`
was deliberately left alone — `FilterObservation` is a cohesive *named
domain type*, not an options bag; unwrapping it would destroy a
meaningful abstraction.

One genuine fix — a single optional field needlessly wrapped in an object,
the lone outlier in two otherwise-positional classes:

- **`RefIndex.listRefs`** and **`EntityManager.listRefs`**: `listRefs(filter?: { entityName?: string })` → `listRefs(entityName?: string)`.

**Migration:** `listRefs({ entityName: 'X' })` → `listRefs('X')`; `listRefs()` (no filter) is unchanged.

Verified: typecheck + lint exit 0; RefIndex + EntityManager + ArtifactManager suites 163/163.

### Changed (API audit Theme 5: absent-value sentinel standardized to `undefined`) — **BREAKING**

Applies the Theme 1 policy: "absent value" is signalled with `T | undefined`,
never `T | null`. Six methods (verified — the audit's seventh claim,
`MemoryMonitor.getComponentUsage`, was already `T | undefined`) converted,
with every call site updated:

- `AgentMemoryManager.copyMemory` / `mergeCrossAgent`
- `MultiAgentMemoryManager.transferMemory` / `copyMemory` / `mergeCrossAgent`
- `ProcedureStore.load` (+ `ProcedureManager.getProcedure`, which propagated the type)
- `OptimizedInvertedIndex.getPostingList`
- `TFIDFIndexManager.loadIndex` / `getIndex` — the private `index` field and `isInitialized()` (`this.index !== null`) were converted in lockstep so the guard didn't silently break; `RankedSearch.ensureIndexLoaded` propagated
- `TemporalQueryParser.parseTemporalExpression` (+ its private `parseCustomPattern` / `parseWithChrono` helpers)

**Migration:** these methods now return `undefined` instead of `null` for the
absent case. Replace `=== null` / `!== null` checks on their results with
`=== undefined` / `!== undefined` (or loose `== null` / `!= null`, which
catch both). Truthy checks (`if (result)`, `if (!result)`) are unaffected.

Two related findings were investigated and left for follow-up tasks (both
judgment-heavy, not mechanical): `MultiAgentMemoryManager` mixes `throw`
(`registerAgent`, `unregisterAgent`) with absent-return (`transferMemory`,
`copyMemory`, ...) for arguably the same failure category; and
`BatchTransaction`'s fluent `return this` methods share verb names with
`TransactionManager`'s `void`-returning counterparts. Recorded on #64.

Verified: typecheck + lint exit 0; agent + search regression 3352/3352.

### Added (API audit Theme 1: error-signalling contract)

The RLM audit's #1 finding was that four error-signalling styles —
`throw` / `return null` / discriminated union / **silent** — coexist with
no documented rule, mixed even within single classes. Theme 1 establishes
the **contract**; the call-site migration is follow-up work (the
`null` → `undefined` mechanical pass is Theme 5 / #64).

- **`Result<T, E>`** (`src/types/result.ts`) — a discriminated-union return
  type for *expected* domain failures, exported from the types barrel.
  Discriminated on an `ok` boolean so callers narrow with a plain
  `if (result.ok)`. Ships with `ok()` / `err()` constructors, `isOk()` /
  `isErr()` type guards, and `unwrap()` / `unwrapOr()` / `mapOk()` helpers.
  11 unit tests.
- **`CONTRIBUTING.md` > Error Handling** — expanded from three bullets to
  the full policy: (1) `throw` (custom `utils/errors.ts` classes) for
  programmer errors; (2) `return Result<T, E>` for expected domain
  failures the caller should branch on — existing discriminated unions
  like `MarkResolvedResult` / `CancelResult` follow the same spirit;
  (3) never swallow silently — re-emit on an error channel, or mark a
  deliberate discard with an `eslint-disable` + reason; (4) the
  absent-value sentinel is `T | undefined`, never `T | null`.

This is additive — no existing signatures changed. Subsequent themes and
follow-up tasks migrate call sites onto the contract.

### Changed (API audit Theme 3: needless async) — **BREAKING**

Removed the `async` keyword from six methods that had no `await` in their
bodies and weren't bound by any async interface — they were gratuitously
wrapping synchronous work in a Promise + microtask.

- **`AccessTracker.getAccessStats(name)`** — now returns `AccessStats` (was `Promise<AccessStats>`). **Breaking.**
- **`AccessTracker.flush()`** — now returns `void` (was `Promise<void>`). **Breaking.**
- **`ConsolidationPipeline.isPromotionEligible(...)`** — now returns `boolean` (was `Promise<boolean>`). **Breaking.**
- `PlanManager.loadPlanMutable` / `loadPlanReadonly` — private; now sync (`structuredClone` + an O(1) lookup were already synchronous). Internal call sites updated. Non-breaking.
- `ParallelSearchExecutor.executeSymbolicLayer` — private; symbolic search is synchronous. `withCancel`'s `work` param widened to `() => R | Promise<R>` (`Promise.resolve(work())` normalises both) so it still accepts the async layers. Non-breaking.

**Migration:** drop `await` from calls to `getAccessStats` / `flush` / `isPromotionEligible` — `await` on a non-Promise is harmless, so existing `await`-ed call sites keep working, but `.then()`/`.catch()`/`.resolves` on their results must be rewritten as synchronous.

The audit also recommended enabling `@typescript-eslint/require-await` project-wide — **this was assessed and rejected.** Verification found ~31 of the ~45-65 methods it would flag are *interface-conformance* async (`InMemoryColumnStore`/`InMemoryDatabaseAdapter`/`InMemoryTier`/`LRUHotTier`/`InMemoryVectorAdapter`/`BufferMmapBackend` etc. — in-memory implementations of `IColumnStore`/`IDatabaseAdapter`/`IIndexTier`/`IVectorDBAdapter`/`IMmapBackend` whose sibling implementations do real I/O). Those are `async`-with-no-`await` *correctly*; a global rule would force ~31 boilerplate `eslint-disable` comments onto correct-by-design code — noise, not consistency. Two further audit items were also dropped: `EpisodicMemoryManager.iterateForward`/`iterateBackward` (false positive — they `await getTimeline`), and four "returns-a-promise-without-await" methods (`ReflectionManager.getAll`, `SemanticSearch.isAvailable`, `BatchProcessor.processWithRetry`, `TFIDFIndexManager.updateIndex` — functionally fine; removing `async` there carries a subtle sync-throw-vs-reject behaviour change not worth a microtask).

Verified: typecheck + lint exit 0; agent + search + ManagerContext regression 3469/3469.

### Changed (performance — API audit Theme 2: redundant loadGraph() / O(n) scans)

Eleven behavior-preserving fixes from the RLM function/API-call audit
(2026-05-14, Theme 2). All keep output identical.

- **`ContextWindowManager.retrieveWithBudgetAllocation`** — loads the graph once and threads the snapshot into `retrieveWorkingMemory` / `retrieveEpisodicRecent` / `retrieveSemanticRelevant` (optional `graph?: ReadonlyKnowledgeGraph` param, default-load fallback). 3 loads → 1.
- **`MemoryEngine.checkDuplicate`** — same pattern: one load threaded into the three tier checks. Up to 3 → 1.
- **`EpisodicMemoryManager.getEpisodeCount`** — implemented directly as load → filter → count, dropping the O(n log n) sort it inherited from `getTimeline` (the count never used the ordering).
- **`ConsolidationPipeline.findDuplicates`** — added a per-entity observation-token fingerprint; pairs that provably score 0 (different `entityType` or no shared token) are skipped before the expensive similarity comparison. Guarded with `threshold > 0`; pair iteration order — and the stable sort — unchanged.
- **`EntityManager.getVersionChain`** — replaced a `getEntity()` call (loadGraph + O(n) find) with O(1) `getEntityByName()`. 2 loads → 1.
- **`HierarchyManager.getAncestors` / `getDescendants` / `wouldCreateCycle`** — build a `Map<name,Entity>` / `Map<parentId,Entity[]>` once, then O(1) lookups in the traversal loops instead of `.find` / `.filter` per level (O(depth×n) → O(depth)).
- **`GraphTraversal.calculatePageRank`** — builds an `inLinks` Map once before the iteration loop instead of calling `getRelationsTo()` per entity per iteration.
- **`TagManager`** / **`SavedSearchManager`** — added lazy in-memory caches (plus an O(1) name index for saved searches) so reads no longer re-deserialise the JSONL sidecar on every call. The `save*` methods invalidate the cache on a write failure (e.g. EPERM under a Dropbox lock) so cache and disk can't durably diverge; `list*` methods return a shallow copy so callers can't corrupt the cached array.
- **`SemanticSearch`** — `search` / `findSimilar` share a `buildEntityMap` helper instead of two identical inline build loops.
- **`AnalyticsManager.getGraphStats`** — accepts an optional `preloadedGraph`; the CLI `maintenance stats` action now loads the graph once and passes it, merging two iteration passes into one.

Audit claims were verified before fixing — three rejected: **#5** (`ProspectiveMemoryManager` schedule loads — overstated, at most one load and only on the `sessionId` path), **#8** (`SQLiteStorage` relation queries — `RelationIndex` already gives O(1) for the JSONL backend), and **#2** (`DreamEngine.runDreamCycle` "5 redundant loads") — the latter rejected *after* code review caught that the per-phase reloads are load-*after-mutate*: phases mutate the graph, so a single shared snapshot would let a later phase resurrect data an earlier phase pruned. The DreamEngine change was reverted.

Reviewed: code-reviewer caught the DreamEngine regression (reverted) and a cache-vs-disk divergence risk in the two new caches (fixed via catch-and-invalidate). Code-simplifier — extracted a `HierarchyManager.indexByName` helper, trimmed a comment. Verified: typecheck + lint exit 0; agent + core + features + search regression 5007/5009 (the two failures are the pre-existing Windows temp-dir parallel-contention flakes — `columns-review-fixes` + `segments-review-fixes` — both pass in isolation, neither touches a Theme-2 file).

### Changed (performance — API audit Theme 4: batch-vs-loop)

Eight behavior-preserving performance fixes from the RLM function/API-call
audit (2026-05-14, Theme 4). All keep output identical — only faster.

- **`OptimizedInvertedIndex`** — added a `docToTerms` reverse index; `addDocument` / `removeDocument` / `clear` now touch only a document's own posting lists instead of scanning every list (O(V·n) → O(terms·n) per mutation).
- **`searchAlgorithms.calculateTFIDF`** — tokenizes each document once and reuses `calculateIDFFromTokenSets` instead of re-tokenizing every document on every term lookup.
- **`indexes.getEntitiesWithAllWords`** — multi-word intersection now sorts posting sets by size and iterates the smallest, instead of spreading a `Set` to an array each iteration.
- **`QueryCostEstimator.recommendMethod`** — hoists `getRecommendedMethodOnly` out of the per-method loop (was O(N²) — each `estimateMethod` recomputed it; now O(N)).
- **`SearchCache`** — dropped the `accessOrder: string[]` array and its O(n) `removeFromAccessOrder`; LRU order now rides on the backing `Map`'s insertion order (get = delete+re-set, evict = first key) — all LRU ops O(1).
- **`Node2Vec.topKSimilar`** — replaced the full O(V log V) sort with a bounded size-k min-heap (O(V log k)); tie-break (score desc, then iteration index) reproduces the previous stable-sort-then-slice exactly.
- **`EntityValidator.validateAll`** — parallelized with `Promise.all` instead of a sequential `await` loop (`validate()` has no shared mutable state; result order preserved).
- **`RefIndex.purgeEntities(names[])`** — new batch method (single mutex acquire + single sidecar rewrite); `EntityManager.deleteEntities` calls it once instead of looping `purgeEntity` per name. `purgeEntity` (single) retained for existing callers.

Audit claims #1 (`TFIDFIndexManager` IDF recalc), #5 (`SemanticSearch.indexAll` fallback) and #7 (`QueryPlanCache` eviction loop) were **verified and rejected**: `recalculateAllIDF` on add/remove is *correct* because `IDF = log(N/df)` depends on the total document count N (the suggested "fix" would have introduced a stale-IDF bug); the `indexAll` fallback is intentional post-batch-failure degradation; `evictIfNeeded` early-returns O(1) when under capacity.

Reviewed: code-reviewer — "nothing blocks commit," all 8 confirmed behavior-preserving (confidence 80-90). Code-simplifier — comment-density trims applied. Verified: typecheck + lint exit 0; search + core + utils regression 3981/3981 (two pre-existing Windows temp-dir parallel-contention flakes excluded — `columns-review-fixes` and `segments-review-fixes`, both pass in isolation, neither touches a Theme-4 file).

### Fixed (SchemaValidator.validateAll silently dropped duplicate-named entities)

- **`SchemaValidator.validateAll`** keyed its `Map<string, EntityValidationResult>` by `entity.name`, so two entities sharing a name silently overwrote each other — a validator hiding the exact problem it exists to catch. It now tracks name counts and pushes an explicit `unique-name` validation error (`isValid: false`) onto every kept result whose name is duplicated. Behavior change: on a duplicate name the *first* occurrence's schema result is kept (was: last). No production callers — only the test surface used `validateAll` — so this is a pure correctness improvement, not an API break.
- Surfaced by the RLM function/API-call consistency audit (2026-05-14, audit Theme 4). The audit also flagged `SQLiteVectorStore.add/remove/clear` and `WorkerPoolManager.resetInstance` as silent-failure candidates; both were **verified as false positives** — `better-sqlite3`'s embedding methods are synchronous `: void` (no floating promise), and `resetInstance` is a test-only helper whose `.catch()` swallow is deliberate and commented. The remaining audit themes are tracked as tasks for later prioritization.

### Added (lint: no-unused-updateentity-return rule)

- **New project-local ESLint rule `memoryjs/no-unused-updateentity-return`** (`eslint-rules/no-unused-updateentity-return.mjs`, wired as `error` in `eslint.config.mjs`). Flags any `storage.updateEntity(...)` call whose `Promise<boolean>` return is discarded — that boolean signals whether the entity still existed (`false` = vanished mid-update). Ignoring it was the recurring "silent-failure" pattern caught by review agents across Phase 2 Sprints 2/4/5/8. Name-based: matches receivers resolving to `storage` / `this.storage` / `*.storage`; deliberately does not flag `entityManager.updateEntity` (returns an `Entity`, different contract). 15 `RuleTester` cases in `tests/unit/eslint/no-unused-updateentity-return.test.ts`.
- **Triaged all 31 flagged call sites** — every discard is now a conscious decision:
  - **4 real fixes.** `ConsolidationPipeline.mergeMemories` now captures the survivor-write boolean and **throws before the destructive delete-others step** if it failed (was: silent — would delete the merged entities with no survivor to hold their data). `ProspectiveMemoryManager.cancel` returns `'not-found'` when the write races a delete (`CancelResult` already modelled it); `expireOverdue` and `applyTagRelated` gate their count / returned-names list on the boolean so they only report transitions that actually persisted.
  - **27 explicit waivers** (`// eslint-disable-next-line ... -- <reason>`), in three reason categories: background dream-sweep writes (best-effort over a graph snapshot, reconciled next cycle); best-effort metadata / telemetry writes on void methods; and ~14 sites where the entity is existence-checked at method entry and closing the microtask-gap TOCTOU race properly needs a storage-level atomic check-and-set — those waivers name **task #55** (`storage.updateEntityIf`) as the systemic fix, giving #55 a precise grep target. Scattering 17 inconsistent local `throw`s was rejected in favour of the one primitive.
- **Reviewed**: code-reviewer — ship-ready, one cosmetic finding (stale `mergeEntities` → `mergeMemories` in a throw message) applied; confirmed the `mergeMemories` throw is safe (the sole internal caller wraps it in try/catch). Code-simplifier — "nothing meaningful to change."
- **Verification**: `npm run lint` exit 0, `npm run typecheck` exit 0, `RuleTester` 15/15, broad regression 3354/3354 (one transient Windows temp-dir flake in an untouched columnar-store test, passes 12/12 in isolation).

### Fixed (pre-existing lint debt)

- **`src/core/SQLiteStorage.ts`** — four `console.warn` calls in `rowToEntity` / `rowToRelation` (malformed-JSON salvage paths) now route through the project `logger` like the rest of the file. They predated the `no-console` rule and had gone unnoticed because the sprint work gated on `typecheck` + `vitest` rather than `npm run lint`.
- **`src/core/GraphStorage.ts`** — the JSONL line parser's `let item: any` is replaced with a `JsonlLine` discriminated union (`{ type: 'entity' } & Entity | { type: 'relation' } & Relation`); narrowing on `item.type` also removes the two downstream `as Entity` / `as Relation` casts. Resolves the lone `@typescript-eslint/no-explicit-any` violation.
- These were surfaced (not caused) while wiring the new `memoryjs/no-unused-updateentity-return` rule — `npm run lint` exits 0 again.

### Changed (MemoryType literal deduplication)

- **`MEMORY_TYPES` const tuple** is now the single source of truth for the memory-type slot set in `src/types/agent-memory.ts`. `MemoryType` is derived via `(typeof MEMORY_TYPES)[number]` instead of a hand-written string union, and `isAgentEntity` checks membership against `MEMORY_TYPES` instead of a duplicated inline literal array. Previously the union and the guard's allowlist were maintained separately and drifted twice (when `'plan'` and `'reflection'` were added). Exported from the types barrel as a runtime value — convention-matches the existing `ENTITY_STATUS_TRANSITIONS` const-tuple.
- **Drift-guard test**: the `isAgentEntity` "all memory types" test now iterates `MEMORY_TYPES` rather than a hand-listed subset (it had gone stale — covered only 4 of 8 slots). New `MEMORY_TYPES` test pins the exact slot set.
- **Reviewed**: code-reviewer — zero findings ≥70 confidence (union equivalence, `as readonly string[]` cast soundness, and public-export convention-fit all verified). Code-simplifier collapsed an over-specified 3-test block to 1 tight assertion (typecheck already covers the compile-time assignability the dropped tests restated at runtime).
- **Verification**: `npm run typecheck` exit 0; 1989/1989 sibling regression across types + agent + ManagerContext suites (68 files); refactor's own test file 68/68. No behavior change.

### Added (Reflection Log scheduled pass — Phase 2 Sprint 8)

- **`MemoryType` union extended with `'reflection'`**: closes Phase 2 Sprint 8 of the memory-types expansion (see [`docs/roadmap/MEMORY_TYPES_EXPANSION_PHASE_2.md`](docs/roadmap/MEMORY_TYPES_EXPANSION_PHASE_2.md) §4 Priority 2 / Type 10). Catalog Type 10 (Reflection Log) closure: existing pattern/trajectory/experience scaffolding (`PatternDetector`, `TrajectoryCompressor`, `ExperienceExtractor`) now has an explicit `ReflectionRecord` schema and a scheduled pass that produces them. **Additive** by design — reflections sit as a derived layer alongside their evidence entities; episodic observations remain queryable.
- **New types** in `src/types/agent-memory.ts`:
  - `ReflectionId = string & { readonly __reflectionId: unique symbol }` — branded; minted via `reflection-${Date.now()}-${shortRandom}`
  - `ReflectionScope = 'session' | 'project' | 'global'` — retrieval-scope discriminator
  - `ReflectionRecord` with `id` / `timestamp` / `scope` / `summary` / `keyInsights: string[]` / `evidence: string[]` (non-empty) / `generalization_confidence` ∈ `[0, 1]` / optional `experienceType` / `sourceSessionId` / `sourceProjectId` / `evidenceHash` (SHA-256 of `scope|sorted(evidence)` powering Tier-1 dedup) / `archived?` soft-delete state
  - `ReflectionEntity` extending `AgentEntity`; `isReflectionMemory` type guard (also requires `Array.isArray(reflectionRecord.evidence)` per silent-failure review); `ReflectionMemoryEntity` alias
- **`ReflectionManager`** in `src/agent/ReflectionManager.ts`:
  - `create(input, options?)` — validates non-empty evidence + summary, range-checks `generalization_confidence`, computes content-hash and short-circuits to existing record on dedup hit
  - `list(options?)` — filter by `scope` / `sourceSessionId` / `sourceProjectId` / `minConfidence` / `includeArchived` / `limit`
  - `getAll()` — convenience wrapper (`includeArchived: true`)
  - `getRelevantForSession(sessionId, options?)` — returns reflections matching `sourceSessionId === sessionId` OR overlapping `evidence ∩ sessionEntityNames`; confidence-sorted; `defaultRelevanceLimit` 10
  - `archive(id)` — returns `ArchiveReflectionResult` (`'archived' | 'not-found' | 'already-archived' | 'vanished-mid-update'`); branches on `storage.updateEntity`'s `Promise<boolean>` per the recurring Sprint 2/4/5/6 silent-failure pattern
  - `loadAllRecords` errors are wrapped with `ReflectionManager.loadAllRecords:` prefix so subsystem attribution survives a `storage.loadGraph` failure (per silent-failure review)
- **`ReflectionStage`** appended to `src/agent/ConsolidationPipeline.ts`:
  - Self-sufficient `PipelineStage` (mirrors `ProspectivePromotionStage`); scans storage directly, ignores the `entities` argument
  - `process(_, _)` runs over all episodic + semantic entities; `runOnSessionEnd(sessionId)` scopes to one session and stamps `sourceSessionId` on the resulting reflection. Empty/whitespace `sessionId` throws per silent-failure review
  - Pipeline: gather observations (max-per-run circuit breaker, default 500) → `PatternDetector.detectPatterns` → early-return on no patterns or `maxConfidence < minConfidence` (default 0.4), surfacing reason via `[info]`-prefixed entry in `StageResult.errors` so callers can distinguish "no candidates" from "candidates existed but didn't qualify" → `TrajectoryCompressor.distill` → `generalization_confidence = clamp(min(1 - compressionRatio, maxPatternConfidence), 0, 1)` (defensive clamp covers `compressionRatio` escape from `[0, 1]` per code-reviewer finding) → `ReflectionManager.create` (dedup at write layer means re-running the stage is idempotent)
- **`ctx.reflectionManager`** lazy getter on `ManagerContext`. `ReflectionStage` is NOT auto-registered on the default pipeline (it needs an injected `TrajectoryCompressor` which itself needs a `ContextWindowManager`); construct it explicitly and either invoke `runOnSessionEnd(sessionId)` from session-end handlers or register it on a `ConsolidationPipeline` instance
- **Aliased export** `ReflectionMemoryManager` at `src/agent/index.ts` to avoid public-surface collision with `src/search/ReflectionManager` (progressive query refinement — predates this module)
- **29 new tests**: `tests/unit/agent/ReflectionManager.test.ts` (19 — `create` validation + dedup / `list` filters / `getRelevantForSession` overlap + minConfidence / `archive` discriminated returns / type-guard) + `tests/unit/agent/ReflectionStage.test.ts` (10 — name / empty-graph / below-threshold `[info]` skip / happy path / confidence-clamp / `runOnSessionEnd` scope + empty-sessionId guard / dedup-idempotency / `create`-throw error surfacing / zero-candidate-no-info-errors-emitted)
- **Reviewed**: pre-implementation `feature-dev:code-architect` produced the integration blueprint with four ADR-level questions (supersession / confidence gate / scheduling trigger / dedup) — all user-locked to recommendations. Post-implementation: code-reviewer flagged 1 IMPORTANT (`compressionRatio` escape clamp — applied), 1 IMPORTANT (`validateNonEmpty` convention drift — applied), 1 NOTE (archive race matches `FailureManager` parity — deferred); silent-failure-hunter flagged 1 HIGH (`runOnSessionEnd('')` guard — applied), 1 MEDIUM (`[info]` skip reason — applied), 3 LOWs (`Array.isArray(evidence)` guard / `loadAllRecords` error wrap — applied; `create` dedup-hit signal — deferred as API design question). Code-simplifier flagged 8 micro-cleanups; 2 applied (typed `compression`, drop redundant Set), 6 deferred (would undo prior fixes, scope-creep on `MemoryType` literal extraction, or sibling-parity arguments)
- **Verification**: 29/29 Sprint 8 + 1986/1986 across agent + types + ManagerContext suites; typecheck clean

### Added (Trust Hierarchy formalization — Phase 2 Sprint 6, partial)

- **`TrustLevel` discriminated union** on `MemorySource.trustLevel?:` — catalog Type 12 (Provenance) closure. Closes the type+backfill+ConflictResolver-strategy portion of Phase 2 Sprint 6 per scope cut; `CollaborativeSynthesis.resolveConflicts` ordering integration deferred to a follow-up sprint (it's a separate consumer surface and benefits from letting the type bake first). Catalog framing of trust as **categorical** (not scalar) lifts conflict resolution from `0..1` numeric compare to explicit ordering: "user-authored beats tool-verified regardless of recency" stops being a `>` against a magic constant.
- **New types/functions** in `src/types/agent-memory.ts`:
  - `TrustLevel = 'ground-truth' | 'verified' | 'inferred' | 'unverified'`
  - `TRUST_LEVEL_ORDER: Record<TrustLevel, number>` — `@internal`-tagged so client code prefers `compareTrustLevel` over numeric escape-hatch comparisons (per type-design review)
  - `compareTrustLevel(a, b)` — standard sort comparator (negative / 0 / positive)
  - `DEFAULT_TRUST_THRESHOLDS` — exported const so deployments can override `told: 0.9` / `observed: 0.8` / `consolidated: 0.7` without forking (per type-design review on fenced-off thresholds)
  - `inferTrustLevel(source)` — total function (`MemorySource | undefined → TrustLevel`); precedence: explicit `source.trustLevel` → NaN/non-finite reliability guard → method-based mapping → undefined source → `'unverified'`. The NaN guard is load-bearing: `NaN >= 0.9` silently evaluates `false`, which without the guard would coerce malformed `'told'` records to `'verified'` (actively misleading; caught by silent-failure-hunter)
  - `MemorySource.trustLevel?:` field added; explicit value takes precedence over inference
- **`'trust_level'` `ConflictStrategy`** added to the union; new private `ConflictResolver.resolveTrustLevel(memories)` resolves by highest categorical `TrustLevel`, with `lastModified → createdAt` recency tiebreak within tier. Empty-array guard throws `'resolveTrustLevel: empty memories array'` (defensive against future direct callers; safe under current `resolveConflict` since the caller guards length earlier)
- **18 new tests**: `tests/unit/types/trust-level.test.ts` (14 — ordering / explicit-takes-precedence / per-method mapping / NaN+infinite+undefined-reliability defensive / undefined-source) + 4 new cases in `tests/unit/agent/ConflictResolver.test.ts` (highest-trust wins / explicit `source.trustLevel` overrides inferred / recency tiebreak at same tier / fallback to `'unverified'` when `source` missing)
- **Reviewed**: type-design-analyzer flagged 1 MEDIUM (`DEFAULT_TRUST_THRESHOLDS` extraction — applied), 1 MEDIUM (`@internal` on `TRUST_LEVEL_ORDER` — applied), 1 LOW (`readonly` on `trustLevel?:` — deferred for consistency with sibling `MemorySource` fields); silent-failure-hunter flagged 1 HIGH (NaN guard — applied), 1 MEDIUM (`resolveTrustLevel` empty-array guard — applied), 1 MEDIUM (`undefined`-source warning — deferred: missing source is the **designed** total-function contract, not a bug; logging from `types/` would couple types to runtime), 1 LOW (epoch fallback log — deferred: matches existing `resolveMostRecent` convention). Code-simplifier flagged 5 micro-cleanups; 1 applied (import consolidation), 4 deferred (recompute-in-reduce, epoch sentinel, JSDoc tweaks — all below noise floor)
- **Verification**: 31/31 Sprint 6 + 1957/1957 across agent + types + ManagerContext suites; typecheck clean

### Added (Plan / Goal Stack — Phase 2 Sprint 5)

- **`MemoryType` union extended with `'plan'`**: closes Phase 2 Sprint 5 of the memory-types expansion (see [`docs/roadmap/MEMORY_TYPES_EXPANSION_PHASE_2.md`](docs/roadmap/MEMORY_TYPES_EXPANSION_PHASE_2.md) §4 Priority 1 / Type 6). Pairs structurally with prospective memory (intentions × goals × episodes is the full forward-time triplet) — prospective is single, append-only-until-fired intention-to-act; plan is mutable hierarchical goal *tree* with sub-tasks and acceptance criteria.
- **New types** in `src/types/agent-memory.ts`:
  - `PlanId` / `GoalNodeId` — branded string aliases; minted only via `randomUUID`-backed helpers in `PlanManager`. Prevents id-type confusion at compile time
  - `GoalNodeLifecycle` — discriminated union (`{ status: 'pending' }` | `{ status: 'active'; activatedAt }` | `{ status: 'complete'; completedAt; completionNote? }` | `{ status: 'blocked'; blockedAt; blockedReason }`). Mirrors the `FailureLifecycle` / `ProspectiveLifecycle` shape so illegal states like `{ status: 'pending', activatedAt: '...' }` are unrepresentable
  - `PlanLifecycle` — discriminated union (`active` / `blocked` / `complete` / `abandoned`) for the whole-plan state
  - `GoalNode` — recursive tree node with `id` / `description` / `lifecycle` / `children: GoalNode[]` / optional `acceptanceCriteria`
  - `GoalEvent` — `{ timestamp, goalId, fromStatus, toStatus, note? }`; one row per state transition for full history
  - `GoalNodeTransition` — discriminated union `{ to: 'pending' | 'active' | 'complete'; note? | 'blocked'; reason }` powering the unified `transitionNode` API
  - `PlanRecord` — id, `rootGoal: GoalNode`, `currentNodeId`, `lifecycle`, `createdAt` / `lastModified`, `history: GoalEvent[]`, optional `sessionId` / `agentId`
  - `PlanEntity` extending `AgentEntity`; `isPlanMemory` type guard; `PlanMemoryEntity` alias
- **`PlanManager`** in `src/agent/PlanManager.ts`:
  - `createPlan(rootDescription, options?)` — wraps `storage.appendEntity` failures with the plan id so EPERM-style races are attributable (CLAUDE.md > Gotchas > Windows atomic writes); seeds history with `plan created` row
  - `pushSubGoal(planId, parentNodeId, description, options?)` — appends a child under the named parent; validates non-empty `description` with received-type/value error context
  - `transitionNode(planId, nodeId, transition)` — single state-machine entry point. `to: 'active'` also updates `plan.currentNodeId` so `getCurrentPath` always reflects the focus node. `to: 'blocked'` requires a non-empty `reason`
  - `markPlanComplete(planId, note?)` / `abandonPlan(planId, reason?)` — return `MarkResolvedResult`; branch on `storage.updateEntity`'s `Promise<boolean>` return to surface `'vanished-mid-update'` separately from `'not-found'` / `'already-resolved'`. Mutators (`pushSubGoal` / `transitionNode`) throw on the same boolean since their existing contract is throw-on-not-found
  - `findPlan` / `findNode` / `getCurrentPath` — `Readonly<>`-typed reads; clone-free (the `Readonly` cast is type-only, so no `structuredClone` on read paths)
  - `getActivePlan(sessionId)` — most-recently-modified active plan per session; uses reverse-then-stable-sort to tiebreak when multiple plans share a `lastModified` millisecond (ECMA2019+ stable sort)
  - `listPlans(options?)` — filter by `sessionId` / `agentId` / `status`
  - `validatePlanInvariants` runs after every mutation: unique node ids, `currentNodeId ∈ tree`, no cycles. Validate-after-mutate is safe because mutations happen on a `structuredClone`d `PlanRecord` (via `loadPlanMutable`) — the clone is the rollback. Cycle-protected DFS in `findNodeInTree` / `findPathToNode` as defense against corrupted on-disk plans (validation runs *after* these are first called during a mutation)
- **`ctx.plan`** lazy getter on `ManagerContext`; lifecycle attached to the same lazy-initialization pattern as the other agent memory managers
- **36 new tests** in `tests/unit/agent/PlanManager.test.ts`: `createPlan` (6) / `pushSubGoal` (5) / `transitionNode` (8 incl. all four transitions + `to: 'active'` `currentNodeId` update + blocked-reason validation) / `markPlanComplete` (4 incl. all `MarkResolvedResult` branches) / `abandonPlan` (3) / read API (5) / `getActivePlan` (3 incl. tiebreak) / `listPlans` (2)
- **Reviewed**: pre-implementation type-design review reshaped the flat-status draft into the discriminated `GoalNodeLifecycle` + `PlanLifecycle` pair; pre-implementation also produced the unified `transitionNode` (vs. four sibling methods) to avoid re-proving the same invariants four times. Post-implementation: silent-failure-hunter flagged 1 HIGH (`transitionNode` / `pushSubGoal` ignored `persistPlan` return — the recurring Sprint 2/4 pattern), 1 MEDIUM (validate-after-mutate order — defensible, documented), 1 LOW (`findNodeInTree` cycle protection); code-reviewer flagged 1 HIGH (`structuredClone` on read paths — runtime cost for a type-only assertion), 1 MEDIUM (`getActivePlan` reverse-then-sort needed an explanatory comment). All applied; code-simplifier flagged 7 cleanups, 3 applied (inline `persistPlan`, default-param visited sets, drop `foundCurrent` closure), 4 deferred (try/catch asymmetry reflects underlying `appendEntity`/`updateEntity` API split; ternary on `completionNote` matches sibling code; keep `runInvariantCheck` for the docstring)
- **Verification**: 36/36 PlanManager + 197/197 sibling memory-type suites (FailureManager 29, ProspectiveMemoryManager 51, ManagerContext 117); typecheck clean

### Added (Failure Memory — Phase 2 Sprint 4)

- **`MemoryType` union extended with `'failure'`**: closes Phase 2 Sprint 4 of the memory-types expansion (see [`docs/roadmap/MEMORY_TYPES_EXPANSION_PHASE_2.md`](docs/roadmap/MEMORY_TYPES_EXPANSION_PHASE_2.md) §4 Priority 1 / Type 9). The catalog frames failure memory as "the single biggest concrete win available to most agentic systems" because a structured pre-task lookup of "what failed when I tried similar work before" prevents the most common class of agentic regression.
- **New types** in `src/types/agent-memory.ts`:
  - `FailureLifecycle` — discriminated union (`{ status: 'open' }` | `{ status: 'resolved'; resolvedAt; resolvedReason? }`), mirrors the `ProspectiveLifecycle` pattern so illegal states like `{ status: 'open', resolvedAt: '...' }` are unrepresentable
  - `FailureRecord` — structured failure with `context` / `attempted` / `failure_mode` / `root_cause` / `alternative_taken?` / `applicability_hint` (the retrieval key) / `lifecycle` / `sourceSessionId?`
  - `FailureEntity` extending `AgentEntity`; `isFailureMemory` type guard; `FailureMemoryEntity` alias
  - `MarkResolvedResult` discriminated union (`'resolved' | 'already-resolved' | 'not-found' | 'vanished-mid-update'`) — mirrors `CancelResult` pattern; distinguishes 404 / 409 / TOCTOU race from successful resolve
- **`FailureManager`** in `src/agent/FailureManager.ts`:
  - `record(input, options?)` — validates non-empty strings on five required fields with received-type/value in error messages; wraps `storage.appendEntity` failures with the failure id so EPERM-style races are attributable (CLAUDE.md > Gotchas > Windows atomic writes)
  - `lookupForTask(taskContext, options?)` — substring-match MVP scoring (`applicability_hint` 3×, `context` 2×, `attempted` 1×); excludes resolved by default; `status: 'all'` includes both. JSDoc documents the MVP cliffs (single-char tokens dropped, no stemming) + the `SearchManager.semanticSearch` upgrade path
  - `markResolved(id, reason?)` — returns `MarkResolvedResult`; branches on `storage.updateEntity`'s `Promise<boolean>` return (Sprint 2's silent-failure pattern) to surface `'vanished-mid-update'` separately from `'not-found'` / `'already-resolved'`
  - `getAll(options?)` — filter by `status` and/or `sourceSessionId`
  - Embeddings deliberately NOT on the public `FailureRecord` surface (encapsulation per type-design review) — semantic similarity is delegated to the downstream `SearchManager` / `VectorStore` when the integration upgrade lands
- **`ctx.failureManager`** lazy getter on `ManagerContext` with `MEMORY_FAILURE_LOOKUP_LIMIT` env var (default `5`)
- **29 new tests** in `tests/unit/agent/FailureManager.test.ts`: `record()` (8 cases incl. validation, append-error wrapping, received-value error context) / `lookupForTask()` (6) / `markResolved()` (5 incl. all 4 discriminated returns) / `getAll()` (3) / type guard (3) / non-empty validation per required field
- **Reviewed**: pre-implementation type-design review reshaped the original draft (flat status → discriminated union; dropped `embedding` from public surface; dropped duplicated `tags`; mandatory non-empty validation). Post-implementation: code-reviewer flagged 1 BLOCKING (`ManagerContext` getter ordering — JSDoc detachment) + 1 HIGH (boolean → discriminated) + 2 MEDIUM/LOW; silent-failure-hunter flagged 1 HIGH (`updateEntity` boolean ignored) + 2 MEDIUM (error context, append wrapping) + 1 LOW (superfluous `await`). All applied; re-review clean. Code-simplifier flagged 8 cleanups; 6 applied (filter collapse, dead bindings, mock plumbing, type-guard cast), 2 deferred (`FailureMemoryEntity` alias retained for consistency with sibling memory-type aliases)
- **Verification**: 218/218 tests pass across `FailureManager` (29 new) + `ProspectiveMemoryManager` (51) + `FailureDistillation` (21) + `ManagerContext` (117); typecheck clean

### Documentation (Phase 2 docs sync)

- **Regenerated dependency graph** via `tools/create-dependency-graph` — `docs/architecture/DEPENDENCY_GRAPH.md` + `dependency-graph.{json,yaml}` + `dependency-summary.compact.json` + `unused-analysis.md` now reflect the post-Sprint-8 codebase (235 source files, 79,378 LOC, 1246 exports, 214 classes, 501 interfaces).
- **Refreshed all `docs/architecture/` files** to surface the four Phase 2 memory-type slots + trust-hierarchy mixin: `OVERVIEW.md` (capability rows + Layer-2 manager list), `ARCHITECTURE.md` (key statistics + module distribution + `AgentEntity` interface + per-type manager subsection), `AGENT_MEMORY.md` (Phase 2 banner block + five new Memory Types sections), `COMPONENTS.md` (six new component entries), `DATAFLOW.md` (five new Phase 2 data-flow descriptions), `API.md` (Phase 2 banner), `TEST_COVERAGE.md` (file-count refresh).
- **Refreshed `README.md`** — opening blurb, badges (235 files / 79,378 LOC / 7127+ tests), module-statistics table, Agent Memory capability table (+5 Phase 2 rows), `MemoryType` union code sample (now shows all eight slots), expanded Memory Types prose, "What's New" Phase 2 section, and four new API Reference subsections (`ProspectiveMemoryManager` / `FailureManager` / `PlanManager` / `ReflectionManager`).

### Added (ContextWindowManager.wakeUp — L1.5 prospective layer)

- **L1.5 layer in `ContextWindowManager.wakeUp()`** surfaces pending prospective intentions in the agent's wake-up context. Closes Sprint 3 of 3 for the prospective-memory integration; the full memory-type addition (manager → context wiring → consolidation stage → wake-up surface) is now complete.
- **`WakeUpOptions` extended** (backward-compatible — new fields are optional):
  - `maxL1_5Tokens?: number` (default 200) — token budget for the pending-intentions block
  - `includeL1_5?: boolean` (default true) — disable L1.5 entirely
  - `sessionId?: string` — filter L1.5 to one session (when omitted, all sessions)
- **`WakeUpResult` extended** (backward-compatible — new fields added, no existing fields renamed or removed):
  - `l1_5: string` — formatted pending-intentions block
  - `pendingIntentionCount: number` — count of intentions surfaced
- **Per-intention line format**: `[at <iso>] content` (time) / `[window <from> → <until>] content` (time-window) / `[event: text=... tags=... type=... session=...] content` (event — lists ALL populated condition fields per silent-failure-hunter review) / `[conditional: <predicate>] content` (conditional).
- **Token estimation reuses** the per-line `l1_5Tokens` accumulator rather than re-estimating the joined string in the total — saves one pass and matches the existing L1 pattern.
- **Error handling** mirrors L0 / L1 exactly: try/catch wraps the entire L1.5 block, missing-module errors are guarded (no noisy log when `ProspectiveMemoryManager` is absent from a partial build), all other errors are logged via `logger.error` and the layer falls back to empty defaults so wake-up continues to L1.
- **Future-safe formatting**: trigger-kind dispatch is an exhaustive `switch` with a `_exhaustive: never` check — adding a new trigger kind to the `ProspectiveTrigger` union becomes a compile-time error in `ContextWindowManager.ts`. `TriggerCondition` field-rendering is documented with a "keep in sync with `TriggerConditionFields`" comment for the same reason.
- **10 new tests** in `describe('L1.5 — pending prospective intentions')`: empty when no pending / surfaces time-based / sorts by next-fire-time / filters by sessionId / includes all sessions when sessionId omitted / respects `maxL1_5Tokens` budget / `includeL1_5: false` skips the block / excludes fired / cancelled / expired intentions / formats event-trigger prefix with all populated condition fields / `l1_5` token count contributes to `totalTokens`.
- **Reviewed**: code-reviewer found one MEDIUM (missing-module guard) + two LOWs (exhaustive switch, drop `void e1` workaround); silent-failure-hunter found one MEDIUM (lossy event prefix); re-review after fixes flagged one LOW (future-proof `formatCondition` against new fields) — all applied. Code-simplifier flagged token double-counting + repeated `amm` declarations — both applied; rejected the `never` removal and the `Partial<{...}>` inlining (would have removed compile-time safety / required exporting an internal type).
- **Verification**: 14/14 wake-up tests pass; 121/121 across the four ContextWindowManager + ProspectiveMemoryManager test files; typecheck clean.

### Added (ConsolidationPipeline.ProspectivePromotionStage)

- **`ProspectivePromotionStage`** exported from `src/agent/ConsolidationPipeline.ts`: new `PipelineStage` that scans storage for fired prospective intentions whose `action.kind === 'inject-context'` and promotes them to `memoryType: 'episodic'` with a `prospective-fulfilled` tag. Closes Sprint 2 of 3 for the prospective-memory integration; see `docs/roadmap/MEMORY_TYPES_EXPANSION.md` §4.3 row "ConsolidationPipeline".
- **Semantics**: only `inject-context` actions get promoted — they have content payload worth archiving as episodic memory. `invoke` and `tag-related` actions are side-effect-only and stay untouched (the user can still query them via `getFired()` for audit; they just don't appear in episodic search).
- **Idempotent**: `isProspectiveMemory()` rejects entities whose `memoryType` is already `'episodic'`, so re-running the stage on a fulfilled entity is a no-op. The `prospective-fulfilled` tag is also deduped via `Array.from(new Set(...))`.
- **Self-sufficient**: the stage's `entities` argument from the pipeline is intentionally unused — prospective intentions aren't in the working-memory candidate set, so the stage scans storage directly. The pattern mirrors the existing `executeRuleStage` self-sufficiency.
- **Failure semantics**: per-entity try/catch surfaces all errors on `StageResult.errors` and the batch continues. `storage.updateEntity` returning `false` (entity vanished mid-batch — concurrent delete / governance rollback / segment flush) is also surfaced as an error rather than being silently counted as transformed. Error messages include `fireCount` and `action.kind` for debuggability.
- **12 new tests** (`tests/unit/agent/ConsolidationPipeline.test.ts > ProspectivePromotionStage`): promotes inject-context fires / does NOT promote invoke / does NOT promote tag-related / does NOT promote pending / does NOT promote expired or cancelled / idempotent on re-run / preserves existing tags / processes multiple in one pass / aggregates throw errors / aggregates vanished-mid-batch errors / error messages include context / stage `name` contract.
- **Mock-storage update**: the shared `createMockStorage` helper in this test file now returns `boolean` from `updateEntity` matching real `GraphStorage.updateEntity` and `SQLiteStorage.updateEntity` semantics. Existing 78 tests in this file unaffected.
- **Reviewed**: code-reviewer "ship it" (one LOW on JSDoc verbosity — within local convention, deferred); silent-failure-hunter caught HIGH (`updateEntity` boolean return ignored) + MEDIUM (error-message context) — both fixed and re-reviewed clean; code-simplifier flagged dynamic `import()` in tests as over-engineering — replaced with static import.
- **Verification**: 90/90 ConsolidationPipeline tests pass; typecheck clean.

### Added (ManagerContext.prospectiveMemory lazy getter)

- **`ctx.prospectiveMemory`** lazy getter on `ManagerContext` (`src/core/ManagerContext.ts`): closes D1 of [`docs/roadmap/MEMORY_TYPES_EXPANSION.md`](docs/roadmap/MEMORY_TYPES_EXPANSION.md) §6 — wires `ProspectiveMemoryManager` with a `procedureInvoker` closure that delegates to `procedureManager.invoke()` and throws on `found: false`, so the rejection surfaces via `FiredEvent.invocationError` per the existing contract.
- **Two new env vars** (consumed by the getter):
  - `MEMORY_PROSPECTIVE_DEFAULT_EXPIRY_HOURS` (default `168`)
  - `MEMORY_PROSPECTIVE_MAX_PENDING_PER_SESSION` (default `100`)
- **8 new tests** (`tests/unit/core/ManagerContext.test.ts > prospectiveMemory lazy getter`): lazy memoization, deferred construction (no `_prospectiveMemory` until first access), end-to-end schedule + read-back, both env vars honoured individually, defaults when env vars are unset, DI fire-success when procedure exists, DI not-found surfaces as `FiredEvent.invocationError` while the entity still transitions through the fire path.
- **Idiomatic conformance**: getter uses `this.getEnvNumber()` private helper (matches the 30+ sibling call sites in the same file); closure captures `this.procedureManager` lazily so the procedural manager doesn't materialize until first fire, not first prospective-getter access.
- **Reviewed**: code-reviewer flagged one MEDIUM (`getEnvNumber` swap) — applied + re-reviewed clean; code-simplifier suggested three concrete cleanups (drop dead local binding, trim JSDoc, drop test comment cruft) — all applied; `withEnv` test helper deferred to match the existing `cachePressure` block convention in the same file.
- **Verification**: 168/168 tests pass across `ManagerContext` (117 incl. 8 new) and `ProspectiveMemoryManager` (51); typecheck clean.

### Added (ProcedureManager.invoke — bridge for ProspectiveMemoryManager)

- **`ProcedureManager.invoke(procedureId): Promise<InvocationResult>`** (`src/agent/procedural/ProcedureManager.ts`): resolves a procedure id to an `InvocationResult` discriminated union — `{ found: false, procedureId, invokedAt }` or `{ found: true, procedureId, procedure, invokedAt, openSequencer }`. Used by `ProspectiveMemoryManager`'s `procedureInvoker` callback (D1 in [`docs/roadmap/MEMORY_TYPES_EXPANSION.md`](docs/roadmap/MEMORY_TYPES_EXPANSION.md) §6): the wired invoker calls `invoke()`, throws on `found: false`, and the throw surfaces via `FiredEvent.invocationError` per the existing contract.
- **`InvocationResult` discriminated union** — narrowing makes `procedure` and `openSequencer` non-optional on the `found: true` branch without caller-side non-null assertions. `openSequencer` is a factory (not a stateful field) so multiple sequencers per invocation are explicit.
- **Semantics — "resolve-and-prepare", NOT "execute"**: `ProcedureStep.action` is a string identifier (e.g. `"http.get"`), not executable code. The library is action-agnostic; the caller drives downstream iteration via `result.openSequencer()`. JSDoc on both `invoke()` and `InvocationResult` calls this out so a future reader doesn't assume "invoke = run all steps".
- **6 new tests** (`tests/unit/agent/ProcedureManager.test.ts`): `found: true` with sequencer factory / `found: false` for unknown id / valid `invokedAt` timestamp / fresh sequencer at cursor 0 / independent sequencers per `openSequencer()` call / independent invocations on repeated `invoke()`.
- **Reviewed**: pre-implementation type-design review reshaped the original optional-fields proposal into the discriminated union; post-implementation code-reviewer and silent-failure-hunter both passed clean across all severities; code-simplifier found nothing material.
- **Verification**: 28/28 `ProcedureManager` tests pass; typecheck clean.

### Changed (Prospective memory — review-batch hardening)

Follow-up to the initial `ProspectiveMemoryManager` commit, driven by parallel review agents (`code-reviewer`, `type-design-analyzer`, `silent-failure-hunter`, `pr-test-analyzer`). All BLOCKING / HIGH / MEDIUM / LOW findings addressed in one batch — no items deferred.

**Types** (`src/types/agent-memory.ts`):
- **Branded `IsoDateTime`** with `toIsoDateTime()` factory — throws on invalid input, catches malformed-timestamp bugs at the boundary instead of `NaN`-comparisons silently returning false
- **Branded `PositiveInt`** with `toPositiveInt()` factory — rejects 0, negatives, and non-integers for `maxFireCount` and `checkIntervalMs`
- **`AtLeastOne<>` constraint helper** + reshaped `TriggerCondition` — empty `{}` conditions are now un-constructable at compile time (was: caught at runtime by the `anyFieldPopulated` guard)
- **`ProspectiveLifecycle` discriminated state machine** replacing the flat `status` / `firedAt` / `fireCount` fields on `ProspectiveEntity`. Variants: `pending` / `fired` / `expired` / `cancelled`. Each carries exactly the fields valid for its state — illegal combinations like `{ status: 'pending', firedAt: '...' }` are unrepresentable (type-design Invariant Expression axis: 2/5 → 4/5)
- **`CancelResult` discriminated union** (`'cancelled' | 'not-found' | 'already-fired' | 'already-cancelled' | 'already-expired'`) — `cancel()` now distinguishes typo from already-fired from successful cancellation
- **`FiredEvent.invocationError?: Error`** — surfaces procedureInvoker rejections without unwinding the fire; callers observe partial-success state
- **`FiredEvent.taggedEntityNames?: string[]`** — names of entities that received tags from `action: 'tag-related'`
- `isProspectiveMemory` type guard now verifies the discriminated `lifecycle` field

**Manager** (`src/agent/ProspectiveMemoryManager.ts`):
- **Implemented `action: 'tag-related'`** — previously declared in the union but `fire()` silently no-op'd (pr-test-analyzer BLOCKING finding). Scans entities matching `relatedEntityFilter`, appends `tagsToAdd`, returns names in `FiredEvent.taggedEntityNames`
- **NaN guards via `safeIsoToMs()`** in `expireOverdue` / `shouldFireOnTick` / `getFired.sinceDate` — malformed `expiresAt` or `trigger.at` strings now produce a `logger.warn` and skip the entity, preventing the "silently never expires" path
- **`scheduleConditional` JSDoc warning** + one-time `logger.warn` per instance noting predicate evaluation is deferred
- **Recurring event-based triggers correctly stay `pending`** after fire (was: incorrectly transitioned to `fired` after first match)
- **`cancel()` returns `CancelResult`** — discriminated status; `_reason` parameter dropped (was unused per code-reviewer)
- **`fire()` return type tightened** to `Promise<FiredEvent>` (was misleadingly `| undefined`); `if (event)` guards at callers dropped
- **Procedure invoker errors** surfaced on `FiredEvent.invocationError` + `logger.warn`; no longer swallowed silently via `console.warn` + a forward-comment
- **Structured `logger`** replaces `console.warn` for all warnings
- **`confidence?` added to `ScheduleOptions`** — parity with `EpisodicMemoryManager.CreateEpisodeOptions`
- Config typing simplified to three plain class fields (`defaultExpiryHours`, `maxPendingPerSession`, `procedureInvoker`) — was a complex `Required<Omit<...>> & Pick<...>` intersection
- Forward-compat shim `// Future: add to AuditLog` removed (CLAUDE.md "don't add half-finished implementations")
- Best-effort session-cap race noted with a one-line comment

**Tests** (`tests/unit/agent/ProspectiveMemoryManager.test.ts`):
- Test count: 31 → **51** (+20 net)
- New cases: `time-window` trigger fires within `[from, until)`, `time-window` does not fire past `until`, session-cap rejection, session-cap is per-session, schedule with `maxFireCount=0` rejects (positive-int brand), negative `maxFireCount` rejects, `scheduleConditional` warns exactly once, `getFired` with `sinceDate` filter, `tick` fires multiple in chronological order, `cancel` returns `'not-found'` for typos, `cancel` returns `'already-fired'` / `'already-cancelled'`, `expireOverdue` with undefined `expiresAt`, `expireOverdue` skips and warns on malformed `expiresAt`, `onObservation` matches on `sessionId` field, `tag-related` action tags matching entities and reports names, `tag-related` does not re-tag, procedureInvoker rejection surfaces on `FiredEvent.invocationError`, `tick` propagates `updateEntity` rejection cleanly, custom `confidence` / `importance` honoured, type guard rejects entities missing the discriminated lifecycle
- **Test-design refactor**: all 5 prior `setTimeout(100)` sleeps replaced with explicit `tick(new Date(...))` injection — removed Windows-flake risk per `CLAUDE.md > Gotchas > Performance benchmark flakiness`. Zero timer-based tests remain
- Logger spies updated to `console.warn` (was incorrectly `console.error`)

**Verification**: typecheck clean; 51/51 prospective tests pass; 1573/1573 agent-memory directory tests pass; zero regressions in adjacent managers (`WorkingMemoryManager` 58, `EpisodicMemoryManager` 30, `AgentMemoryManager` 74).

### Added (Prospective memory — new memory type)

- **`MemoryType` union extended with `'prospective'`** (`src/types/agent-memory.ts`): closes the canonical Tulving-aligned taxonomy alongside `'working' | 'episodic' | 'semantic' | 'procedural'`. Type guard `isProspectiveMemory(entity)` mirrors the other four guards. Design rationale + competitive lens in [`docs/roadmap/MEMORY_TYPES_EXPANSION.md`](docs/roadmap/MEMORY_TYPES_EXPANSION.md) — no competing library (MemPalace / Supermemory / mem0 / LangChain / LlamaIndex / Letta) ships prospective memory as a typed tier, so this is green-field design space.
- **`ProspectiveEntity` extending `AgentEntity`** with `trigger` (time / time-window / event / conditional), `action` (inject-context / invoke / tag-related), and lifecycle fields (`status`, `firedAt`, `fireCount`, `maxFireCount`, `cancelOnEvent`). New shared `TriggerCondition` type used by both firing and cancellation. Persists transparently through both JSONL and SQLite backends via the standard `agentMetadata` round-trip — no migration needed.
- **`ProspectiveMemoryManager`** (`src/agent/ProspectiveMemoryManager.ts`): 11 public methods covering schedule (`scheduleAt` / `scheduleOnEvent` / `scheduleConditional`), read (`getPending` / `getFired`), lifecycle (`tick` / `onObservation` / `cancel` / `expireOverdue`). Sorts pending by next-fire time. `tick` fires past-due time triggers and is idempotent via the `status` field. `onObservation` checks `cancelOnEvent` first (cancel-precedence-over-fire is deterministic).
- **Design decisions D1–D4 locked** (`docs/roadmap/MEMORY_TYPES_EXPANSION.md` §6):
  - **D1**: `action: 'invoke'` fires procedures via **dependency-injected callback** (`procedureInvoker` in constructor), not a direct `ProcedureManager` import. Same pattern as `LLMQueryPlanner` + `LLMProvider`. Falling back to no-op when no invoker is wired so the manager is usable without procedural memory.
  - **D2**: `cancelOnEvent` uses **OR (first-match) semantics** — matches `TriggerCondition` firing semantics. AND-style cancellation is composable from OR + chaining; OR is not recoverable from AND without negation (De Morgan).
  - **D3**: Default visibility is `'private'` — matches every other memory type. The user's existing `MEMORY_DEFAULT_VISIBILITY` env var remains the global lever.
  - **D4**: CLI surface ships with library release (`memory prospective schedule`/`list`/`cancel`); MCP follow-up in `@danielsimonjr/memory-mcp` next minor.
- **31 new tests** (`tests/unit/agent/ProspectiveMemoryManager.test.ts`): coverage of all three schedule paths, `getPending` sort order + session filtering, `tick` idempotency, `onObservation` matching across text / tags / entityType, `maxFireCount` cap, `cancel` semantics, `expireOverdue`, D1 invoker callback (3 cases), D2 OR semantics (3 cases including cancel-precedence-over-fire), type guard.
- **Note**: this is the manager itself — wiring into `ManagerContext` (lazy getter), `ConsolidationPipeline` (new `ProspectivePromotion` stage), `ContextWindowManager.wakeUp` (new L1.5 layer), CLI commands, and MCP tools ships in follow-up PRs per the 10-day estimate breakdown in [`MEMORY_TYPES_EXPANSION.md`](docs/roadmap/MEMORY_TYPES_EXPANSION.md) §4.7.

---

Phases 0–11 of the long-running `claude/recommend-improvements-5Jly9` branch — see `docs/planning/FUTURE_FEATURES_IMPLEMENTATION_PLAN.md`. **All 12 of 12 Phase 3 items now closed** (step 39 — memory-mapped file support — landed in Phase 11). All Phase 0–2 items + all 12 Phase 3 items + 4 of 7 Phase 4 items + 6 of 10 Phase 5 items + all 5 Phase 7 tasks + all 5 Phase 8 tasks + all 6 Phase 9 tasks + all 5 Phase 10 tasks + all 7 Phase 11 tasks. **All 5 multi-month engineering features from the original deferral list are complete.** Remaining deferrals (Phase 4 steps 42/43/45 and Phase 5 steps 55–58) are all blocked on user-side decisions (external dep approval / strategy decisions), not engineering. No SemVer-breaking changes.

### Added (Phase 11 — Memory-mapped file support)

- **`IMmapBackend` interface + `streamLines` async iterator** (`src/core/mmap/IMmapBackend.ts`): async `open` / `close` / `readRange` / `size` contract for "open a file, read arbitrary byte ranges, close." `streamLines` helper iterates lines as `Buffer`s using a configurable `chunkSize` (default 64 KB) and `maxLineBytes` guard (default 16 MB) — the guard prevents OOM on pathological no-newline files. Uses a `Buffer[]` accumulator pattern that avoids the O(N²) repeated-concat hazard.
- **`BufferMmapBackend`** (`src/core/mmap/BufferMmapBackend.ts`): reads the entire file into a single `Buffer` at open time. Useful for small files, tests, and as a known-good reference. Defensive copy on `readRange`; idempotent `close`; `openHandleCount()` for test visibility.
- **`FsReadMmapBackend`** (`src/core/mmap/FsReadMmapBackend.ts`): portable no-deps mmap-equivalent. Pins a `FileHandle` open and services range reads via `fileHandle.read(buffer, offset, length, position)`. Short-read retry loop handles legitimate partial reads (NFS, FUSE, signal-interrupted). Stats the open fd (TOCTOU-safe). Closes the fd before deleting from the map on `close` so no fd leak even if bookkeeping throws. `handle.id` is the resolved absolute path (consistent with `BufferMmapBackend`).
- **`GraphStorage.loadFromDisk` mmap branch**: routes through `FsReadMmapBackend + streamLines` when `MEMORY_USE_MMAP='true'` AND file size > `MEMORY_MMAP_THRESHOLD_BYTES` (default 100 MB). Strict regex parsing on the threshold accepts `0` to mean "always use mmap". Parse errors include line number + underlying SyntaxError message for debuggable failures on huge files. Segment-storage mode (`MEMORY_STORAGE_SEGMENT_COUNT >= 2`) short-circuits the mmap check.
- **Benchmark** (`tests/performance/mmap-load-benchmark.test.ts`): always-on sanity check + two perf-gated assertions. Measured on a 50k-entity (~12 MB) synthetic JSONL: `fs.readFile` 710ms / 150 MB heap; `FsReadMmapBackend` 984ms / 117 MB heap. Trade-off confirmed: mmap loses on speed at small sizes (per-chunk syscall overhead) but uses ~22% less peak memory. Advantage flips at multi-GB file sizes where `fs.readFile`'s whole-file string spike dominates.
- **Decision-gate doc** (`docs/architecture/mmap-binding-decision-gate.md`): surveys native mmap binding options (mmap-io / node-mmap / custom node addon), recommends `mmap-io` if user approves a native dep. The shipped `FsReadMmapBackend` is the default until that decision lands; the native binding plugs in as a third `IMmapBackend` impl via the same env vars.
- **Two new env vars**: `MEMORY_USE_MMAP` (strict `'true'` literal-match) + `MEMORY_MMAP_THRESHOLD_BYTES` (strict-decimal integer, default 100 MB, `0` accepted to force-on). Documented in `CLAUDE.md`.
- **72 new tests**: `IMmapBackend` x15 (interface contract + `streamLines` edge cases), `BufferMmapBackend` x16, `FsReadMmapBackend` x17 (incl. 100-concurrent-reads + resource-leak), `GraphStorage` wiring x13 (env-gate resolution + round-trip parity + threshold parsing), benchmark x3 (1 always-on + 2 perf-gated), review-fix regression x8 (max-line guard + parse-error context + threshold-0 + truncation + segment-precedence + handle.id consistency).

### Known issues (Phase 11 — flagged but deferred)

- **Pre-existing concurrent-`loadGraph()` race** (review #3). Two concurrent `loadGraph()` calls both see `cache === null`, both invoke `loadFromDisk()`, both build entity maps, the second clobbers the first. Pre-existing — not introduced by Phase 11 — but mmap mode amplifies the cost (two backend handles = 2× kernel page-cache pressure on a 1 GB file). Documented as a known issue; fix path: cache an in-flight promise in `ensureLoaded`. Out of Phase 11 scope.
- **Native mmap binding** (task 82 decision gate): `mmap-io` recommended once user approves the external native dep. `FsReadMmapBackend` covers the common case in the meantime.

### Added (Phase 10 — In-memory compression)

- **Compression adapter interface** (`src/utils/compression/ICompressionAdapter.ts`): synchronous `compress(Buffer) → Buffer` + `decompress(Buffer) → Buffer` contract. Sync chosen deliberately — async would force `CompressedMap.get` to be async, rippling through every caller. Reference impls: `ZlibCompressionAdapter` (Node's built-in `zlib.deflateSync`/`inflateSync`, level 0-9 validated) + `IdentityCompressionAdapter` (test baseline). Adapter errors wrap the underlying zlib/brotli message with the adapter name so multi-adapter callers can distinguish "wrong adapter" from "truncated input."
- **`CompressedMap<K, V>` data structure** (`src/utils/compression/CompressedMap.ts`): Map-like with hot/cold tiering. Hot `Map<K, V>` capped at `hotThreshold` (default 1000); overflow demotes LRU to cold `Map<K, Buffer>`. `get` on cold decompresses + promotes + may cascade-demote. **Compress-then-mutate** in the demotion loop ensures a compression failure (custom adapter, BigInt-in-default-JSON) throws cleanly instead of silently dropping the just-inserted hot entry. Iterator order is **hot insertion order, then cold insertion order — NOT global insertion order**; iteration does NOT promote cold entries (decompresses on-the-fly without touching the LRU). Documented on every iterator method.
- **`BrotliCompressionAdapter`** (`src/utils/compression/BrotliCompressionAdapter.ts`): Node's built-in `zlib.brotliCompressSync` / `brotliDecompressSync`. Quality 0-11 (default 6) + mode `'generic' | 'text' | 'font'`. Self-contained — does not import `compressionUtil.ts` (that's async; would break the synchronous `ICompressionAdapter` contract). Same error-wrapping pattern as `ZlibCompressionAdapter`.
- **Compression benchmark** (`tests/performance/compression-adapter-benchmarks.test.ts`): zlib (levels 1/6/9) vs brotli (quality 1/6/11, generic + text modes) on a 50-entity JSON payload. Gated on `SKIP_BENCHMARKS=true`. **Recommendation**: zlib for hot caches (~35% faster compress, ratio diff <15%); brotli for cold storage shards (35% better ratio at quality 11). LZ4 deferred to a future caller-implemented adapter — `ICompressionAdapter` is open to it.
- **`ctx.compressedEntityCache`** (`src/core/ManagerContext.ts`): lazy getter returning `CompressedMap<string, Entity>` when `MEMORY_CACHE_COMPRESS='true'`. Default: hot threshold 1000, Zlib level 6. **Marked `@internal`** — `GraphStorage.cache` holds a single `KnowledgeGraph` snapshot, not per-entity entries, so direct integration is deferred until that cache is restructured (parallel to Phase 9's `tieredPostingsIndex` deferral).
- **Decision-gate resolution (task 77)**: shipped without pausing for user approval — `lz4` would require an external dep approval not yet granted; zlib + brotli are both Node built-ins. The future LZ4 adapter is a 1-file additive change against the existing interface.
- **New env var:** `MEMORY_CACHE_COMPRESS` (strict literal-match on `'true'`). Documented in `CLAUDE.md`. Cached at first `compressedEntityCache` access — restart the process to change. Matches Phase 7/8/9 env-var precedent.
- **72 new tests**: `ICompressionAdapter` x12 (interface + Zlib + Identity), `CompressedMap` x30 (round-trip, hot/cold tiering, LRU semantics, iteration, generic V, custom serializers, 1000-entry stress), `BrotliCompressionAdapter` x11, benchmark x4 (1 always-on round-trip + 3 perf-gated), wiring x8 (env-var resolution, hot/cold transition past 1000 threshold), review-fix regression x10 (compress-failure rollback x2 + iterator non-promotion x2 + cross-adapter error wrapping x4 + Entity-shape round-trip lock x2).

### Added (Phase 9 — Tiered index architecture)

- **Tier interfaces + reference** (`src/search/tiered/ITieredIndex.ts`): generic `IIndexTier<K, V>` (per-tier contract) + `ITieredIndex<K, V>` (composer) + `TierAccessStats` (hits/misses/promotions/demotions/perTierHits). `InMemoryTier` reference for tests. `HotOnlyIndex` single-tier composer.
- **`LRUHotTier<K, V>`** (`src/search/tiered/LRUHotTier.ts`): RAM-resident LRU. Map insertion order = LRU order; `get`-hits do delete-then-reinsert for O(1) promotion. `maxEntries` + `maxBytes` bounds with `onEvict` callback (wires to next tier). Per-entry byte estimates cached so delete/replace can subtract precisely. **Oversized-value short-circuit**: values larger than `maxBytes` are demoted directly via `onEvict` instead of nuking the whole hot tier to make room.
- **`DiskWarmTier<V>`** (`src/search/tiered/DiskWarmTier.ts`): JSONL-sidecar-backed `IIndexTier<string, V>`. Whole-file rewrite per mutation via temp+fsync+rename with Windows EPERM fallback (matches `JsonlColumnStore`). **Whole-map snapshot rollback** on flush failure preserves the exact pre-mutation LRU order (entry-by-entry reconstruction would lose the original position of replaced keys). Per-line malformed tolerance on load. `maxEntries` LRU bound with `onEvict` chain.
- **`BrotliColdTier<V>`** (`src/search/tiered/BrotliColdTier.ts`): single Brotli-compressed JSONL shard for the long tail. The whole concatenated JSONL stream feeds one `compress()` call so brotli's dictionary spans every entry — vs per-line compression that would lose the size benefit. Configurable quality (0-11, default 6). Whole-shard rewrite per mutation with snapshot-restore rollback.
- **`TieredIndex<V>`** (`src/search/tiered/TieredIndex.ts`): 3-tier composer. Get-from-warm/cold auto-promotes to hot (write to hot, delete from colder); put always lands in hot AND clears colder tiers so each key exists at exactly one tier. **Per-key serialization** via `Map<key, Promise>` chain — concurrent operations on the same key serialize but different keys still proceed in parallel; prevents stale-write races between concurrent `put(NEW)` + `get(promotes-OLD-back-to-hot)`. **Demotion failure logging** — fire-and-forget `warm.put`/`cold.put` failures during the eviction chain log via `logger.error` instead of silently dropping the evictee. `buildTieredIndex(options)` factory uses deferred construction so eviction callbacks can reference the next tier.
- **`ctx.tieredPostingsIndex`** (`src/core/ManagerContext.ts`): lazy getter that returns a configured 3-tier composer when `MEMORY_TIERED_INDEX='true'`, otherwise `null`. Sidecars at `<basename>-tiered-warm.jsonl` and `<basename>-tiered-cold.jsonl.br`. Read once at first access (cached for the life of the `ManagerContext`). **Marked `@internal`** until a concrete consumer wires up — `OptimizedInvertedIndex`'s tightly-coupled `Uint32Array` posting layout doesn't map cleanly onto `ITieredIndex<V>`, so the property has loose typing (`TieredIndex<unknown>`) and no in-tree caller today. The integration is intentionally a follow-up phase.
- **Diagnostics roll-up** (`src/utils/Diagnostics.ts`): new optional `DiagnosticsReport.tieredIndexStats` field exposes per-tier hit rates + counters. `ctx.diagnostics()` populates it when the composer has been initialized (not just env-set — an uninitialized composer reports nothing).
- **New env var:** `MEMORY_TIERED_INDEX` (strict `'true'` literal-match). Documented in `CLAUDE.md`.
- **136 new tests**: `ITieredIndex` x19 (interface + reference), `LRUHotTier` x20 + 3 oversized regression, `DiskWarmTier` x30 + 1 LRU-order-after-rollback regression, `BrotliColdTier` x28, `TieredIndex` composer x18 + 4 concurrency regression, wiring + diagnostics x11, `tiered-review-fixes` x10 (covers all 5 substantive review findings).

### Added (Phase 8 — Columnar observation storage)

- **Column store interface** (`src/core/columns/IColumnStore.ts`): generic `IColumnStore<T>` with `get / has / put / delete / batchPut / keys / entries / size / clear / reload`. `ObservationColumn = string[]` named alias. `InMemoryColumnStore<T>` reference impl distinguishes "absent key" from "explicit empty value" via `has()`.
- **JSONL sidecar backend** (`src/core/columns/JsonlColumnStore.ts`): whole-file rewrite per mutation via temp+fsync+rename (with Windows EPERM fallback). **Snapshot-restore rollback** on flush failure — `put / delete / batchPut / clear` capture pre-mutation cache state and restore it if the disk flush throws, honoring the `IColumnStore.batchPut` "all-or-nothing" contract. Per-line tolerance on load. `reload()` method drops the in-memory cache so external sidecar edits (the migration tool) become visible to long-running processes.
- **`ObservationManager.getObservationsFor(name)`** (read-path integration): reads column store first when attached, falls back to inline `entity.observations` via `storage.getEntityByName`. Returns a defensive copy. `[]` for unknown entities — no throw.
- **Event-driven shadow-write fan-out**: `ObservationManager.setColumnStore` subscribes to `entity:created` / `entity:updated` / `entity:deleted` / `graph:saved` on `GraphEventEmitter`. Observation writes from `EntityManager.createEntities`, `updateEntity` with `observations` patch, the v1.8.0 supersede branch, bulk imports, and any other path going through `storage.saveGraph` are mirrored to the column store. `entity:deleted` drops the column entry so `getObservationsFor` doesn't return ghost data for deleted entities. `graph:saved` triggers a full resync from storage for bulk-save paths that don't emit per-entity events.
- **Shadow-write failure handling**: column-store writes are best-effort — a failure logs a warning but never rejects the calling write. The inline state is already durable via `saveGraph` before the shadow-write runs.
- **Migration tool** (`tools/observations-to-columns/`): CLI for `extract` / `reinline` over an existing JSONL store. Strict `--segments`-style parsing rejects floats / exponents. `--force` flag protects against clobbering. **Double-extract refusal** — refuses to overwrite a populated sidecar with an empty one (the "already extracted, run reinline instead" footgun). **Orphan recovery** — sidecar entries with no matching entity get written to `<output>.orphans.jsonl` plus a loud `console.warn` so wrong-pairing accidents are recoverable.
- **New env var:** `MEMORY_OBSERVATIONS_COLUMNAR` (strict literal-match on `'true'`; everything else falls back to inline-only mode). Documented in `CLAUDE.md`. Cached at first `observationManager` access — restart the process to change. Matches Phase 7's `MEMORY_STORAGE_SEGMENT_COUNT` precedent.
- **Sidecar naming**: `<basename>-observations.jsonl` (hyphen-delimited, matches the convention used by `<basename>-saved-searches.jsonl` / `-tag-aliases.jsonl` / `-ref-index.jsonl`).
- **84 new tests**: `IColumnStore` x14 (reference impl + interface contract), `JsonlColumnStore` x16 (round-trip, malformed-line tolerance, batchPut single-flush via fs.rename spy), migration tool x29 (`runExtract` + `runReinline` + `parseArgs` + bidirectional round-trip), wiring x13 (`setColumnStore` accessors, `getObservationsFor` fallback, `addObservations` / `deleteObservations` shadow-mirror, env-gated activation, end-to-end through `ManagerContext`), 12 review-fix regression tests (5 rollback × 2 reload × 1 deleted-ghost × 3 bypass-paths × 1 hyphen-path).

### Known issues (Phase 8 — deferred)

- **Pre-existing concurrency hole in `ObservationManager.addObservations`** (review #9). The method calls `storage.getGraphForMutation` (snapshot) → mutate in-memory → `await saveGraph` (mutex-protected) → shadow-write column store (unmutexed). Concurrent `addObservations` calls for the same entity can interleave between save and shadow-write, producing a column-store value that disagrees with the inline value. The race exists pre-Phase-8 at the inline level; Phase 8 makes it observable through the column store. **Fix path:** wrap `addObservations`/`deleteObservations` in `storage.graphMutex.acquire()` like `invalidateObservation` already does. Deferred to a follow-up commit to keep Phase 8 scoped.

### Added (Phase 7 — JSONL segment files)

- **Segment storage interface** (`src/core/segments/ISegmentStorage.ts`): `Segment` / `SegmentId` / `SegmentRouter` / `ISegmentStorage` types. `FnvSegmentRouter` (FNV-1a 32-bit modulo `segmentCount` — deterministic, well-distributed, matches `BloomFilter`'s existing hash). Pure helpers `splitGraphIntoSegments` / `mergeSegmentsIntoGraph` for callers that need the routing logic without I/O. `InMemorySegmentStorage` reference impl with ownership validation (rejects misrouted entities/relations at save time to surface caller bugs early).
- **File-backed segment storage** (`src/core/segments/FileSegmentStorage.ts`): per-segment JSONL files under `<rootDir>/segments/<id>.jsonl`. Per-file atomic writes via temp+fsync+rename (matches `GraphStorage.durableWriteFile` including the Windows EPERM fallback). **Manifest-based crash-atomic `saveAll`** — writes a `segments/_manifest.json` sidecar listing the staged rename moves, then a crash mid-rename is recovered forward on the next `loadAll`. Loaders never observe a torn snapshot. Per-line malformed-JSONL tolerance (corrupt tail or hand-edit doesn't take down the whole segment). `findOutgoingRelations(name)` reads one segment; `findIncomingRelations(name)` scans every segment (asymmetric by design — documented).
- **`GraphStorage` wiring** (`src/core/GraphStorage.ts`): new `segmentStorage` field populated from `MEMORY_STORAGE_SEGMENT_COUNT` env. Strict regex parsing (`^[1-9][0-9]*$`) rejects floats, exponents, hex, leading zeros, signs; upper bound `MAX_SEGMENT_COUNT = 1024`. Unset / invalid → single-file mode (byte-identical to pre-Phase-7 behavior). Append paths (`appendEntity`, `appendRelation`, `updateEntity`) fall back to a full saveAll via `appendViaSegmentSave` — less efficient than the single-file per-line append but correct. Per-segment append is a follow-up optimization. Reload-failure path catches the secondary error and surfaces both errors as an aggregated "desynced state" message so callers can detect the corner case.
- **Migration tool** (`tools/segment-jsonl/`): CLI for splitting an existing single-file JSONL into N segments and merging back. `--force` flag protects against silently clobbering existing segment files or output paths. Strict numeric `--segments` parsing rejects floats/exponents. Bidirectional round-trip survives `split → merge` cycles.
- **New env var:** `MEMORY_STORAGE_SEGMENT_COUNT` (unset = single-file mode, default). Integer in `[2, 1024]` enables segment mode; anything else falls back to single-file mode rather than throwing (graceful degradation for misconfigured deployments).
- **90 new tests**: `ISegmentStorage` x20 (FNV determinism + distribution, router validation, split/merge purity, in-memory backend round-trip + ownership), `FileSegmentStorage` x25 (round-trip, on-disk layout, missing-file tolerance, ownership validation, atomicity, stress to 100 entities × 16 segments, findOutgoing/findIncoming with `loadSegment` call-count assertions), migration tool x20 (parseArgs, runSplit, runMerge, round-trip), `GraphStorage` wiring x12 (env-var resolution including non-integer fallback, round-trip parity at =1 / =4, append paths in segment mode), review-fix regression tests x13 (manifest forward-recovery x3, malformed-line tolerance x1, strict-regex parsing x5, save+reload-failure path x1, migration overwrite protection x3).

### Notes (Phase 7 — orchestration pattern)

Phase 7 piloted the agent-driven orchestration pattern from the plan's Phase 7–11 breakdown: the orchestrator writes the foundation task (the interface contract) sequentially in main; parallel agents in git worktrees handle independent file backends + tools; orchestrator reconciles their output and writes the integration task (wiring) itself in main; one general-purpose review subagent on the cumulative diff; orchestrator applies substantive fixes and closes out. Pattern: 1 sequential interface task + 2 parallel worktree tasks + 1 sequential wiring task + 1 review + 1 close-out = ~30 min of orchestrator time on top of agent wall-clock. Saved ~10 min vs sequential execution of tasks 60+63. Pattern carries over directly to Phases 8–11.

The Phase 7 review surfaced 13 findings: 3 critical + 9 substantive + 1 nit. The critical-and-substantive 9 were applied; nit #10 (path-traversal defense-in-depth on `FileSegmentStorage` constructor) and #14 (Windows pathToFileURL heuristic in the CLI) are noted but not actioned. Notable fixes worth flagging:

- **Manifest sidecar for `saveAll`** (review #4): replaces a misleading "two-phase staging" docstring with actual crash-atomicity. Forward recovery on `loadAll` completes any pending renames from a crashed save.
- **`appendViaSegmentSave` reload-failure handling** (review #1): originally a single `try/catch` that would mask the original save error with a reload error and leave the cache desynced. Now wraps the reload in its own try/catch and throws an aggregated error.
- **Strict env-var parsing** (review #8): `parseInt('3.7')` silently truncating to `3` was a real footgun. Now uses a `^[1-9][0-9]*$` regex.

### Added (Phase 6)

- **SPARQL minimal subset** (`src/search/SPARQL.ts`): hand-rolled tokenizer + recursive-descent parser + brute-force triple-matching evaluator for SPARQL 1.1 SELECT. Supports `PREFIX`, `SELECT [DISTINCT]`, `WHERE { triples }` with `?var` / `<iri>` / `prefix:local` / `"literal"` terms, `FILTER (?v op rhs)` with `= != < > <= >= LIKE`, `LIMIT`, `OFFSET`. `graphToTriples()` exposes the RDF view of any `KnowledgeGraph` matching the convention `IOManager.exportAsTurtle` already uses. Brute-force join is reordered by selectivity (bound IRIs/literals first), then bounded by `maxSolutions` (default 100k) — protects against CPU-DoS queries when exposed over a network. `FILTER LIKE` patterns are length-capped (default 256 chars) and pre-compiled once per query. Out of scope: OPTIONAL/UNION/MINUS/BIND/GROUP BY, property paths, CONSTRUCT/ASK/DESCRIBE, SPARQL Update — callers needing those should defer to a real engine.
- **Lazy entity hydration** (`src/core/EntityProxy.ts`): `EntityProxy` carries `(name, entityType)` eagerly; `observations` / `tags` / `importance` / `parentId` / `createdAt` / `lastModified` are loaded via a single `getEntityByName` on first access and cached. `EntityProxyFactory.fromPair / fromIndex / fromName` builders; `seed()` lets a factory pre-populate the cache from an already-loaded record (avoids the second read `hydrate()` would otherwise perform in `fromName`). Returned `observations` / `tags` arrays are `Object.freeze`'d so caller `.push()` fails fast instead of silently corrupting the storage-layer cache. Enables filter-then-hydrate patterns over large entity lists without paying full observation-deserialization cost.
- **Write-ahead log for JSONL** (`src/core/WriteAheadLog.ts`): append-only `<file>.wal` companion. Synchronous `openSync` / `writeSync` / `fsyncSync` / `closeSync` per append (when `fsyncOnAppend: true`, default) to guarantee durability ordering before the main-file write. First-write does a POSIX directory fsync so a fresh WAL's dirent is durable across crashes. `replay()` reads entries with malformed-tail tolerance (the crash-during-append fingerprint) but throws on mid-log malformed lines unless `{ tolerateGaps: true }` — silent state divergence is worse than an explicit recovery error. `checkpoint()` removes the WAL after the main store has durably absorbed the entries. `applyWALToGraph()` helper applies a replayed sequence to an in-memory `KnowledgeGraph` snapshot. Wiring into `GraphStorage.saveGraph` is intentionally a follow-up — this commit ships the scaffolding so any caller can pick up durability without rebuilding the machinery.
- **72 new tests** for Phase 6 modules: `SPARQL` x32 (parser edge cases, evaluator joins, FILTER ops including the `<` / `<=` regression fix, LIKE cap, `maxSolutions` cap, selectivity reorder), `EntityProxy` x16 (lazy/cache invariant, factory builders, frozen-array mutation safety), `WriteAheadLog` x24 (append + fsync, hasPending, replay-tail vs replay-middle policy, `tolerateGaps`, checkpoint idempotence, stats, end-to-end recovery, `applyWALToGraph` for every op kind).

### Notes (Phase 6 — remaining deferrals)

- **Phase 3 steps 35 / 37 / 38 / 39 / 41**: columnar observation storage, LZ4 cold tier, JSONL segment files, mmap, tiered index — each is a multi-month feature on its own. None tractable for inclusion in a single phase iteration.
- **Phase 4 steps 42 / 43 / 45**: NestJS/Express/Next.js framework integrations, GraphQL, Elasticsearch sync — all gated on user dep approval.
- **Phase 5 steps 55 / 56 / 57 / 58**: encryption at rest (needs key-management strategy), distributed architecture (multi-month, depends on Phase 4 adapter rollout), cloud-native deployment (operations not source-code work), GPU acceleration (needs CUDA/WebGPU dep approval).

### Added (Phase 5)

- **Query Language DSL** (`src/search/QueryLanguage.ts`): SQL-flavored entity/relation DSL with hand-rolled tokenizer + recursive-descent parser + AST executor over `KnowledgeGraph`. Grammar: `FROM entities|relations [WHERE expr] [ORDER BY field [ASC|DESC]] [LIMIT n [OFFSET n]]`. Operators: `= != < > <= >= LIKE CONTAINS`, `value IN field`, `AND / OR / NOT` with parentheses, dotted attribute paths. No external parser dep. `QueryDslError` raised on syntax / unknown source / trailing garbage.
- **Graph embeddings via node2vec** (`src/search/Node2Vec.ts`): biased-random-walk + Skip-Gram-with-Negative-Sampling embedding builder. `BiasedRandomWalk` with second-order `(p, q)` parameters (1/p toward return, 1/q toward exploration; `p=q=1` reduces to DeepWalk). `SkipGramTrainer` with negative sampling — O(log V) per negative via cumulative-prefix binary search (was O(V) before review fix); excludes both context and center index from negative pool. Deterministic when seeded (mulberry32 PRNG). L2-normalized output embeddings; `topKSimilar` helper. GraphSAGE deferred to a follow-up phase.
- **Locality-Sensitive Hashing** (`src/search/LSH.ts`): random-hyperplane LSH for cosine-ANN over embeddings. Gaussian hyperplanes via Box-Muller; signed-but-stable bucket keys via unsigned hex packing. Validates `dimensions > 0` and `hyperplanesPerTable ≤ 63` at construction. Diagnostic `bucketStats()` for tuning.
- **Anomaly detection** (`src/features/AnomalyDetector.ts`): `detectStructuralAnomalies` (z-score on `in` / `out` / `total` degree — surfaces hub nodes + disconnected ones); `detectSemanticAnomalies` (k-NN cosine-distance z-score on embeddings; L2-norm-aware so callers passing un-normalized vectors don't silently produce negative distances); `detectAllAnomalies` combiner. Auto-tag and KG completion deferred.
- **CRDT collaboration scaffolding** (`src/features/CRDT.ts`): `VectorClock` (with `compare` returning `'concurrent'` on incomparable clocks), `LWWRegister<T>` (ts → replicaId tie-break), `ORSet<T>` (observed-remove set; CSPRNG add-tags via `crypto.randomBytes` so collisions don't corrupt OR-Set semantics under load), `CRDTGraph` (composes the primitives + tombstones for deletes). **Hybrid Logical Clock** ensures strict per-replica monotonicity even when many ops land in the same wall-clock ms — without it, fast back-to-back ops share a ts and tie-break only on replicaId, losing LWW. `merge()` is commutative + associative + idempotent (proved by tests).
- **Access control — ABAC** (`src/security/ABACPolicy.ts`): attribute-based rule engine. Combining algorithm: highest-priority match wins, ties resolve to deny-overrides, final tie-break on rule id (deterministic for audit logs). Wildcard `*` action support. 11 operators: `eq / neq / in / not-in / contains / starts-with / lt / lte / gt / gte / present / absent`. Nested attribute paths (e.g. `subject.team.name`) flattened with depth cap and `WeakSet` cycle protection. Malformed conditions (e.g. `op: 'in'` with non-array value) throw `ABACPolicyError` rather than silently denying.
- **Row-level filtering** (`src/security/RowLevelFilter.ts`): composable predicates AND-ed together. Built-ins: `byAttribute` (deny-on-missing by default), `byTenant` (sugar for tenant isolation), `byClassificationCap` (subject clearance ≥ row classification using a ranked vocabulary), `byTagOverlap` (label-based row security).
- **API key store** (`src/security/APIKeyStore.ts`): in-memory store with SHA-256-hashed records + constant-time validation via `crypto.timingSafeEqual`. `issue` returns plaintext exactly once; later calls only see hashes. Scopes per key; TTL via `ttlSeconds` or explicit `expiresAt`. Revocation is idempotent and preserves the record for audit. `serialize` / `load` round-trip contains no plaintext. JSDoc notes the residual timing leak in the `reason` field — callers should collapse to a single "invalid" before serializing over a network if revocation/expiry status must remain confidential.
- **147 new tests** for Phase 5 modules: `QueryLanguage` x33, `Node2Vec` x15, `LSH` x11, `AnomalyDetector` x11, `CRDT` x20, `ABACPolicy` x18, `RowLevelFilter` x11, `APIKeyStore` x18.

### Added (Phase 2 — deferred items closed alongside Phase 5)

- **API stability tiers (Phase 2 step 24)**: 19 Phase 0–4 modules tagged in their `@module` JSDoc with `@public` or `@experimental`. Modules: `IIndexHealth`, `Diagnostics`, `IndexHealthMonitor`, `CachePressureCoordinator`, `BackgroundIndexer`, `BloomFilter`, `BloomPreScreener`, `MaterializedViews`, `PartialIndexAdvisor`, `PartitionedInvertedIndex`, `QueryPlanFormatter`, `SearchStream`, `SynonymManager`, `HeuristicManager`, `EntityStateMachine`, `ObservationStore`, `IDatabaseAdapter`, `IVectorDBAdapter`, `LangChainMemoryAdapter`, `RestRouter`. Added a corresponding policy section to `CLAUDE.md`. Took the plan's alt path — tag only Phase 0–4 additions, leave pre-existing modules at the implicit `@public` level — so this is not a SemVer-breaking change. A full audit + per-symbol tiering of pre-Phase-0 modules is deferred to a v2.0.0 cut.
- **`BackupManager` extraction (Phase 2 step 29, first pass)**: extracted backup lifecycle from `IOManager` into `src/features/BackupManager.ts` (~313 LOC: `create` / `list` / `restore` / `delete` / `cleanOld` + `getDir`). `IOManager` keeps a private `BackupManager` instance and delegates the 6 backup methods to it; pre-extraction public API unchanged. New `IOManager.backupManager` getter exposes the smaller surface for callers who want to avoid the larger `IOManager` dependency. 15 unit tests covering extraction wiring, the full lifecycle, and delegation parity with `IOManager`. The remaining `IOManager` sub-modules (export, import, ingest, visualize) will be extracted in follow-up commits.

### Notes (Phase 5 — deferred items)

- **Step 52 (§13.4 SPARQL)**: full SPARQL 1.1 parser + algebra evaluator is a multi-month project on its own. Deferred to a dedicated phase. Note the RDF half (Turtle / RDF-XML / JSON-LD export) is already shipped in `IOManager`.
- **Steps 55–58**: §14.3 encryption at rest + GDPR tooling (needs key-management strategy + crypto-library decisions), §14.2 distributed architecture (multi-month, depends on Phase 4 adapter rollout), §14.4 cloud-native deployment (operations work, not source-code), §14.5 GPU acceleration (needs CUDA/WebGPU dep approval). All require user-side decisions before implementation can begin.

### Added (Phase 4)

- **`IDatabaseAdapter` interface** (`src/adapters/IDatabaseAdapter.ts`): contract for backing the knowledge graph with an external database. CRUD methods plus `applyBatch` (atomic — `InMemoryDatabaseAdapter` snapshot-restores on throw), `streamEntities` (AsyncIterable for cursor-style backends), `withTransaction`. Includes `NullDatabaseAdapter` (every method including `connect()` rejects so misconfigured callers fail loud) and `InMemoryDatabaseAdapter` (test-only reference impl). Real Postgres/Mongo adapters live in companion packages — no external dep added.
- **`IVectorDBAdapter` interface** (`src/adapters/IVectorDBAdapter.ts`): contract for offloading semantic search to an external vector database. `connect` / `upsert` / `query` / `remove` / `stats`. Includes `InMemoryVectorAdapter` (linear-scan cosine reference impl). Zero-magnitude vectors return `NaN` from the similarity helper and are filtered out in `query` rather than silently scoring as 0. Real Weaviate/Pinecone/Qdrant adapters live in companion packages.
- **`RestRouter`** (`src/adapters/RestRouter.ts`): framework-agnostic dispatch table. `:name`-pattern routes, `RestRequest` / `RestResponse` envelopes, `dispatch(req)` for any framework, plus a built-in Node `http` `serve(req, res)` adapter (auto-parses JSON bodies, writes JSON responses). `RestRouter.withDefaults(ctx)` mounts entity + search routes; the POST handler validates Entity shape (rejects with 400 on malformed body — replaced an unsafe `as never` cast with a real shape check).
- **`LangChainMemoryAdapter`** (`src/adapters/LangChainMemoryAdapter.ts`): structurally matches LangChain's `BaseChatMemory` contract without taking a `langchain` dep. `loadMemoryVariables` (with defensive timestamp sort against future `MemoryEngine` ordering changes) + `saveContext` + `clear` + configurable input/output/memory keys. Foreign turns (without the `[role=...]` prefix) fall back to `'unknown'` rather than being silently relabeled as `user`.
- **45 new tests** for adapters and wiring follow-ups: `IDatabaseAdapter` x10, `IVectorDBAdapter` x9, `RestRouter` x8, `LangChainMemoryAdapter` x7, `makeTFIDFUpdater` x3, `setBloomPreScreener` x3, `ctx.observationStore` x3, `applyBatch` atomicity x1, `withTransaction` round-trip x1.

### Changed (Phase 4)

- **`BackgroundIndexer.makeTFIDFUpdater`** (Phase 3 follow-up wiring): the factory's `applyUpsert` now uses `IGraphStorage.getEntityByName` (O(1) via the NameIndex) instead of `loadGraph().find()` (O(n) per upsert). Major perf improvement at scale.
- **`ObservationStore`** gains `internEntityObservations(entity)` and `releaseEntityObservations(hashes)` convenience helpers; exposed via lazy `ctx.observationStore` getter on `ManagerContext`. JSDoc clarifies the store is per-`ManagerContext` and per-process — no on-disk persistence, no seed from existing graph entities.
- **`FuzzySearch.setBloomPreScreener` / `hasBloomPreScreener`**: opt-in candidate pre-screen that intersects with the Bloom filter's output BEFORE the Levenshtein scan. Correctness preserved — the pre-screen falls back to the unfiltered candidate set when the screener returns zero matches (regression test verifies "Alise" still finds "Alice" through fuzzy search even though "alise" isn't in any entity's bloom filter).

### Notes (Phase 4 — deferred items)

- **Steps 42 / 43 / 45**: §12.5 NestJS / Express / Next.js framework integrations, §12.4 GraphQL support, §12.3 Elasticsearch sync. Each requires a real external dep (`@nestjs/common`, `graphql`, `@elastic/elasticsearch`) that the plan flags as "gated on dep approval." Skipped pending consumer / dep-approval decisions.
- **Phase 2 step 24** (API tiering) remains blocked on the v2.0 SemVer cut decision.
- **Phase 2 step 29** (split `IOManager.ts` 1934 LOC) still pending its own dedicated commit.

### Added (Phase 3)

- **Query result streaming** (`src/search/SearchStream.ts`): `streamArrayInChunks` (chunked yield with `setImmediate` between chunks for early-break responsiveness), `streamMergedByScore` (priority-queue merge over multiple `AsyncIterable<ScoredItem>` sources — precondition: per-source descending order, documented), `collectStream` helper.
- **Background index maintenance** (`src/search/BackgroundIndexer.ts`): decouples index updates from the write path. Gated on `MEMORY_INDEX_UPDATE_MODE=async`. Per-entity coalescing rules with explicit merge matrix. Concurrent `flush()` calls share an in-flight promise + chain a follow-up drain when the queue grows during a flush — no starvation under sustained writes. Force-flush on max-batch dispatched via `setImmediate` to avoid re-entering the emit handler synchronously.
- **Observation deduplication** (`src/core/ObservationStore.ts`): content-addressable SHA-256 store with reference counting. `release()` returns tri-state `'removed' | 'decremented' | 'unknown'` so callers distinguish no-ops from successful decrements. `intern` / `get` / `refCount` / `stats` / `internAll` / `getAll`. Entity shape unchanged; wiring into `EntityManager` is a follow-up.
- **Index partitioning by entity type** (`src/search/PartitionedInvertedIndex.ts`): per-entityType partitioned router over `OptimizedInvertedIndex`. `searchPartition(type, terms)` for typed queries (proportional to per-type document count rather than full graph), `searchAcrossAll(terms)` snapshots the partition list before iterating to protect against concurrent `dropPartition`. `IIndexHealth.health()` rolls partitions up.
- **Heuristic Guidelines Manager** (`src/agent/HeuristicManager.ts`): closes the **last unshipped Phase 3B item**. `add` / `match` (Jaccard token-overlap × confidence — symmetric so a 1-token query against a 10-token condition isn't penalised out of proportion) / `reinforce` (asymptotic toward 1) / `recordContradiction` (asymptotic toward 0) / `detectConflicts` (overlap vs literal-negation contradiction). Stopword-aware tokeniser keeps short tokens like "PR", "AI", "go".
- **3 of 4 deferred Phase 2 wirings:** `PartialIndexAdvisor` wired into `SQLiteStorage.recordFilter()` (deferred DDL via `setImmediate` so the calling search returns first); `EmbeddingCache` and `QueryPlanCache` now `implements PressureAwareCache` with single-sort O(n log n) `evictTo`; `ctx.materializedViews` lazy getter exposed on `ManagerContext`. The remaining `BloomPreScreener` → `FuzzySearch` wiring requires FuzzySearch restructuring and stays deferred.
- **75 new tests** (58 from Phase 3 modules + 17 from review-driven wiring tests): `ObservationStore` x10, `SearchStream` x8, `BackgroundIndexer` x7, `PartitionedInvertedIndex` x8, `HeuristicManager` x8, `PressureAwareCache` interface tests on both caches x10, `recordFilter` round-trip x2, `ctx.materializedViews` + `ctx.cachePressure` x4, plus inline. `test:ci` total now 6150 / 6150 passing.

### Notes (Phase 3 — deferred items)

- **Steps 35–41**: §4.3 columnar storage, §3.2 lazy hydration, §3.4 compressed in-memory (LZ4 cold tier), §5.3 JSONL segments, §5.4 mmap, §2.1 WAL for JSONL, §1.5 tiered index. Each is months of dedicated work — they warrant standalone phases rather than being bundled into a single commit.
- **Wiring follow-ups still outstanding**: `BloomPreScreener` → `FuzzySearch` (needs FuzzySearch restructuring), `BackgroundIndexer` ↔ `TFIDFEventSync` (no production caller registers a real `IndexUpdater` yet), `ObservationStore` → `EntityManager` (Entity write path still stores full strings).
- **Phase 2 step 24** (API tiering) remains blocked on the v2.0 SemVer cut decision.
- **Phase 2 step 29** (split `IOManager.ts` 1934 LOC) still pending its own dedicated commit.

### Added (Phase 2)

- **Pre-execution spell correction** (`src/search/SearchSuggestions.ts`): new `getVocabulary()` (cached Set built from entity names + types + observation tokens), `correctQuery(q, options)` with conservative defaults (skip <4-char tokens, skip exact matches, only substitute on unique closest match within `maxDistance`). New `attachInvalidator(events)` wires the cache to a `GraphEventEmitter` for automatic invalidation on entity create/update/delete.
- **Synonym expansion** (`src/search/SynonymManager.ts`): new module gated on `MEMORY_SYNONYM_EXPANSION` (default off). `add(group)` registers symmetric mappings; `expand(query)` returns OR-grouped tokens; `autoDetectFromGraph()` adds frequent co-occurrence pairs above `minSupport` (per-entity dedup so a single entity with repeated observations doesn't inflate counts).
- **SQLite partial-index advisor** (`src/search/PartialIndexAdvisor.ts`): tracks `entityType` / `projectId` filter frequency; recommends `idx_advisor_*` partial indexes; `apply(db)` creates/drops via DDL with runtime column-whitelist re-validation. Indexes the filter column itself (not `entities(name)`). Gated on `MEMORY_SQLITE_AUTO_INDEX`.
- **`QueryCostEstimator` adaptive feedback** (`src/search/QueryCostEstimator.ts`): new `recordExecution(method, count, ms)` updates a per-method EWMA (alpha=0.2). `getBaseTimeForMethod` prefers the EWMA once seeded; falls back to the configured constant otherwise. Min-bound floor on observed time (`1e-6` ms/entity) prevents zero-sample seeding.
- **Batch mutation API** (`src/core/ManagerContext.ts`): new `ctx.batch(async (b) => {...}, options?)` wraps the existing `BatchTransaction` builder with a callback-style API. Aborts the batch when the callback throws (clears the queue + propagates).
- **Materialized search views** (`src/search/MaterializedViews.ts`): `MaterializedViewsManager` registers named views (filter predicates), caches members, auto-invalidates via `entity:created/updated/deleted` events. Race-safe `query()` re-checks `dirty` after `await loadGraph()`.
- **Bloom filter pre-screening** (`src/search/BloomFilter.ts` + `src/search/BloomPreScreener.ts`): pure-TS `BloomFilter` (FNV-1a + double-hash; `h2` forced odd to prevent subgroup collapse on even-`bitCount` filters). `BloomPreScreener` builds per-entity term filters (dynamic capacity sized to actual token count) plus global type/tag filters. Designed as a candidate-set pre-screen before fuzzy / semantic search.
- **Cache pressure coordinator** (`src/utils/CachePressureCoordinator.ts`): caches register via `PressureAwareCache { name, currentEntries, evictTo }` interface. Proportional eviction (with `minRetentionEntries` floor) when total exceeds `MEMORY_CACHE_BUDGET_ENTRIES`. Gated — disabled when the env var is unset.
- **63 new tests** covering DistillationPipeline (6, closing the test gap), SearchSuggestions vocab + correctQuery (6), SynonymManager (8), PartialIndexAdvisor (6), QueryCostEstimator EWMA (6), BloomFilter + BloomPreScreener (12), MaterializedViewsManager (7), CachePressureCoordinator (6), and `ctx.batch()` (3). `test:ci` total now 6092 / 6092 passing.

### Changed (Phase 2)

- **`zod ^3.24.1 → ^4.4.3`**, **`commander ^12.1.0 → ^14.0.3`**, **`chrono-node ^2.9.0 → ^2.9.1`**. All major bumps landed with zero source changes — codebase usage was conservative enough that the test suite (6028 tests) passed before any review fixes were applied.
- **`CLAUDE.md` env-var matrix** gained `MEMORY_SQLITE_AUTO_INDEX`, `MEMORY_SYNONYM_EXPANSION`, and `MEMORY_CACHE_BUDGET_ENTRIES`.

### Notes (Phase 2 — deferred items)

- **Step 24 (§15.8 API tiering)** — blocked per the plan's risk: marking previously-public symbols `@internal` is itself a SemVer-breaking change, regardless of whether `api-extractor` removes them at build time. Needs an explicit v2.0 cut decision before starting; deferred until that decision is made.
- **Step 29 (§15.1 split god-object `IOManager.ts` at 1934 LOC)** — too large to bundle into the Phase 2 commit alongside everything else. Will be addressed in a dedicated follow-up commit.
- **Caller wiring** — the four new infrastructure modules (`PartialIndexAdvisor`, `MaterializedViewsManager`, `BloomPreScreener`, `CachePressureCoordinator`) ship with smoke-test coverage but are NOT yet wired into the search / cache hot paths. Wiring each into the appropriate caller is a follow-up. The contracts were chosen to make wiring straightforward (e.g., `PressureAwareCache` matches the existing `EmbeddingCache` / `QueryPlanCache` shape).

### Added (Phase 1)

- **`SECURITY.md`** — top-level threat model and controls inventory: path confinement (`validateFilePath`), FTS5 query sanitisation (`SQLiteStorage.fullTextSearch`), LIKE wildcard escaping (`simpleSearch`), XML entity encode/decode (`IOManager`), prototype-pollution guard (`sanitizeObject`), PII redaction (`PiiRedactor`), CLI input flow, known limitations, and a maintainer checklist.
- **`searchManager` graph-analytics additions** (`src/core/GraphTraversal.ts`):
  - `calculateHITS(maxIter?, tolerance?, topN?)` — Kleinberg's hubs-and-authorities with power iteration and L2 normalisation. Returns `{ hubs, authorities, iterations, converged }`.
  - `findCliques({ minSize?, maxCliques? })` — Bron-Kerbosch with the Tomita-Tanaka-Takahashi pivot optimisation. Returns maximal cliques sorted longest-first.
  - `findCommunities({ maxIter?, tolerance? })` — two-phase Louvain (greedy moves → community contraction → repeat). Returns `{ communities, modularity, levels }`. Edge-doubling fix for self-loops.
- **SQLite read connection pool** (`src/core/SQLiteStorage.ts`): new `MEMORY_SQLITE_READ_POOL_SIZE` env var (default 4). Round-robin read connections via `pickReadConnection()`; reads through `fullTextSearch` and `simpleSearch` use the pool. Pool readers open with `readonly: true`. `closeReadPool()` invoked from both `clearCache` and `close`.
- **BM25 incrementality** (`src/search/BM25Search.ts`): `addDocument`/`removeDocument`/`updateDocument` mirror the `TFIDFIndexManager` API with O(1) running-average doc-length updates. `addDocument` is a no-op until `buildIndex()` runs (matches TF-IDF semantics).
- **TFIDFEventSync coalescing** (`src/search/TFIDFEventSync.ts`): index events for the same entity within `MEMORY_INDEX_COALESCE_MS` (default 50 ms) collapse into a single update via a per-entity-name pending Map with explicit merge rules (`create + update → create`, `create + delete → cancel`, etc.). New `flushNow()` for tests, new `{ coalesceMs }` constructor override, `process.on('beforeExit')` drain on shutdown, `disable()` flushes synchronously before unsubscribing.
- **Entity state machine** (`src/core/EntityStateMachine.ts`): new `Entity.lifecycleStatus?: 'draft' | 'published' | 'archived'` field (named to avoid clashing with the pre-existing `SessionEntity.status` union). `EntityStateMachine` validates transitions; `EntityManager.updateEntity` enforces them. Persisted by both backends. `SearchFilterChain` defaults to `[DEFAULT_ENTITY_STATUS]` (= `'published'`) — drafts and archived entities are excluded from search unless callers opt in.
- **`AbortSignal` cancellation in `ParallelSearchExecutor`**: new `ParallelSearchOptions.signal?: AbortSignal`. Each layer wrapped in a `withCancel` helper that races against the abort event — already-aborted skips synchronously, mid-flight abort drops results without waiting. Existing executor behaviour unchanged when `signal` is omitted.
- **`ctx.diagnostics()`** (`src/utils/Diagnostics.ts`): single-call snapshot composing over `ctx.indexHealth()` plus an entity-counts panel. Side-effect-free — uses the new `IGraphStorage.cachedGraph` getter rather than forcing a load.
- **`IGraphStorage.cachedGraph`** — new public read-only getter on the storage interface (implemented by both `GraphStorage` and `SQLiteStorage`).
- 23 new smoke tests covering HITS, Bron-Kerbosch, Louvain, `EntityStateMachine`, BM25 incrementality, and `ParallelSearchExecutor` AbortSignal cancellation.

### Changed (Phase 1)

- **Pre-existing latent XML decode-order bug fixed** (`src/features/IOManager.ts`): the import-side `decodeXmlEntities` helper now runs `&amp;` LAST so double-encoded entities like `&amp;lt;` decode to `&lt;` (literal) rather than `<`. The `SECURITY.md` audit surfaced the divergence.
- **CLAUDE.md env-var matrix** gained the two new Phase 1 vars (`MEMORY_SQLITE_READ_POOL_SIZE`, `MEMORY_INDEX_COALESCE_MS`).
- **`SearchFilterChain.hasActiveFilters`** now reports `lifecycleStatus` when explicitly set (only the implicit default-to-published is silent).

### Notes

- The previous `[Unreleased]` "Fixed (follow-up — pre-existing issues surfaced during Phase 0)" section already addressed Phase 1 step 10 (`§15.3 Eliminate as any`) early. That work landed in commit `9d19e87`.

## Phase 0 (hygiene + scaffolding)

All seven items in Phase 0 landed plus three review rounds. No SemVer-breaking changes.

### Added

- **ESLint flat config** at `eslint.config.mjs`. Enforces `@typescript-eslint/no-explicit-any`, `no-console`, and `@typescript-eslint/no-floating-promises` at error severity. Logger implementations (`src/utils/logger.ts`, `src/search/QueryLogger.ts`) and the CLI bin entry are excepted from `no-console`. New scripts: `npm run lint` and `npm run lint:fix`.
- **`searchManager.explainPlan(query)`** — returns `{ ascii, json }`, where `ascii` is a tree-formatted view of the underlying `QueryPlan` (from the existing `QueryPlanner` pipeline) and `json` is the raw plan. New module: `src/search/QueryPlanFormatter.ts`.
- **`ctx.indexHealth()`** — aggregate health snapshot over `RankedSearch`'s TF-IDF index and the embedding subsystem. Side-effect-free (does not force lazy construction). New modules: `src/utils/IIndexHealth.ts`, `src/utils/IndexHealthMonitor.ts`. Future `ctx.diagnostics()` will compose over this shape.
- **CLI pipe support** — when stdin is piped (non-TTY) and no positional subcommand is on argv, `memoryjs` reads stdin line-by-line via `readline` and runs each line as a command. Lines starting with `#` are comments; quoted args (single or double, with backslash escapes) are respected. Global flags (`--storage`, `--output-format`, etc.) come from the outer invocation: `cat commands.txt | memoryjs --output-format=table`.
- **`TFIDFIndexManager.health()`** and **`OptimizedInvertedIndex.health()`** — both now `implements IIndexHealth`. **`RankedSearch.getIndexHealth()`** delegates to its index manager and returns a "disabled" snapshot when no `storageDir` was supplied.

### Changed

- **`package-lock.json` is now committed.** Previously gitignored per the "use `npm ci` in CI" comment, but the same gotcha in `CLAUDE.md` acknowledged "dependencies may drift between machines". Reproducible builds win.
- **Centralised logging.** 19 `console.*` call sites in non-CLI / non-logger code now route through the existing `src/utils/logger.ts` facade. The 4 `console.*` calls inside `src/utils/logger.ts` itself and the 4 inside `src/search/QueryLogger.ts` are intentional — those modules ARE the logger implementations.
- **`DecayScheduler.start()`** now `.unref()`s its `setInterval` (mirrors the existing `ConsolidationScheduler` pattern) so the scheduler does not by itself keep the Node.js process alive.
- **`taskScheduler` floating-promise fixes.** Two `processNext()` callsites that were fire-and-forget without explicit handling now go through a new `kickProcessNext()` helper that wraps each call with `.catch(logger.error)`. Errors that escape `processNext`'s internal try/catch surface in the logger instead of being silently dropped.
- **`AgentMemoryManager.recordAccess`** and **`registerAgent`** — both now wrap their async-called-from-sync-wrapper invocations in `.catch(logger.error)`. Public signatures unchanged (still `void`); errors that previously rode the unhandled-rejection path now log and continue. Documented as a known limitation; tightening the contract requires an API change deferred to Phase 2 (API tiering).
- **`DistillationPipeline`, `DistillationStats`, `DistillationResult` marked `@internal`.** No internal consumers; not wired through `ManagerContext`. The symbols remain exported for forward compatibility but are not part of the stable public surface.
- **CLI safety nets.** New `process.on('unhandledRejection' | 'uncaughtException')` handlers at module load. Both route through the logger and **do not** call `process.exit(1)` — so other handlers (notably `WorkerPoolManager.uncaughtExceptionHandler`'s worker shutdown) get to run and Node's default exit semantics apply.
- **Migration logging messages.** `entityUtils.ensureMemoryFilePath`'s "Found legacy memory.json" / "Successfully migrated" messages now go through `logger.info` (which writes to stderr like the rest of the logger and prefixes `[INFO]` itself). The duplicate `[INFO]` prefix in the message string was dropped. Visible to anyone scraping these messages from stdout — they now appear on stderr.

### Notes

- A follow-up commit (same `[Unreleased]`) cleared all 18 pre-existing `as any` casts (Phase 1 step 10 done early), removed 4 unused `eslint-disable` directives, and resolved the 10 pre-existing test failures (9 plan-doc-audit signing, 1 entityUtils Windows-path test). `npm run lint` exits 0; `npm run test:ci` passes 6008/6008.

### Fixed (follow-up — pre-existing issues surfaced during Phase 0)

- **All 18 `no-explicit-any` lint errors** (§15.3 / Phase 1 step 10). ENOENT casts now use `NodeJS.ErrnoException`. `(e: any)` filter/sort callback annotations dropped in favour of TS inference. `(this.storage as any)` in `ContextWindowManager.wakeUp` replaced with `as GraphStorage` plus a TODO comment about the deeper storage-abstraction issue (`EntityManager` and `ObservationManager` are typed for the concrete `GraphStorage`, not `IGraphStorage`). `ProfileManager.extractFromSession`'s load-bearing `as any` (it was passing observation strings to `SalienceEngine.calculateSalience` which expects an `AgentEntity`) replaced with `as unknown as AgentEntity` and a TODO documenting the underlying call-signature mismatch. Two `GraphEventListener<any>` cases in `GraphEventEmitter` retained behind explicit `eslint-disable` + comments noting that TS function-parameter contravariance prevents the heterogeneous listener Set from being typed precisely.
- **4 unused `eslint-disable` directives removed** from `src/features/IOManager.ts` (no-template-curly-in-string block disable + matching enable), `src/utils/parallelUtils.ts` (x2 `no-new-func`), `src/utils/taskScheduler.ts` (`no-new-func`). The `SECURITY NOTE` JSDoc above each kept-line `new Function()` site stays.
- **`tests/unit/tools/plan-doc-audit.test.ts`** — three `beforeEach` hooks now call `git config commit.gpgsign false` and `git config tag.gpgsign false` after `git init` so the temp-repo commits no longer hit the sandboxed signing server. Restores 9 tests.
- **`tests/unit/utils/entityUtils.test.ts:769–783`** (`validateFilePath > rejects absolute paths outside baseDir`) — fixtures are now platform-aware (`/etc/test/memory.jsonl` vs `/base` on POSIX; `C:\Users\test\memory.jsonl` vs `C:\base` on Windows). The original hard-coded `C:\` paths were treated as relative on Linux which silently passed the confinement check.

## [1.15.0] - 2026-04-26

Adds the `PiiRedactor` sub-feature, extends `CreateEntitySchema` and `ExtendedExportFormatSchema` for the η.6.3 / η.4.4 / η.5.4 surfaces, surfaces RDF formats through the CLI, and resolves the global vs subcommand `--format` flag clash. Picked up smoke-test fixes (`b1672c8`, `4b6382a`) discovered during memory-mcp v12.2.0 pre-publish testing on 2026-04-25.

### Added (Phase η.6.3 — `PiiRedactor` sub-feature)

Pluggable regex-based redactor for personally identifiable information. Applied on export only — does not mutate storage. New module: `src/security/`.

- **`PiiRedactor`** — apply via `redact(text)` / `redactWithStats(text)` / `redactGraph(graph)`. The `*WithStats` variant returns per-pattern counts for compliance audit trails (proves N PII items were stripped without surfacing values).
- **`DEFAULT_PII_PATTERNS`** — bundled patterns for email, U.S. SSN, credit card (13-19 digits in 4-digit groups OR unbroken), North American phone, IPv4. Conservative; false-positive bias preferred over false-negative for PII.
- **Caller customization** via `{ patterns, additionalPatterns }` constructor options: `patterns` replaces the bank entirely, `additionalPatterns` layers on top of defaults.
- **No new deps.** Pure TS regex.
- Out of scope (deferred per the plan): `InputValidator` (zod gated), `EncryptionAdapter` (SQLCipher gated).

14 new tests in `tests/unit/security/PiiRedactor.test.ts`. Closes T61 sub-section η.6.3 PII subset.

### Added (Phase 3B.5 — Active Retrieval)

Iterative query-rewriting retrieval loop. New module: `src/agent/retrieval/`.

- **`QueryRewriter`** — pure token-overlap expansion. Given a base query and a set of result snippets, extracts the highest-co-occurring tokens (excluding the query's own tokens and a stopword set) and emits an expanded query. No LLM required.
- **`ActiveRetrievalController`** — wraps `RankedSearch` for the search step and `QueryRewriter` for the expansion step.
  - `shouldRetrieve(context)` — cost heuristic. Rejects empty queries; denies when estimated cost exceeds `costThreshold` (default 1000 tokens) or per-call `budgetTokens`.
  - `adaptiveRetrieve(context)` — runs up to `maxRounds` (default 3) of (search → score coverage → rewrite). Stops early when coverage reaches `minCoverage` (default 0.6) or no expansion tokens are available. Returns the highest-coverage round's results plus the full per-round trace.
  - Coverage estimate: average of top-3 result scores, clamped to [0, 1].
- **`ctx.activeRetrieval`** — new lazy getter on `ManagerContext`. Wires `rankedSearch` automatically.
- Distinct from `LLMQueryPlanner` (which decomposes via LLM) — `ActiveRetrievalController` is purely symbolic and works without any LLM provider.

15 new tests in `tests/unit/agent/ActiveRetrieval.test.ts`. Closes T62 sub-section 3B.5 — **all four 3B.4-3B.7 sub-sections of the Memory Theory plan are now shipped**.

### Added (Phase 3B.7 — World Model)

Orchestrator that composes existing services into a single facade for "what does the agent think the world looks like?" New module: `src/agent/world/`.

- **`WorldStateSnapshot`** — immutable value object. `entitiesByName: ReadonlyMap<string, WorldStateEntity>`, `takenAt: ISO8601`. Each `WorldStateEntity` carries `{ name, entityType, importance?, confidence?, observationCount, tags, lastModified? }` — only the fields that drive change detection.
- **`snapshot.diffTo(next)`** — pure: returns `{ removed[], added[], modified[] }`. `modified[i].fields` lists the differing field names. Tag comparison is set-based (order-insensitive).
- **`snapshot.toJSON()` / `WorldStateSnapshot.fromJSON()`** — JSON serialization roundtrip.
- **`WorldModelManager`** — composer.
  - `getCurrentState()` — fresh snapshot from the live graph; capped at `maxSnapshotSize` (default 1000); over-cap, prefers high-importance entities.
  - `validateFact(observation, entityName)` — delegates to `MemoryValidator.validateConsistency` if wired, returns `null` otherwise (caller must distinguish "not checked" from "passed").
  - `predictOutcome(actionEntity, candidates)` — delegates to `CausalReasoner.findEffects` if wired, returns `[]` otherwise.
  - `detectStateChange(before, after)` — direct passthrough to `WorldStateSnapshot.diffTo`.
- **`ctx.worldModelManager`** — new lazy getter on `ManagerContext`. Wires `entityManager`, `causalReasoner`, and `memoryValidator` automatically.

13 new tests in `tests/unit/agent/WorldModel.test.ts`. Closes T62 sub-section 3B.7 — only 3B.5 (Active Retrieval) remains in the 3B.4-3B.7 cluster.

### Added (`ManagerContext` lazy getters for new managers)

Four new managers shipped this round are now reachable from the public `ManagerContext` facade:

- `ctx.procedureManager` — `ProcedureManager` (3B.4) backed by `ctx.entityManager`.
- `ctx.causalReasoner` — `CausalReasoner` (3B.6) backed by `ctx.graphTraversal`.
- `ctx.roleAssignmentStore` — `RoleAssignmentStore` (η.6.1), in-memory only by default.
- `ctx.rbacMiddleware` — `RbacMiddleware` (η.6.1), backed by `ctx.roleAssignmentStore`.

All four follow the existing lazy-getter pattern: same instance returned on re-access; constructed on first call. They depend only on stable core managers (entity, graphTraversal) — no `agentMemory()` reset is needed when the agent-memory facade is reconstructed.

6 new wiring tests in `tests/unit/core/manager-context-new-managers.test.ts`.

### Added (Phase 3B.4 — Procedural Memory)

First-class executable-procedure storage and execution. Distinct from semantic facts (what's true) and episodic events (what happened) — procedures are *how* to do things. New module: `src/agent/procedural/` + types in `src/types/procedure.ts`.

- **`ProcedureManager`** — primary API. `addProcedure({ steps, ... })` auto-generates an id, persists; `getProcedure(id)`, `getStep(id, order)`, `getNextStep(id, currentOrder)`, `openSequencer(id)`, `matchProcedure(context, candidates, threshold?)`, `refineProcedure(id, feedback)`.
- **`ProcedureStore`** — thin wrapper over `EntityManager`. Persists each procedure as `entityType: 'procedure'`. Steps + metadata encoded as JSON observations (`[procedure-steps]:<json>` + `[procedure-meta]:<json>`); description as a plain observation. Roundtrips through both JSONL and SQLite without schema changes.
- **`StepSequencer`** — pure stateful cursor for execution. `current()` / `next()` advance through steps; `branchToFallback()` redirects to the current step's `fallback` chain (single-level; nest fallbacks via `step.fallback.fallback` for deeper recovery). `next()` after a fallback advances past the original step so main-track flow resumes correctly.
- **Token-overlap matching** — `matchProcedure` scores candidates by Jaccard-like overlap between context tokens and the union of (`name`, `triggers`). Sorted by score descending; threshold cutoff supported.
- **EWMA refinement** — `refineProcedure` increments `executionCount` and updates `successRate` with `α = 0.2` (configurable). First feedback initializes from a 0.5 neutral baseline; subsequent feedback smooths toward the observed signal. Successful runs converge toward 1.0; failures toward 0.0.
- **Storage contract**: empty descriptions are skipped (the storage layer rejects empty observations). Free-form caller-defined steps; no LLM/sandboxing.
- Barrel-exported from `src/agent/index.ts`.

22 new tests in `tests/unit/agent/ProcedureManager.test.ts`. Closes T62 sub-section 3B.4.

### Added (Phase 3B.6 — Causal Reasoning)

Symbolic forward / backward / counterfactual inference over a causal-relation subgraph. New module: `src/agent/causal/`.

- **`CausalReasoner`** — wraps `GraphTraversal.findAllPaths` filtered to causal relation types (default set: `causes`, `enables`, `prevents`, `precedes`, `correlates`; caller-overridable). Scores each chain by the product of per-edge `causalStrength` (read from `Relation.metadata.causalStrength`; defaults to 1 when absent).
- **`findEffects(cause, candidates, maxDepth?)`** — chains starting at `cause` reaching any of `candidates`. Sorted by score descending.
- **`findCauses(effect, candidates, maxDepth?)`** — symmetric: chains from any candidate cause to `effect`.
- **`counterfactual({ seed, removeFrom, removeTo, predict, maxDepth? })`** — chains from `seed` to `predict` that DO NOT use the named edge. Pure: doesn't mutate the underlying graph. Compare against `findEffects` to see which chains the removal kills.
- **`detectCycles(seed, maxDepth?)`** — depth-bounded DFS over the causal subgraph. Each cycle returned as `{ cycle: [n0, n1, ..., n0], relations: [...] }`. JSDoc'd caveat: treats `prevents` as a directed edge (NOT a logical negation), so prevents+enables triangles are flagged as cycles.
- Configurable: `{ causalTypes, maxDepth }` constructor options. Default `maxDepth: 6`.
- Probabilistic Bayes-net inference deferred — needs an external lib; gated per the plan.

15 new tests in `tests/unit/agent/CausalReasoner.test.ts`. Closes T62 sub-section 3B.6.

### Added (Phase η.6.1 — Role-Based Access Control)

Named-role permission system layered above the η.5.5.b visibility model. New module: `src/agent/rbac/`.

- **`RbacTypes.ts`** — `Role` (`reader | writer | admin | owner | string`), `Permission` (`read | write | delete | manage`), `ResourceType` (`entity | relation | observation | session | artifact`), `RoleAssignment`, `RbacPolicy` interface.
- **`PermissionMatrix.ts`** — `DEFAULT_PERMISSION_MATRIX`: monotonic role hierarchy where reader→read; writer→read+write; admin→read+write+delete; owner→all four. `permissionsForRole(role, resourceType, matrix?, overrides?)` looks up grants, with optional per-resource-type overrides. Unknown roles return empty (fail-safe).
- **`RoleAssignmentStore.ts`** — in-process `Map<agentId, RoleAssignment[]>` with optional JSONL sidecar persistence. `assign` / `revoke` / `list` / `listActive(agentId, now?)`. `listActive` filters by `validFrom`/`validUntil` window. `hydrate()` replays the JSONL file on construction; tolerant of missing files and corrupt lines.
- **`RbacMiddleware.ts`** — `RbacPolicy` implementation. `checkPermission(agentId, action, resourceType, resourceName?, now?)` consults the store for active assignments matching resourceType (exact OR universal/undefined) and `scope` prefix, then checks the matrix. Falls back to `defaultRole` (default `'reader'`) when no assignment matches; pass `defaultRole: undefined` to deny unregistered agents entirely.
- **Three matching dimensions** per assignment: resource type (exact or universal), name scope (prefix match), validity window. Multiple grants compose — any matching grant that includes `action` suffices.
- Barrel-exported from `src/agent/index.ts`.

22 new tests in `tests/unit/agent/rbac.test.ts`. Closes T61 sub-section η.6.1 (no-deps subset of Enterprise plan).

### Added (Phase η.5.5.a — Multi-Agent Conflict View on `CollaborativeSynthesis`)

`SynthesisResult` gains a `conflicts: ConflictView[]` field. After BFS-traversing neighbors and salience-scoring them, the synthesizer groups by *logical entity identity* (`rootEntityName`, falling back to `name`) and reports any group containing 2+ candidates from distinct `agentId`s as a conflict.

- **`ConflictView`** — `{ entityName, candidates[], recommendedWinner }`. Each candidate carries `{ agentId, entity, score }` where `score = (confidence ?? 0.5) × salienceScore`. `recommendedWinner` is the highest-scored agentId (advisory).
- **`CollaborativeSynthesis.resolveConflicts(result, policy)`** — pure function returning a `Map<entityName, AgentEntity>` of winners per the supplied policy. Does not mutate the synthesis result or persist anything; callers feed winners back through their write path.
- **Four resolution policies**: `most_recent` (latest `lastModified`), `highest_confidence`, `highest_score` (the recommendation), `trusted_agent` (named agent wins if present, else fallback to `highest_score`).
- **Skips entities with no `agentId`** — they can't participate in multi-agent conflict (no attribution to disagree with). A single-agent version chain (multiple versions, same author) is also NOT a conflict.

11 new tests (28 total) in `tests/unit/agent/CollaborativeSynthesis.test.ts`. All 1370 agent unit tests pass. Closes T60 sub-feature 5.5.a — every no-deps subset of η.5.5 (b/c/d/a) is now shipped; only 5.5.e (CRDT, gated) remains.

### Added (Phase η.5.5.d — Audit Attribution Enforcer)

- **`CollaborationAuditEnforcer`** (`src/agent/collaboration/`) — thin proxy over `EntityManager` that forces every mutation to carry an `agentId` and appends an `AuditLog` entry on success.
  - Distinct from `GovernanceManager`: enforces *attribution only* — never blocks writes on policy grounds.
  - Three operations: `createEntities(entities, agentId)`, `updateEntity(name, updates, agentId, options?)`, `deleteEntities(names, agentId)`.
  - **Two modes** via `{ mode: 'strict' | 'lenient' }` constructor option:
    - `strict` (default) — empty/undefined/whitespace `agentId` throws `AttributionRequiredError`.
    - `lenient` — accepts calls without agentId; audit entry omits the field. Useful for back-compat wrapping around legacy callers.
  - **Composes with η.5.5.c OCC** — `updateEntity` forwards `expectedVersion` option to `EntityManager.updateEntity`; `VersionConflictError` propagates and prevents the audit entry from being written (failed writes don't pollute the trail).
  - **Captures full snapshots** — `update` audit entries include `before` (pre-update read) and `after` (post-update result); `delete` entries include `before`. `delete` skips audit entries for non-existent names (no-op match).
- **`AttributionRequiredError`** (`src/utils/errors.ts`) — extends `KnowledgeGraphError`; raised by the enforcer in strict mode. Carries the operation name in context.
- Barrel-exported from `src/agent/index.ts`.

11 new tests in `tests/unit/agent/CollaborationAuditEnforcer.test.ts`. Closes T60 sub-feature 5.5.d.

### Added (Phase η.5.5.c — Optimistic Concurrency Control)

`EntityManager.updateEntity` now accepts an optional `{ expectedVersion: number }` parameter. When supplied, the live entity's `Entity.version` (v1.8.0 supersession field) must match or `VersionConflictError` is thrown.

- **Opt-in per call** — omitting `expectedVersion` preserves legacy last-write-wins semantics (default; backwards-compat).
- **Auto-increment on success** — OCC-guarded writes bump `version` so subsequent OCC writers can detect their predecessor. Non-OCC writes leave `version` untouched (legacy behavior unchanged).
- **Composes with v1.8.0 supersession** — both increment the same `version` field; `ContradictionDetector` and OCC interleave correctly.
- **HTTP 409 mapping** — `VersionConflictError extends KnowledgeGraphError`; carries `{ entityName, expected, actual, conflictingAgentId? }`. The η.4.2 REST API plan translates it to HTTP 409 Conflict.
- **Background-scheduler caveat** — `ConsolidationScheduler` can increment `version` between caller-fetch and write, producing spurious conflicts. JSDoc warns: don't cache `expectedVersion` across scheduler cycles; fetch immediately before writing.

7 new tests in `tests/unit/core/optimistic-concurrency.test.ts`. Closes T60 sub-feature 5.5.c.

### Added (Phase η.5.5.b — Visibility Hierarchy Expansion)

`VisibilityResolver` gains two AND-combined gates beyond the five-tier visibility model:

- **Time-window gate** (evaluated FIRST, before owner/level rules):
  - `AgentEntity.visibleFrom?: string` — ISO 8601 — memory becomes visible at this instant. Absent ⇒ visible since creation.
  - `AgentEntity.visibleUntil?: string` — memory stops being visible at this instant. Absent ⇒ visible indefinitely. Useful for shared drafts that should expire on a known handoff date — the entity is still stored, just hidden after.
  - **Denies even the owner** when current time is outside the window. (Rationale: a "draft until 2026-12-31" should not be readable by anyone after that date, including its author. This is the unusual-but-correct behavior; documented in JSDoc.)

- **Role predicate** (evaluated AFTER level check, AND-combined):
  - `AgentEntity.allowedRoles?: string[]` — when set, the requesting agent's `AgentMetadata.role` (new field) must appear in the list. Tightens, never widens.
  - **Owner exempt** — an agent never locks itself out of its own data, even if its role isn't in the list.
  - Empty array ⇒ no gate (matches absent field).
  - Free-form role strings; aligns with built-in `RoleProfiles` but accepts any caller value.

- New `AgentMetadata.role?: string` — distinct from `roleProfile` (which tunes salience weights); a single agent can have `roleProfile: 'researcher'` while bearing `role: 'admin'` for visibility.

- `canAccess()` accepts an optional `now?: string` parameter for evaluating access at a hypothetical time (mainly for tests).

14 new tests in `tests/unit/agent/VisibilityResolver.test.ts` (46 total).

Closes T60 sub-feature 5.5.b. Plan: [`2026-04-25-eta-collaboration.md`](docs/superpowers/plans/2026-04-25-eta-collaboration.md). Sub-features 5.5.a/c/d remain (no-deps); 5.5.e (CRDT) gated.

### Added (Phase η.4.4 — Temporal Versioning expansion)

Lifts the v1.9.0 `RelationManager` temporal surface (`invalidateRelation` / `queryAsOf` / `timeline`) to entities and observations. Orthogonal to v1.8.0 supersession (which answers "which version is current?"); temporal validity answers "was this true at time T?".

- **Entity fields** (opt-in, all optional, backwards-compat):
  - `Entity.validFrom?: string` — ISO 8601 — entity is valid from this instant. Absent ⇒ always-valid since creation.
  - `Entity.validUntil?: string` — ISO 8601 — entity is valid until this instant. Absent ⇒ still valid.
  - `Entity.observationMeta?: Array<{ content, validFrom?, validUntil?, recordedAt? }>` — per-observation temporal metadata, indexed parallel to `observations[]` by content match. Absent or partial ⇒ those observations are unbounded.

- **`EntityManager` methods**:
  - `invalidateEntity(name, ended?)` — sets `validUntil`. Idempotent. Throws `EntityNotFoundError` on missing entity.
  - `entityAsOf(name, asOf)` — returns the entity at a point in time, or `null` if invalid then. Validates `asOf` is an ISO 8601 string.
  - `entityTimeline(name)` — returns the v1.8.0 supersession chain (or just the named entity) sorted by `validFrom` ascending, with unbounded entities last.

- **`ObservationManager` methods**:
  - `invalidateObservation(entity, content, ended?)` — creates or updates the parallel `observationMeta[]` entry for the named observation. Throws `ValidationError` if observation not on entity.
  - `observationsAsOf(entity, asOf)` — filters observations by `validFrom`/`validUntil` window. Observations with no meta entry treated as unbounded (preserves backwards-compat).

- Persisted in JSONL (`OPTIONAL_PERSISTED_ENTITY_FIELDS` extended) and SQLite (added to `EXTENSION_FIELDS` JSON blob — no schema migration needed).
- `UpdateEntitySchema` Zod schema gains the three new optional fields plus previously-undeclared `rootEntityName`/`parentEntityName`/`version` (these were already settable via direct field assignment but blocked by `.strict()` on `updateEntity`).

22 tests in `tests/unit/core/temporal-versioning.test.ts`. Closes T53 (η.4.4 entity + observation expansion). Plan: [`2026-04-25-eta-temporal-versioning.md`](docs/superpowers/plans/2026-04-25-eta-temporal-versioning.md).

### Added (Phase η plan drafts)

Eight plans now drafted, covering remaining no-code Phase η work:

- **`docs/superpowers/plans/2026-04-25-eta-database-adapters.md`** — η.4.1. PostgreSQL/MongoDB/MySQL/Redis adapters, each gated on its peer dep. T0 (interface hardening) is unblocked and ships without deps.
- **`docs/superpowers/plans/2026-04-25-eta-temporal-versioning.md`** — η.4.4 (now SHIPPED above).
- **`docs/superpowers/plans/2026-04-25-eta-collaboration.md`** — η.5.5. Visibility expansion, OCC, attribution enforcement, conflict-view synthesis (no-deps subset). CRDT (Yjs) gated.
- **`docs/superpowers/plans/2026-04-25-eta-enterprise.md`** — η.6.1–6.5. RBAC + Distributed + Security + Cloud-native + GPU. Five separate decision gates.
- **`docs/superpowers/plans/2026-04-25-3b-memory-theory.md`** — 3B.4–3B.7. Procedural Memory + Active Retrieval + Causal Reasoning + World Model. All no-deps.

Runbook (`2026-04-24-task-dispatch-runbook.md`) updated with cross-links.

### Added (Phase η.5.4 — Standards Compliance, sub-features 1+2)

- **RDF/Turtle export** (`IOManager.exportGraph(graph, 'turtle')`) — emits W3C RDF 1.1 Turtle. Maps `entity → urn:memoryjs:entity:<name>` IRI, `entityType → rdf:type` (custom class IRI under `urn:memoryjs:type:`), `observations[] → rdfs:comment`, `tags[] → dcterms:subject`, `createdAt → dcterms:created`. Relations emit as direct triples (`<from> <urn:memoryjs:rel:<type>> <to>`).
- **RDF/XML export** (`IOManager.exportGraph(graph, 'rdf-xml')`) — XML serialization of the same triples. Relations use **`rdf:Statement` reification** so arbitrary predicate IRIs (free-form relation types like `"works at"` or `"causes-then"`) serialize correctly without forcing the relation type into a valid XML local name.
- **JSON-LD export** (`IOManager.exportGraph(graph, 'json-ld')`) — JSON-LD 1.1 with `@context` mapping memoryjs schema to RDFS + DCTerms. `observations` declared as `@list` (preserves order), `tags` as `@set` (unordered). Compatible with any JSON-LD parser.
- All three formats percent-encode reserved characters in IRIs (`AT&T` → `urn:memoryjs:entity:AT%26T`, spaces → `%20`).
- 23 unit tests in `tests/unit/features/IOManager.rdf-export.test.ts`.

Closes T59 sub-features 1+2 (η.5.4 plan, [`2026-04-25-eta-standards-compliance.md`](docs/superpowers/plans/2026-04-25-eta-standards-compliance.md)). Sub-feature 3 (SPARQL SELECT translation) deferred — requires `sparqljs` runtime dep, gated on user approval.

## [1.14.0] - 2026-04-25

### Fixed (Phase δ code-reviewer findings)

- **Critical: T31 hook no longer silently disables v1.8.0 supersede branch.** Reviewer caught that filtering `semantic-contradiction` flagged observations at the validator hook would drop them before the existing supersede branch (which creates a proper version chain). Contract tightened: only `duplicate-observation` is now blocking at the validator layer; `semantic-contradiction` is advisory and falls through to the v1.8.0 supersede pipeline. Documented as the canonical contract in both `setMemoryValidator` JSDoc and the hook body. New test in `observation-validate-hook.test.ts` enforces the contract: a stub validator that flags every observation as a contradiction must still allow the observation through (where supersede / append handles it downstream).
- **Lazy-provider wiring for `setMemoryValidator`.** Was eager (constructed validator at `ManagerContext` construction time, which broke the lazy-getter contract). Now accepts either an instance or a thunk; `ManagerContext` wires `() => this.memoryValidator` so the validator is built only on the first observation that exercises the hook. Side effect: runtime toggling of `MEMORY_VALIDATE_ON_STORE` now works in BOTH directions (was previously OFF-only at runtime).
- **`mergeRedundant` `keep-newest` epoch fallback.** `Date.parse('0')` is timezone-dependent (V8 parses it as a local-time year-2000 date); replaced with a pinned `1970-01-01T00:00:00Z` fallback that matches `ConflictResolver.resolveMostRecent`'s convention. Also adds `createdAt` as a secondary fallback before the epoch.
- **Type-collision aliases dropped.** `MemoryValidationResult` / `MemoryValidationIssue` / `TrajectoryMergeStrategy` are now the source-of-truth names exported directly from their modules (was previously aliased in the barrel — created a "two ways to import" pitfall). Old un-aliased names removed; barrel re-exports the canonical names.
- **`repairWithResolver` parameterized.** `detectionMethod` (defaults `'similarity'`), `strategy` (overrides the 24h-delta heuristic), and `agents` (defaults empty Map) are now caller-controllable via an options object. Backwards compat: the previous positional-args call signature was reshaped, but the only call site in tests was updated in this commit.
- **JSDoc caveats added.** `findRedundancies` and `clusterTrajectories` both document the greedy-single-link order-dependence — results depend on input order when an item could qualify for multiple seeds. Cohesion field surfaces the issue for downstream filtering.

### Added (Phase δ — closing T31, T32, T35)

- **Pre-storage validation hook in `ObservationManager`** (T31, Phase δ.1) — opt-in via `MEMORY_VALIDATE_ON_STORE=true` env var. When enabled AND a `MemoryValidator` is wired through `setMemoryValidator(...)`, `addObservations` runs `validateConsistency` on each new observation against its target entity before persisting. Blocking issues (`semantic-contradiction` or `duplicate-observation`) cause the observation to be skipped with a `console.warn` listing the validator's suggestions. Default off — preserves backwards-compat. `ManagerContext` auto-wires when the env var was truthy at construction time. 3 unit tests in `tests/unit/core/observation-validate-hook.test.ts`.
- **`MemoryValidator.repairWithResolver(entity, competing, resolver, contradiction?, agents?)`** (T32, Phase δ.1) — closes the `ConflictResolver` integration loop spec'd in ROADMAP §3B.1. Constructs the minimal `ConflictInfo` from a `Contradiction` finding and delegates to `ConflictResolver.resolveConflict`. Picks the strategy heuristically (`most_recent` when timestamps are >24h apart, else `highest_confidence`). Caller can override by setting up a default on the resolver. 2 new tests in `tests/unit/agent/MemoryValidator.test.ts`. 16/16 validator tests green.
- **T35 closed-as-shipped** — re-read of ROADMAP §3B.2 confirmed the four "compression strategies" (`semantic_clustering` / `temporal_windowing` / `importance_filtering` / `hierarchical`) are descriptive guidance for `distill` behavior, not separate methods on the public interface. The shipped `distill` uses token-overlap (semantic-clustering shape); `mergeRedundant` exposes the explicit choice points. No additional surface required.

### Added (Phase η — dated plans drafted)

- **`docs/superpowers/plans/2026-04-25-eta-rest-api.md`** — η.4.2 REST API Generation plan. Fastify-based wrapper over `ManagerContext`; covers entities/relations/search/memory routes. Decision gate: Fastify peer dep. Effort estimate ~1 week.
- **`docs/superpowers/plans/2026-04-25-eta-graph-visualization.md`** — η.4.6 Graph Visualization expansion plan. Builds on the v1.9.1 `IOManager.visualizeGraph`; adds 4 layouts (force / hierarchical / circular / timeline), interactive filtering, search-as-you-type, PNG export. Effort ~1 week.
- **`docs/superpowers/plans/2026-04-25-eta-ml-features.md`** — η.5.3 ML-Powered Features plan. Four sub-features (auto-tagging, relation anomaly detection, entity clustering, missing-relation prediction), all opt-in behind a feature flag. No required runtime deps. Effort ~3 weeks total.
- **`docs/superpowers/plans/2026-04-25-eta-standards-compliance.md`** — η.5.4 Standards Compliance plan. Three sub-features: RDF/Turtle export, JSON-LD context, SPARQL SELECT translation. First two need no new deps; SPARQL needs `sparqljs`. Effort ~2 weeks.
- Runbook (`2026-04-24-task-dispatch-runbook.md`) updated to link each Phase η item with a plan-drafted to its dated plan file.

## [1.13.0] - 2026-04-25

### Added (Phase δ — Memory Intelligence Services)

- **`docs/development/ARCHITECTURE_DECISIONS.md` ADR-011** — "Phase δ Memory Intelligence service shape (wrap-and-extend)". Decides each new service wraps the matching existing primitive (`ContradictionDetector` / `compressForContext` / `PatternDetector`) rather than renaming or reimplementing. Closes T28 (Phase δ.0).
- **`src/agent/MemoryValidator.ts`** (Phase δ.1) — `validateConsistency` (composite duplicate/semantic/low-confidence check), `detectContradictions` (delegates to `ContradictionDetector` with symmetric-pair dedup + severity bucketing), `repairMemory` (appends `[repair]`-prefixed observation), `validateTemporalOrder` (synchronous `[T=ISO]` ordering check), `calculateReliability` (composite of confidence + confirmation count + age penalty, clamped to `[0, 1]`). 14 unit tests. Closes T29 + T30.
- **`src/agent/TrajectoryCompressor.ts`** (Phase δ.2) — `distill` (token-overlap-based summarization with `maxLength` truncation), `abstractAtLevel` (`fine` / `medium` / `coarse` granularity), `foldContext` (delegates to `ContextWindowManager.compressForContext` with adaptive level), `findRedundancies` (Jaccard-clustered groups), `mergeRedundant` (3 strategies: `keep-newest` / `keep-most-confident` / `union-observations`). 12 unit tests. Closes T33 + T34 + T36.
- **`src/agent/ExperienceExtractor.ts`** (Phase δ.3) — `extractFromContrastivePairs` (token-frequency-bias rules with confidence + support/contra counts), `abstractPattern` (delegates to `PatternDetector` with trajectory provenance), `learnDecisionBoundary` (positive/negative token separation), `clusterTrajectories` (`semantic` / `structural` / `outcome` methods with greedy single-link Jaccard), `synthesizeExperience` (procedure-vs-heuristic typing based on action density). 11 unit tests. Closes T37 + T38 + T39 + T40.
- **`ctx.memoryValidator` / `ctx.trajectoryCompressor` / `ctx.experienceExtractor` / `ctx.patternDetector`** — four new lazy accessors on `ManagerContext` wiring the δ services. `MemoryValidator` builds a no-op `ContradictionDetector` when no semantic-search backend is configured, so its other methods (reliability, temporal-order) work without a provider. 5 wiring tests. Closes T36 wiring portion + barrel exports under `src/agent/index.ts` (with disambiguating re-exports for `ValidationResult`, `ValidationIssue`, and `MergeStrategy` to avoid collisions with existing `features/` and `utils/` exports).

### Deferred (Phase δ — out-of-scope for this commit)

- **T31** — pre-storage validation hook in `ObservationManager`. The validator is exposed via `ctx.memoryValidator` for opt-in by orchestrators; no automatic hook to keep behavior backwards-compatible.
- **T32** — full `ConflictResolver` integration in `repairMemory`. `ConflictResolver.resolveConflict` requires upstream `ConflictInfo` construction (primary memory + competing memories + agent metadata) which is the orchestrator's job, not the validator's. `MemoryValidator.repairMemory` currently appends a `[repair]`-prefixed observation; orchestrator can call `ConflictResolver.resolveConflict` separately and feed the result back as `feedback`.
- **T35** — compression-clustering strategies (`semantic_clustering` / `temporal_windowing` / `importance_filtering` / `hierarchical`) per ROADMAP §3B.2 prose. Re-read the spec: these are *descriptive* — they describe how `distill` should behave under different conditions, not separate methods on the public interface. The shipped `distill` uses token-overlap (semantic-clustering-like behavior). The 3 `mergeRedundant` strategies are the explicit per-spec choice points.

## [1.12.0] - 2026-04-25

### Added (Phase ζ.3 — audit:plans commit hook)

- **`.claude/settings.local.json` PostToolUse hook** — second hook in the `Edit|Write` matcher chain runs `npm run audit:plans` whenever `CLAUDE_FILE_PATH` matches a plan-doc or src path (`docs/superpowers/plans/**`, `docs/roadmap/**`, or `src/**`, `.md`/`.ts` files). Hook runs in <30s timeout; non-blocking. Logs flip-eligible items so plan-doc rot is caught the same edit it appears, not weeks later. Closes T48 (Phase ζ.3).

### Added (Phase ε.3 — perf baselines)

- **`tests/performance/baselines.json`** — Per-platform performance baseline file keyed by `${process.platform}-${cpuModelSlug}`. Schema documented in `_meta`. Currently empty — first run on each host populates rows manually. Closes T43 (Phase ε.3).
- **`tests/performance/baselineHelper.ts`** — `platformKey()` builds the deterministic host key (slug from first CPU model, lowercased + dashed); `getBaseline(testName)` returns the row or `null` (absent baselines = log-only mode); `assertOrLogP95(testName, p95)` is the call-site helper that asserts within `noise_floor_pct` tolerance when a baseline exists, or logs the captured P95 for manual seeding when not. 3 unit tests in `tests/unit/performance/baselineHelper.test.ts` cover key stability + null-baseline default.

### Added (Phase β.3 + β.4 + β.7 — SQLiteBackend, wiring, review pass)

- **`src/agent/SQLiteBackend.ts`** — Durable `IMemoryBackend` adapter wrapping `MemoryEngine` + `DecayEngine`. `add()` delegates to the four-tier dedup chain; `get_weighted` reuses `getSessionTurns` then re-scores via `DecayEngine.calculatePrdEffectiveImportance`. Options: `dedupOnAdd` (default `true`; `false` throws — bypass path is future work) and `preserveCallerIds` (default `false`; `true` throws — needs a `storage.renameEntity` primitive). Closes T13 (Phase β.3).
- **`tests/unit/agent/SQLiteBackend.test.ts`** — 19 tests: contract suite + 4 backend-specific (role round-trip, exact-tier dedup, both option-throw paths, real-SQLite path test gated on `better-sqlite3` ABI compat).
- **`ctx.memoryBackend` lazy getter on `ManagerContext`** — selects `SQLiteBackend` (default) or `InMemoryBackend` via `MEMORY_BACKEND` env var. Wraps `ctx.memoryEngine` + `ctx.decayEngine` so backend selection is transparent. `agentMemory(config)` re-instantiation now also invalidates `_memoryBackend`, `_consolidationScheduler`, and `_dreamEngine` (the previous diff's invalidation block was incomplete — closed under T17 review). Closes T14 (Phase β.4).
- **`tests/unit/agent/memoryBackend-wiring.test.ts`** — 6 tests covering default selection, env-var aliases (`memory`/`inmemory`/`in-memory`), lazy caching, end-to-end round-trip, and the `agentMemory(config)` invalidation hook.
- **`MEMORY_BACKEND` env var** documented in CLAUDE.md (Phase β.4 selector). The PRD-decay docs now also explicitly cross-link `MEMORY_DECAY_HALF_LIFE_HOURS` as feeding `MEMORY_PRD_DECAY_RATE` when the latter is unset.

### Changed (Phase β.7 — review-pass fixes)

- **`InMemoryBackend.add()` now dedups by `(sessionId, content)`** — match `SQLiteBackend`'s four-tier-exact behavior so the contract suite enforces uniform semantics. Without this, two backends could pass the same contract while behaving oppositely on duplicate adds. Reviewer Finding #1.
- **`IMemoryBackend` contract suite gained 2 tests** — explicit dedup assertion and a full lifecycle sequence (`add → get → delete → add → get`) to catch stale-index bleed-through after delete. Reviewer Finding #5.
- **`MemoryTurn` field docs tightened** — `id`, `createdAt`, and `metadata` are now explicit about per-backend honoring vs. silent override (`SQLiteBackend` overrides `id`/`createdAt` and drops `metadata`; `InMemoryBackend` honors all). Reviewer Finding #3 — closing the gap between documented and actual behavior.
- **`agentMemory(config)` invalidation extended** to also reset `_consolidationScheduler` and `_dreamEngine`, both of which capture references through `agentMemory().consolidationPipeline` at construction time. Reviewer Finding #4 — pre-existing partial-invalidation bug fixed opportunistically.

### Added (Phase β.2 — InMemoryBackend adapter)

- **`src/agent/InMemoryBackend.ts`** — Ephemeral, process-lifetime `IMemoryBackend` adapter. Stores turns in an in-process `Map<sessionId, MemoryTurn[]>`; no persistence. Scoring delegates to `DecayEngine.calculatePrdEffectiveImportance` so `get_weighted` returns the same PRD-formula scores any future backend produces. Inverse-translates `MemoryTurn.importance` (PRD scale `[1.0, 3.0]`) back to memoryjs scale `[0, 10]` before passing to the decay engine, which then internally re-translates — net round-trip is identity. `get_weighted` applies the threshold filter (defaulting to `decayEngine.prdMinImportanceThreshold = 0.1`) before sort-by-score-descending and limit. Closes T12 (Phase β.2).
- **`tests/unit/agent/InMemoryBackend.test.ts`** — Wires `runMemoryBackendContract` from T11's parameterized suite (9 contract tests) plus 4 backend-specific tests (cross-session isolation, list_sessions add+delete, score-tie ordering, metadata round-trip).

### Added (Phase β.5/β.6 — PRD decay extensions)

- **`DecayEngine.calculatePrdEffectiveImportance(entity, queryContext?, now?)`** — Parallel scoring method using the Context Engine PRD formula (`importance × recency × freshness + relevance_boost`) per `docs/superpowers/specs/2026-04-16-memory-engine-decay-extensions-design.md`. Auto-scales memoryjs's `[0, 10]` importance to PRD's `[1.0, 3.0]`. The legacy `calculateEffectiveImportance` method is unchanged so existing callers (`DecayScheduler`, `SearchManager`, `SemanticForget`) preserve their semantics; this is a strictly additive parallel method. Closes T15 (Phase β.5). 8 new unit tests in `tests/unit/agent/DecayEngine.test.ts`.
- **`DecayEngineConfig` extension** — Four new optional fields (`decayRate`, `freshnessCoefficient`, `relevanceWeight`, `minImportanceThreshold`) per PRD MEM-01. `decayRate` is auto-derived from `halfLifeHours` (`ln(2) / (halfLifeHours × 3600)`) when not given. Closes T16 (Phase β.6).
- **Four new env vars** wired through `ctx.decayEngine`: `MEMORY_PRD_DECAY_RATE` (auto-derived), `MEMORY_PRD_FRESHNESS_COEFFICIENT` (default `0.01`), `MEMORY_PRD_RELEVANCE_WEIGHT` (default `0.35`), `MEMORY_PRD_MIN_IMPORTANCE_THRESHOLD` (default `0.1`). Distinct from the legacy `MEMORY_DECAY_*` set — see CLAUDE.md § Environment Variables for the side-by-side. New `envNumberOrUndefined` helper added to `ManagerContext` so the `decayRate` auto-derive isn't masked when the env var is unset.
- **`DecayEngine.prdMinImportanceThreshold`** read-only accessor — exposes the configured PRD threshold for downstream filters (e.g., `IMemoryBackend.get_weighted` in T14+).

### Added (Phase β.1 — IMemoryBackend interface)

- **`src/agent/MemoryBackend.ts`** — Defines `IMemoryBackend` interface plus `MemoryTurn`, `WeightedTurn`, and `GetWeightedOptions` types per `docs/superpowers/specs/2026-04-16-memory-engine-decay-extensions-design.md` (PRD MEM-04). Naming preserves the PRD's snake_case (`get_weighted`, `delete_session`, `list_sessions`) — the only place in the codebase that does so. Distinct from `IGraphStorage`: `IGraphStorage` is the durable graph-store contract (entities + relations + indexes + transactions); `IMemoryBackend` is the agent-memory-flavored contract (turn-level ingest, weighted retrieval, session lifecycle). Both coexist; this is purely additive. No backend implementations yet — `InMemoryBackend` lands in T12, `SQLiteBackend` in T13.
- **`tests/unit/agent/IMemoryBackend.contract.test.ts`** — Parameterized contract test suite. Exports `runMemoryBackendContract(name, factory)` so T12/T13 backends can call `runMemoryBackendContract('InMemoryBackend', () => new InMemoryBackend(...))` and inherit a 9-test conformance suite covering `add`/`get_weighted`/`delete_session`/`list_sessions` semantics, sessionId scoping, limit/threshold options, and metadata round-trip. Plus 4 type-shape tests verifying the public TS surface compiles. Closes T11 (Phase β.1).

### Added (Phase ε — performance benchmarks unskip)

- **`tests/performance/embedding-benchmarks.test.ts` + `tests/performance/foundation-benchmarks.test.ts`** — All 10 `it.skip` blocks un-skipped. The blocking event ("codebase split") happened (memoryjs is the post-split repo); every named subject under test (`EmbeddingCache`, `MockEmbeddingService`, `IncrementalIndexer`, `EntityManager.deleteEntities`, `RelationManager.removeRelations`, `CompressionManager.findDuplicates` / `compress`, `TagManager.*` per-entity + bulk paths, complex-workflow e2e) is shipped in `src/`. Verified pass: 48/48 perf tests green. Closes T41 + T42 + T45 of `docs/superpowers/plans/2026-04-24-task-dispatch-runbook.md` (Phase ε.1, ε.2, ε.5).
- **`docs/superpowers/specs/2026-04-24-skip-inventory.md`** — Per-test catalog of the 10 unskipped benchmarks with SKIPPED reason, SUT location in `src/`, and recommended action. Used as input for T42; retained as historical record.
- **`npm run bench`** script — wraps `vitest run tests/performance`. Closes T44 (Phase ε.4).
- **CLAUDE.md** — Performance-benchmark-flakiness gotcha entry expanded to cover the unskipped benchmarks and document the `SKIP_BENCHMARKS=true` gate. Closes T45 (Phase ε.5).

### Added (Phase ζ — plan-doc rot prevention)

- **`tools/plan-doc-audit/`** — Static-analysis tool that walks every `docs/superpowers/plans/**/*.md` and `docs/roadmap/**/*.md`, extracts code symbols from `- [ ]` task lines (backtick-quoted code spans only — PascalCase in prose intentionally ignored to suppress noise), runs `git grep` against `src/`, and reads function bodies to filter stubs. The load-bearing lesson from the 2026-04-24 reconciliation is baked into the design: a stub that throws `"Not implemented"` must NOT count as shipped, even though `git grep` finds the symbol. Window for stub detection is intentionally tight (matched line + 2 lines after) so multi-class files don't false-positive on adjacent class declarations. Future-work-verb filter (Implement / Wire / Add / Create / Build / etc.) leaves tasks unchecked even when their named symbols are shipped, because such tasks usually reference the symbols as the *target* of new work, not as evidence the task is complete. Modes: `--dry-run` (default — report only, exit 1 if flips eligible) and `--apply` (rewrite plan files). Programmatic API: `runAudit({ planRoots, srcRoot, apply, cwd })` for tests/CI integration. 20 unit tests with synthetic git fixtures cover symbol extraction, stub detection, file auditing, flip application, future-work-verb gating, file-path filtering, and the prose-stop-word list. Closes T46, T47, T49 of `docs/superpowers/plans/2026-04-24-task-dispatch-runbook.md` (Phase ζ.1, ζ.2, ζ.4).
- **`npm run audit:plans`** script — wraps `tsx tools/plan-doc-audit/audit.ts`.
- **`tools/plan-doc-audit/README.md`** — design notes + usage.

### Added (Phase β.0 prep — read-only investigation)

- **`docs/superpowers/specs/2026-04-24-storage-wireup-trace.md`** — Maps all 232 wire-up points across 56 source files where the storage layer types (`GraphStorage`, `SQLiteStorage`, `IGraphStorage`, `StorageFactory`, `WorkingMemoryManager`, `EpisodicMemoryManager`) are imported or referenced. Categorized by role (storage layer, manager/coordinator, type-only-import, concrete-class direct reference) and analyzed for `IMemoryBackend` impact. Closes T10 of `docs/superpowers/plans/2026-04-24-task-dispatch-runbook.md` (Phase β.0). Direct conclusion: only 3 files (`ManagerContext`, `AgentMemoryManager`, `MemoryEngine`) need wiring changes for `IMemoryBackend`; the other 53 type-import sites stay unchanged.

### Removed

- **`src/agent/ContextWindowManager.ts.tmp.44728.1775826871762`** — stale 35KB editor cruft from 2026-04-10. Was tracked in git but fully superseded by the real `ContextWindowManager.ts`. Drive-by cleanup spotted during T10.

### Specs added (no code changes — design docs only)

- **`docs/superpowers/specs/2026-04-16-memory-engine-decay-extensions-design.md`** — Context Engine sub-feature #3b. Covers PRD §3 `GOAL-03`, §8 `MEM-01` (configurable decay parameters: `decay_rate`, `freshness_coefficient`, `relevance_weight`, `min_importance_threshold`), §8 `MEM-04` (`IMemoryBackend` with `InMemoryBackend` + `SQLiteBackend` adapters), and the deferred PRD importance-range `[1.0, 3.0]` mapping. Adds a new parallel `DecayEngine.calculatePrdEffectiveImportance` method; legacy `calculateEffectiveImportance` semantics preserved for `DecayScheduler` / `SearchManager` / `SemanticForget`. Target release: **v1.12.0** (after Core).
- **`docs/superpowers/specs/_archived-2026-04-16-context-engine-memory-engine-design.md`** — previous single-spec version of the v1.11.0 + v1.12.0 split, kept with SUPERSEDED banner describing the split rationale and all 11 design changes driven by the review.

## [1.11.0] - 2026-04-24

### Added

- **`MemoryEngine.addTurn` happy path with events** — Implements turn-aware conversation memory ingestion (`src/agent/MemoryEngine.ts`). On each turn: runs the four-tier dedup chain (`checkTierExact` / `checkTierPrefix` / `checkTierJaccard` / optional `checkTierSemantic`); on duplicate, emits `memoryEngine:duplicateDetected` with the existing entity + matched tier and returns it without creating a new record. On non-duplicate: scores importance via `ImportanceScorer` (with optional `queryContext` + `recentTurns` for overlap signal — recent turns auto-loaded from session window if not provided), calls `EpisodicMemoryManager.createEpisode` with role-prefixed observation `[role=...] content`, populates `Entity.contentHash` via `storage.updateEntity`, opportunistically stores the embedding via duck-typed `storeEmbedding` when both an `EmbeddingService` and a SQLite-backed storage are wired, and emits `memoryEngine:turnAdded`. Closes Task 9 of `docs/superpowers/plans/2026-04-16-memory-engine-core-plan.md` and unblocks the v1.11.0 release chain (Tasks 10–15). 5 new unit tests under `describe('MemoryEngine — addTurn')`.

- **`MemoryEngine.getSessionTurns` / `deleteSession` / `listSessions`** — Session lifecycle operations on the engine (`src/agent/MemoryEngine.ts`). `getSessionTurns(sessionId, { role?, limit? })` returns turns in chronological order (oldest first) with optional role filter (`user` / `assistant` / `system`) and optional row limit applied after role filtering. `deleteSession(sessionId)` batch-deletes via `entityManager.deleteEntities`, returns `{ deleted: count }`, and emits `memoryEngine:sessionDeleted` with payload `{ sessionId, deletedCount }`; on unknown session returns `{ deleted: 0 }` without firing the event. `listSessions()` enumerates distinct session IDs across the graph. Closes Task 10 of `docs/superpowers/plans/2026-04-16-memory-engine-core-plan.md`. 6 new unit tests under `describe('MemoryEngine — session operations')` covering all three methods plus event-payload shape assertion.

- **`CLAUDE.md` refreshed for v1.11.0** (closes Task 14 / T08). New `MemoryEngine` architecture block enumerates the public API, four-tier dedup chain, event names, and the `ImportanceScorer` companion. New `Memory Engine (v1.11.0)` env-var subsection lists all ten `MEMORY_ENGINE_*` knobs with defaults. `Entity.contentHash` field added under Data Model. The `agent/` module-line in Module Organization mentions `MemoryEngine + ImportanceScorer`. Gotchas section gained a `npm rebuild better-sqlite3` note for the Node-version ABI-mismatch failure mode that bit the v1.11.0 integration test run.

- **`MemoryEngine` performance smoke tests** — New `tests/performance/memory-engine-perf.test.ts` (closes Task 13 / T07). Three tests gated by `SKIP_BENCHMARKS=true`: P95 latency on `addTurn` over 100 turns (Windows-adjusted threshold of 100ms; spec target was 50ms but Dropbox/antivirus jitter on this dev box requires headroom), P95 latency on `checkDuplicate` Tier-1 over 100 calls (<30ms), and a 1000-call smoke test exercising all four dedup tiers (exact / prefix / Jaccard / no-match) without latency assertions.

- **`MemoryEngine` SQLite round-trip + path-validation widening + stale-test refresh** — Closes T06b follow-on. SQLite side now fully round-trips `MemoryEngine` data:
  - **`agentMetadata` JSON-blob column on `entities`** with idempotent ALTER-TABLE migration. Subsumes every `AgentEntity` / `SessionEntity` / `ArtifactEntity` extension field that doesn't have a native column (memoryType, sessionId, agentId, accessCount, confidence, confirmationCount, visibility, etc., plus SessionEntity timeline fields, plus ArtifactEntity tool fields). Future schema additions extend the `EXTENSION_FIELDS` list — no further migrations needed.
  - **`contentHash` column wiring** — the column existed since the v1.11.0 migration but was missing from `appendEntity` / `saveGraph` / `updateEntity` SQL statements; INSERT/UPDATE now persist it consistently.
  - **`rowToEntity` reads both** — the new column and the JSON blob — and merges parsed extension fields into the returned `Entity`. Tolerant `parseExtensionFields(null|"")` returns `{}`; rejects arrays/primitives masquerading as objects.
  - **3 `it.skip` SQLite tests un-skipped + a 4th added**: contentHash round-trips through SQLite close/reopen, exact-tier dedup hits across reopen, migration is idempotent across multiple opens, and AgentEntity-extension fields survive close/reopen via the blob.
- **Path-validation regression continues to be widened** (started in T03's surgical `ManagerContext`/`GraphStorage`/`SQLiteStorage` fix). Three additional internal call sites identified by code review now pass `confineToBase: false` with rationale comments: `ensureMemoryFilePath` (the `MEMORY_FILE_PATH` env var is explicit user configuration), `StreamingExporter` constructor (export targets are user-supplied), `IOManager.streamExport` (same), and the two CLI export/import sites in `src/cli/commands/io.ts` (CLI-supplied paths are user-explicit). The `..` defense-in-depth check at the top of `validateFilePath` continues to run unconditionally on every site.
- **`tests/unit/utils/entityUtils.test.ts` — 5 stale tests refreshed for the post-`d005821` contract**. The original tests asserted pre-security-fix behavior (default `confineToBase: false`, `..` segments normalized); they were silently failing since the security fix landed. Rewritten to lock in the new contract: default confines to `baseDir`, eager `..` rejection, and an explicit `confineToBase: false` test asserts the escape hatch.

- **`MemoryEngine` integration tests + JSONL field-drift fix** — New `tests/integration/MemoryEngineStorage.test.ts` covers `MemoryEngine` round-trips across `ManagerContext` close/reopen against the JSONL backend: `contentHash` persists, exact-tier dedup hits across reopen, and AgentEntity-extension fields (`sessionId`, `agentId`, `memoryType`, `visibility`, `accessCount`, `confidence`, `confirmationCount`, `contentHash`) all survive serialization. The integration tests surfaced a real persistence bug — `GraphStorage`'s three serialization sites (`appendEntity`, `saveGraphInternal`, `updateEntity`) each enumerated a hardcoded subset of optional fields that had drifted out of date with the type system, silently dropping `contentHash`, `ttl`, `confidence`, and every `AgentEntity` / `SessionEntity` / `ArtifactEntity` extension field on disk write. Centralized into a single `OPTIONAL_PERSISTED_ENTITY_FIELDS` module-level constant + `copyOptionalPersistedFields(src, dst)` helper that all three sites now share, so future schema additions only need to update one list. SQLite-side tests for the same round-trip are gated with `it.skip` and a detailed inline rationale: `SQLiteStorage`'s `rowToEntity` mapper and schema both lack the AgentEntity-extension columns, which needs a parallel SQLite migration + mapper update before the SQLite half can pass. Closes Task 12 of `docs/superpowers/plans/2026-04-16-memory-engine-core-plan.md`.

- **`ctx.memoryEngine` lazy accessor on `ManagerContext`** — Wires `MemoryEngine` into the central facade as a lazy-initialized getter (`src/core/ManagerContext.ts`). Reads ten `MEMORY_ENGINE_*` env vars for dedup thresholds, scorer weights, scan window, and recent-turns budget: `MEMORY_ENGINE_JACCARD_THRESHOLD` (default `0.72`), `MEMORY_ENGINE_PREFIX_OVERLAP` (`0.5`), `MEMORY_ENGINE_DEDUP_SCAN_WINDOW` (`200`), `MEMORY_ENGINE_MAX_TURNS_PER_SESSION` (`1000`), `MEMORY_ENGINE_SEMANTIC_DEDUP` (`false`), `MEMORY_ENGINE_SEMANTIC_THRESHOLD` (`0.92`), `MEMORY_ENGINE_RECENT_TURNS` (`10`), `MEMORY_ENGINE_LENGTH_WEIGHT` / `_KEYWORD_WEIGHT` / `_OVERLAP_WEIGHT` (`0.3 / 0.4 / 0.3`). Pulls the embedding service from `semanticSearch?.getEmbeddingService()` for opportunistic semantic-tier dedup when configured. `agentMemory(config)` now invalidates `_memoryEngine` on re-instantiation so derived caches stay consistent with the underlying `episodicMemory` / `workingMemory` references. `MemoryEngine`, `ImportanceScorer`, and their public types are now exported through `src/agent/index.ts` (and therefore the library's top-level barrel). Closes Task 11 of `docs/superpowers/plans/2026-04-16-memory-engine-core-plan.md`. 3 new unit tests under `describe('MemoryEngine — ManagerContext wiring')`.

### Fixed

- **Path-validation regression breaking ~1700 unit tests** — Commit `d005821` flipped `validateFilePath`'s `confineToBase` default from `false` to `true`, causing every test that passed an `os.tmpdir()` path through `ManagerContext` / `GraphStorage` / `SQLiteStorage` to throw `FileOperationError: Path is outside the allowed directory`. Fixed surgically: the three internal-storage call sites now pass `confineToBase: false` explicitly with rationale comments — their input is application-controlled and was already validated upstream. The defense-in-depth `..`-segment check at the top of `validateFilePath` (the actual security improvement from `d005821`) is preserved unchanged. Public API of `validateFilePath` and the strict default for external callers (CLI, IOManager backup paths) are unchanged. Test suite recovery: 1716 → 87 failures (1629 tests un-broken).

### Notes

- Two design specs reviewed during this cycle by two independent subagents (Opus + Sonnet, each armed with the RLM skill) produced 39 findings. All 8 blockers were validated against the actual memoryjs codebase via the HonestClaude discipline before fixes were applied. The v1.11.0 core spec landed as the implementation in this release; the v1.12.0 decay-extensions spec remains as a design doc only and is tracked under `[Unreleased]` above.
- Test-suite recovery during this cycle: the v1.10.0 path-validation security fix had introduced a regression breaking ~1700 tests (every `os.tmpdir()`-based test). T03 + T06b widened the surgical fix across all internal storage call sites and one CLI site; the defense-in-depth `..` segment check at the top of `validateFilePath` continues to run unconditionally on every site. End state: 5551/5551 unit + integration tests passing.
- Persistence drift was discovered and fixed in BOTH backends during this cycle. JSONL: `GraphStorage`'s three serialization sites had drifted out of sync with the type system; centralized into `OPTIONAL_PERSISTED_ENTITY_FIELDS` constant. SQLite: schema lacked AgentEntity-extension columns and `rowToEntity` lacked the mapping; resolved via single `agentMetadata` JSON-blob column with idempotent migration. Affects every `AgentEntity` / `SessionEntity` / `ArtifactEntity` write — pre-v1.11 data round-trips correctly via the migration path.

## [1.10.0] - 2026-04-14

### Added

- **ObservableDataModel Adapter** (`src/features/ObservableDataModelAdapter.ts`) — bridges memoryjs into JSON-UI's `DataProvider` for the Neural Computer runtime's Path C integration (React renderer + headless renderer sharing one durable-state source).
  - **`createObservableDataModelFromGraph(storage, { projection, onError? })`** — async factory that warms the storage cache once via `loadGraph()` and returns a synchronous adapter satisfying JSON-UI's `ObservableDataModel` structural shape (`get` / `set` / `delete` / `snapshot` / `subscribe` plus an additional `dispose` method).
  - **Pluggable `GraphProjection`** — caller-provided function `(entities, relations) => Record<string, JSONValue>` that decides which entities and observations surface at which paths. memoryjs does not force a projection rule; the consumer (NC) provides one that matches its UI's needs.
  - **Read-only at the JSON-UI boundary.** `set()` and `delete()` throw `ReadOnlyMemoryGraphDataError`. Durable-state writes in the NC architecture go through `ctx.governanceManager.withTransaction` / `ctx.entityManager` / `ctx.observationManager` directly, not through `DataProvider`, so the adapter enforces that boundary at runtime with a clear error message pointing at the alternative.
  - **Synchronous subscribe notification.** The adapter subscribes to `storage.events.onAny` and fires its own subscribers synchronously with the graph mutation event — `GraphEventEmitter.emit` iterates listeners in a plain `for` loop, so the adapter's notifier chain runs before the mutating call returns. Matches JSON-UI's `useSyncExternalStore` tearing-protection contract.
  - **Identity-stable cached snapshot.** The adapter caches the projection result and invalidates it only on mutation. Two `snapshot()` calls with no intervening mutation return the same reference (`Object.is(a, b) === true`), matching the tearing-protection invariant. The cached value is top-level frozen to prevent consumer mutation from corrupting future renders.
  - **`Map<symbol, callback>` listener storage** — registering the same callback twice produces two independent subscriptions, matching JSON-UI runtime-types spec. Unsubscribing one has no effect on the other.
  - **Error isolation.** A throwing projection is logged via `onError` and falls back to an empty snapshot rather than crashing the renderer. A throwing listener is logged and skipped — other listeners continue to fire.
  - **Idempotent `dispose()`** — releases the storage subscription and makes the adapter inert. Safe to call twice. Not required for normal use (the adapter is long-lived) but useful for hot-reload and teardown paths.
  - **21 unit tests** in `tests/unit/features/ObservableDataModelAdapter.test.ts`: factory warm-up, initial-state projection, identity stability (with and without mutation), path walking (top-level, nested objects, array indices, missing keys), synchronous fire on all six graph event types, two-subscriber independence, duplicate-callback independent subscription, unsubscribe isolation, read-only enforcement, projection error fallback, listener error isolation, `dispose` idempotency, and an NC-shaped user+messages projection exercising a realistic flow.

- **`GraphStorage.cachedGraph`** — new synchronous getter returning the in-memory cached graph (or `null` if the cache is not yet warm). Added to support the `ObservableDataModelAdapter`'s synchronous `snapshot()` path — `loadGraph()` is async and cannot be awaited inside `useSyncExternalStore`'s `getSnapshot` callback. Consumers should call `loadGraph()` once to warm the cache, then use `cachedGraph` for subsequent sync reads. The returned reference is the live cache object; do not mutate it.

### Upgrading from 1.9.1

No breaking changes. Existing consumers of the features barrel do not need to do anything. The adapter is opt-in — if you do not import `createObservableDataModelFromGraph`, nothing in your existing pipeline changes.

To use the adapter with JSON-UI's `@json-ui/react` v0.1.0+:

```typescript
import { ManagerContext, createObservableDataModelFromGraph } from '@danielsimonjr/memoryjs';
import { DataProvider } from '@json-ui/react';

const ctx = new ManagerContext('./memory.jsonl');
const adapter = await createObservableDataModelFromGraph(ctx.storage, {
  projection: (entities) => ({
    userName: entities.find((e) => e.entityType === 'user')?.name ?? null,
    messageCount: entities.filter((e) => e.entityType === 'message').length,
  }),
});

// React tree:
<DataProvider store={adapter}>{children}</DataProvider>
```

## [1.9.1] - 2026-04-10

### Added
- **Context Compression**: `ContextWindowManager.compressForContext()` and `compressEntitiesForContext()` — n-gram abbreviation with §-code legend, three compression levels (light/medium/aggressive). `wakeUp()` accepts optional `compress` parameter for token-efficient context loading.
- **Smart Priority Dedup**: `CompressionManager.priorityDedup()` — priority-based deduplication (importance > recency > observation count > tags). Keeps highest-scored entity per duplicate group.
- **Interactive Graph Visualization**: `IOManager.visualizeGraph()` — generates self-contained HTML with D3.js force-directed graph. Nodes colored by type, sized by importance.
- **Mega-File Splitting**: `IOManager.splitTranscript()` — splits concatenated multi-session transcripts into per-session chunks via delimiter detection.
- **Benchmarking Suite**: `benchmarks/synthetic-bench.ts` — synthetic R@5/R@10 recall benchmark across basic, fuzzy, and boolean search modes.

### Fixed
- Resolved 30 merge conflict markers from PR #14 squash merge across 14 files
- Fixed 9 compressForContext review findings (n-gram overcounting, abbreviation code cap, wakeUp try-catch, Map size cap, Entity type cast, edge-case tests)
- Fixed 12 v1.9.0 review findings (wakeUp error logging, DreamEngine failure logging, ingest EntityManager reuse, writeDiary TOCTOU handling, topic filter precision, SHA-256 dedup keys)
- Exported WakeUp types from agent barrel
- Fixed ArtifactManager test mock (graphMutex)

## [1.9.0] - 2026-04-10

### Added — MemPalace Gap-Closing

- **Temporal KG Methods**: `RelationManager.invalidateRelation()`, `queryAsOf()`, `timeline()` — temporal validity convenience methods over existing Relation properties. Time-travel queries and chronological entity stories.
- **Memory Stack Wake-up**: `ContextWindowManager.wakeUp()` — 4-layer memory stack inspired by mempalace. L0 (~100 tokens) loads profile identity, L1 (~500 tokens) loads top entities by importance. Total wake-up cost ~600 tokens.
- **Conversation Ingestion**: `IOManager.ingest()` — format-agnostic pipeline accepting pre-normalized messages. Exchange-pair chunking, dedup, dryRun support. Creates entities with verbatim observations.
- **Agent Diary**: `AgentMemoryManager.writeDiary()` / `readDiary()` — per-agent persistent journal with timestamped, topic-tagged entries. `diary-*` namespace reserved in EntityManager.
- **Zero-Config Semantic Search**: Default embedding provider changed from `none` to `local`. Semantic search works out of the box with bundled ONNX MiniLM model, no API keys needed.
- **Context Compression**: `ContextWindowManager.compressForContext()` and `compressEntitiesForContext()` — n-gram abbreviation with §-code legend, three compression levels (light/medium/aggressive). `wakeUp()` accepts optional `compress` parameter.
- **Auto-Save Hooks**: `hooks/memoryjs_save_hook.sh` and `hooks/memoryjs_precompact_hook.sh` for Claude Code session preservation.

### Related
- Gap analysis: `docs/roadmap/GAP_ANALYSIS_VS_MEMPALACE.md`
- Design spec: `docs/superpowers/specs/2026-04-10-mempalace-gap-closing-design.md`

## [1.8.0] - 2026-04-09

### Added — Supermemory Gap-Closing (Sprint 1)

**Feature 1: Project Scoping**
- New `projectId?: string` field on Entity enables multi-tenant/project isolation.
- `SearchFilterChain` propagates `projectId` filter to all search methods.
- `ManagerContext` accepts `defaultProjectId` option for auto-stamping new entities.
- New `EntityManager.listProjects()` method returns distinct project IDs.
- New `EntityManagerOptions` interface exported from `src/core`.

**Feature 2: Memory Versioning / Contradiction Resolution**
- New Entity fields: `version`, `parentEntityName`, `rootEntityName`, `isLatest`, `supersededBy`.
- New `ContradictionDetector` class uses semantic similarity (default threshold 0.85) to detect contradicting observations.
- On contradiction, `addObservations()` creates a new entity version (`alice-v2`, `alice-v3`, ...) via `supersede()` instead of mutating.
- New `EntityManager.getVersionChain()` and `getLatestVersion()` methods navigate version chains.
- `CompressionManager.findDuplicates` excludes superseded entities; `mergeEntities` throws on superseded entities.
- `SearchFilterChain` excludes entities with `isLatest=false` by default; use `includeSuperseded: true` to see history.
- Opt-in via `enableContradictionDetection` and `contradictionThreshold` options on `ManagerContext`.
- New `SemanticSearch.calculateSimilarity(a, b)` helper method.

**Feature 3: Semantic Forget**
- New `SemanticForget` class with `forgetByContent(content, options)` method.
- Two-tier deletion: exact match first, then semantic search fallback at configurable threshold (default 0.85).
- Supports `dryRun`, `projectId` scoping, and optional audit logging.
- Auto-deletes entities with zero remaining observations.
- New `SemanticForgetResult` and `SemanticForgetOptions` exported types.
- Exposed via `ManagerContext.semanticForget` lazy getter.

**Feature 4: User Profile (Entity-backed)**
- New `ProfileManager` class exposed via `AgentMemoryManager.profileManager`.
- Profiles stored as Entity instances with `entityType='profile'`; observations tagged `[static]` / `[dynamic]`.
- Methods: `getProfile`, `addFact`, `promoteFact`, `extractFromSession`, `getProfileEntityName`.
- Auto-extraction from session observations classified via `SalienceEngine` (static vs dynamic based on baseImportance + recencyBoost).
- Project-scoped profiles via sanitized entity names (`profile-{projectId}` or `profile-global`).
- Session:ended event hook auto-extracts profile facts when `config.profile.autoExtract !== false`.
- New `ProfileEntity` type and `isProfileEntity()` guard.
- `EntityManager.createEntities` reserves the `profile-*` namespace and throws `ValidationError` for non-profile entities using it.

### Changed
- `Entity` interface gains 6 optional fields (`projectId`, `version`, `parentEntityName`, `rootEntityName`, `isLatest`, `supersededBy`). All backwards-compatible.
- `ManagerContext` constructor now accepts either a string path (legacy) or a `ManagerContextOptions` object with `defaultProjectId`, `enableContradictionDetection`, `contradictionThreshold`.
- `SearchFilterChain` early-return optimization removed (always runs filter loop to ensure versioning filter applies).
- `CreateEntitySchema` and `UpdateEntitySchema` extended to allow new Entity fields.

### Storage
- SQLite: 6 new columns added to entities table with indexes on `projectId` and `isLatest`. Existing databases are migrated additively via `ALTER TABLE ADD COLUMN` in `migrateEntitiesTable()`.
- JSONL: New fields serialized alongside existing optional fields in all three serialization paths.

### Related
- Design spec: `docs/superpowers/specs/2026-04-09-supermemory-gap-closing-design.md`
- Gap analysis: `docs/roadmap/GAP_ANALYSIS_VS_SUPERMEMORY.md`
- Implementation plan: `docs/superpowers/plans/2026-04-09-supermemory-gap-closing.md`

## [1.7.0] - 2026-03-24

### Added

- **Role-Aware Memory Customization** (`src/agent/RoleProfiles.ts`): Five built-in role profiles (`researcher`, `planner`, `executor`, `reviewer`, `coordinator`) each with distinct salience weight configurations and token budget splits. `RoleProfileManager` selects and applies profiles to `SalienceEngine` and `ContextWindowManager` at agent instantiation.
- **Entropy-Aware Filtering** (`src/agent/EntropyFilter.ts`): Shannon entropy gate that drops low-information memories before distillation. `EntropyFilter` computes per-entity entropy scores from observation diversity and rejects entries below a configurable threshold. Integrated as an early stage in `ConsolidationPipeline`.
- **Recursive Memory Consolidation** (`src/agent/ConsolidationScheduler.ts`): Background scheduler that runs deduplication and merge passes on long-term memory at configurable intervals. `ConsolidationScheduler` invokes `ConsolidationPipeline.runAutoConsolidation()` recursively, merging near-duplicate entities until a fixed point is reached.
- **Visual Salience Budget Allocation** (`src/agent/MemoryFormatter.ts`): `formatWithSalienceBudget()` method on `MemoryFormatter` that proportionally allocates token budget across memory types (working / episodic / semantic) based on their aggregate salience scores, producing balanced prompt sections.
- **Collaborative Memory Synthesis** (`src/agent/CollaborativeSynthesis.ts`): Graph-neighbourhood synthesis that merges observations from all agents within N hops of a target entity. `CollaborativeSynthesis.synthesize()` walks the relation graph, collects agent-contributed observations, and returns a unified view with provenance metadata.
- **Failure-Driven Memory Distillation** (`src/agent/FailureDistillation.ts`): Causal chain analysis that extracts lessons from failed episodes. `FailureDistillation.distill()` reconstructs the event sequence leading to a failure entity, scores each step by causal contribution, and promotes high-scoring observations to semantic memory as reusable lessons.
- **Cognitive Load Metrics** (`src/agent/CognitiveLoadAnalyzer.ts`): Token density, redundancy ratio, and observation diversity scoring for a memory set. `CognitiveLoadAnalyzer.analyze()` returns a `CognitiveLoadReport` with per-dimension scores and an overall load index, used by `ContextWindowManager` to prune high-load sections before prompting.
- **Shared Memory Visibility Hierarchies** (`src/agent/VisibilityResolver.ts`): Five-level visibility model (`private` | `team` | `org` | `shared` | `public`) with `GroupMembership` registry. `VisibilityResolver.resolve()` filters memory sets for a requesting agent based on its group memberships and the target entity's visibility level.

## [1.6.0] - 2026-03-24

### Added

- **Stable Index Dereferencing** (`src/core/RefIndex.ts`): Named reference system for O(1) entity lookup. `RefIndex` class with JSONL sidecar persistence, `register`/`resolve`/`deregister` operations. Integrated into `EntityManager` and `ManagerContext`.
- **Artifact-Level Granularity** (`src/agent/ArtifactManager.ts`): `createArtifact()` generates stable human-readable names (`toolName-date-shortId`) and auto-registers refs. Introduces `ArtifactEntity` type and `ArtifactType` union.
- **Temporal Range Queries** (`src/search/TemporalQueryParser.ts`, `src/search/TemporalSearch.ts`): Natural language time expression parsing via `chrono-node` ("10 minutes ago", "last hour", "yesterday"). `SearchManager.searchByTime()` and `ManagerContext.temporalSearch` accessor.
- **Memory Distillation Policy** (`src/agent/DistillationPolicy.ts`, `src/agent/DistillationPipeline.ts`): Post-retrieval filter with `IDistillationPolicy` interface. Ships with `DefaultDistillationPolicy` (relevance + freshness + dedup), `CompositeDistillationPolicy`, and `NoOpDistillationPolicy`. Wired into `ContextWindowManager`.
- **Temporal Governance & Freshness** (`src/features/FreshnessManager.ts`): `Entity.ttl` and `Entity.confidence` fields. `FreshnessManager` with `calculateFreshness`, `getStaleEntities`, `getExpiredEntities`, and `generateReport`. `DecayEngine` enhanced with TTL-aware decay. `SalienceEngine` adds `freshnessWeight` scoring component.
- **N-gram Hashing** (`src/search/NGramIndex.ts`): Trigram index with Jaccard similarity for `FuzzySearch` pre-filtering. Reduces Levenshtein candidate set before worker dispatch.
- **LLM Query Planner** (`src/search/LLMQueryPlanner.ts`, `src/search/LLMSearchExecutor.ts`): Optional module that decomposes natural language queries into a `StructuredQuery`. `LLMProvider` interface, keyword fallback when no provider configured, JSON validation with recovery. `ManagerContext.queryNaturalLanguage()` entry point.
- **Dynamic Memory Governance** (`src/features/AuditLog.ts`, `src/features/GovernanceManager.ts`): `AuditLog` with JSONL persistence for immutable operation history. `GovernanceManager` with `withTransaction`/`rollback` semantics. `GovernancePolicy` interface (`canCreate`/`canUpdate`/`canDelete`).

## [Pre-1.6.0 CLI hardening — legacy unreleased section]

> Historical entry: this block was previously labeled `[Unreleased]` but the work described here landed before v1.6.0 was tagged. Retained as-is for changelog continuity. Cross-references the [1.6.0] section above for the full feature set that shipped in that release.

### Added
- **CLI: New commands**: Added hierarchy (set-parent, children, ancestors, descendants, roots), graph (shortest-path, centrality, components), maintenance (stats, archive, compress, validate), and tag management (add, remove, aliases) commands
- **CLI: New formatters**: Added `formatPath`, `formatCentrality`, `formatComponents`, `formatValidation` with json/table/csv support
- **CLI: Interactive mode commands**: Added tags, path, observe, delete, and export commands to the REPL
- **CLI: Search modes**: Added `--ranked`, `--boolean`, `--fuzzy`, `--suggest` flags to search command
- **CLI: Import/export formats**: Added gexf and dot format support to import/export commands

### Changed
- **CLI: Modular command structure**: Split monolithic `commands/index.ts` into 9 focused files (entity, relation, search, observation, tag, hierarchy, graph, io, maintenance) with shared helpers
- **CLI: Search uses autoSearch**: Default search now uses `autoSearch()` with real relevance scores instead of `searchNodes()` with fake scoring
- **Simplify ManagerContext**: Replaced 12 lazy-initialized getter properties with eagerly initialized `readonly` fields for core managers (EntityManager, RelationManager, ObservationManager, HierarchyManager, GraphTraversal, SearchManager, RankedSearch, IOManager, TagManager, AnalyticsManager, CompressionManager, ArchiveManager). Agent memory managers retain lazy initialization due to conditional creation and dependency chains. Moved env var helpers to module-level functions.
- **Inline StorageFactory in ManagerContext**: ManagerContext now creates storage directly instead of going through StorageFactory. StorageFactory remains available as a public API export for external consumers.
- **Simplify SearchManager**: Expose sub-managers as `readonly` properties for direct access, trim verbose JSDoc examples (~200 lines reduced), remove `getQueryEstimator()` method (use `queryEstimator` property directly).
- **Simplify AgentMemoryManager**: Trim verbose JSDoc comments and interface docs (~280 lines reduced). Component managers remain accessible via public getters.
- **Simplify QueryCostEstimator**: Trim verbose JSDoc and remove Phase/Sprint references (826 -> 680 lines). All functionality preserved.
- **Consolidate validation to Zod schemas**: Rewrite manual `validateEntity`, `validateRelation`, `validateTags` functions in schemas.ts as thin wrappers around Zod schemas, eliminating ~70 lines of duplicate hand-rolled validation logic.
- **Trim search class JSDoc**: Reduce verbose JSDoc in BasicSearch, SymbolicSearch, and SearchSuggestions. Classes retained (public API) with trimmed documentation.
- **Simplify hybrid search JSDoc**: Trim verbose JSDoc and Phase/Sprint references in HybridSearchManager, HybridScorer, and QueryPlanner (~120 lines reduced).
- **Trim AgentMemoryConfig JSDoc**: Remove field-level comments and verbose module docs (~40 lines reduced). Config structure and validation preserved.
- **Trim index class JSDoc**: Remove verbose JSDoc from NameIndex, TypeIndex, LowercaseCache, RelationIndex, and ObservationIndex (~120 lines reduced). All index classes retained with functionality preserved.
- **Trim IOManager JSDoc**: Remove verbose method-level JSDoc, @example blocks, @param tags, Phase/Sprint references, and interface field comments (~130 lines reduced). Splitting deferred to avoid breaking public API.
- **Trim TransactionManager JSDoc**: Remove @example blocks, @param/@returns tags, and Phase references from TransactionManager and BatchTransaction (~250 lines reduced).
- **Trim WorkerPoolManager JSDoc**: Remove @example blocks, @param/@returns tags, Phase references, and interface field comments (~130 lines reduced).
- **Trim errors.ts JSDoc**: Remove Phase/Sprint references, @example blocks, and multi-line JSDoc from error classes and ErrorOptions interface (~60 lines reduced). Suggestions system retained (public API).

### Fixed
- **CLI: Path traversal in import/export**: File paths now resolved with `path.resolve()` and formats validated via `commander Option.choices()`
- **CLI: CSV injection in tag aliases**: Tag alias CSV output now uses shared `escapeCSV` function
- **CLI: CSV escaping in observation list**: Observation CSV output now uses shared `escapeCSV` instead of inline escaping that missed newlines
- **CLI: Observation remove on non-existent entity**: Now checks entity existence before attempting removal
- **CLI: Unused --force flag on entity delete**: Removed declared but never-used flag
- **CLI: Fake search scoring**: Boolean/fuzzy search results now use constant `1.0` score instead of misleading `1.0 - idx * 0.01`
- **CLI: Interactive export format validation**: Export format validated against allowlist before use
- **Benchmark flakiness**: Increased task-scheduler overhead threshold from 100% to 150% to account for Windows/Dropbox timing variance
- **SearchCache TTL=0 race condition**: Fixed TTL expiration check using `>=` instead of `>`, so entries with TTL=0 expire immediately on the next `get()` call rather than persisting when accessed within the same millisecond.

## [1.5.0] - 2026-02-06

### Fixed
- **Build: SchemaValidator ajv type error**: Fixed `import('ajv')` breaking `typecheck` and DTS generation since ajv is an optional peer dependency not in package.json. Applied type assertion for the dynamic import.
- **Git repository corruption recovery**: Recovered from Dropbox-induced git object corruption by re-syncing with remote origin.

### Improved
- **CLAUDE.md overhaul**: Restructured documentation for better Claude Code productivity
  - Added Node.js >= 18.0.0 requirement
  - Added CLI module documentation (`memory` / `memoryjs` binaries)
  - Reorganized search system into layered architecture groupings (text, ranked, semantic, hybrid, optimization, retrieval, infrastructure)
  - Reorganized agent memory into concern groupings (facade, sessions, memory types, decay/salience, multi-agent, processing, context)
  - Documented all 3 tsup entry points (library, CLI, workers) and `prepublishOnly` workflow
  - Consolidated verbose env var tables into compact format
  - Added Gotchas section with 5 non-obvious issues

## [1.4.0] - 2026-01-20 - Agent Memory System

### Added

#### Sprint 1: Extended Type Definitions
- **AgentEntity Interface**: Extended Entity with 20+ fields for AI agent memory systems
  - Memory classification (working/episodic/semantic/procedural)
  - Session and task context (sessionId, conversationId, taskId)
  - Lifecycle management (expiresAt, promotedAt, markedForPromotion)
  - Access tracking (accessCount, lastAccessedAt, accessPattern)
  - Memory strength (confidence, confirmationCount, decayRate)
  - Multi-agent support (agentId, visibility, source)
- **AgentObservation Interface**: Extended observations with confidence, temporal validity, provenance
- **SessionEntity Interface**: Session tracking with status, goals, and session linking
- **MemorySource Interface**: Provenance tracking for memory origin
- **Type Guards**: isAgentEntity, isSessionEntity, isWorkingMemory, isEpisodicMemory, isSemanticMemory, isProceduralMemory
- **AccessContextBuilder**: Fluent builder for access context construction
- **Utility Types**: WorkingMemoryEntity, EpisodicMemoryEntity, SemanticMemoryEntity, ProceduralMemoryEntity

#### Sprint 2: Access Tracking Foundation
- **AccessTracker Class**: Tracks memory access patterns for decay and ranking
  - recordAccess() with context (session, task, query, retrieval method)
  - getAccessStats() with pattern classification (frequent/occasional/rare)
  - calculateRecencyScore() using exponential decay formula
  - getFrequentlyAccessed() and getRecentlyAccessed() with time filtering
  - Static utility calculateRecencyScoreFromTimestamp()
- **AccessStats Interface**: Statistics including access counts, patterns, intervals
- **AccessTrackerConfig**: Configurable buffer size, half-life, frequency thresholds

#### Sprint 3: Access Tracking Integration
- **SearchManager Integration**: Optional access tracking via SearchOptionsWithTracking
- **EntityManager Integration**: Optional access tracking via GetEntityOptions for getEntity()
- **GraphTraversal Integration**: Optional access tracking via TraversalOptionsWithTracking for findShortestPath() and findAllPaths()
- **ManagerContext Integration**: AccessTracker lazy-initialized and wired to all managers

#### Sprint 4: Decay Engine Foundation
- **DecayEngine Class**: Time-based memory importance decay with exponential decay formula
  - calculateDecayFactor() with configurable half-life and importance modulation
  - calculateEffectiveImportance() combining base importance, decay, and strength multiplier
  - getDecayedMemories() to find memories below threshold
  - getMemoriesAtRisk() to identify at-risk memories
  - reinforceMemory() to strengthen memories against decay
  - applyDecay() for batch decay analysis
  - Static calculateDecayFactorStatic() utility
- **DecayEngineConfig**: Configurable half-life, modulation settings, minimum floor
- **Strength Multiplier**: Confirmations (+10% each) and accesses (+1% per 100)

#### Sprint 5: Decay Engine Operations
- **forgetWeakMemories() Method**: Delete or archive memories below effective importance threshold
  - Support for age filtering (olderThanHours)
  - Tag exclusion protection (excludeTags)
  - Dry-run mode for preview
  - Removes related relations when forgetting
- **DecayScheduler Class**: Scheduled periodic decay and forget operations
  - Configurable decay interval (decayIntervalMs)
  - Optional auto-forget with forgetOptions
  - Callbacks for monitoring (onDecayComplete, onForgetComplete, onError)
  - Manual cycle execution via runNow()
- **ManagerContext Integration**: DecayEngine and DecayScheduler accessible via context
  - Environment variable configuration (MEMORY_DECAY_*, MEMORY_AUTO_DECAY, etc.)
  - Lazy initialization with proper dependency wiring

#### Sprint 6: Working Memory Manager Foundation
- **WorkingMemoryManager Class**: Session-scoped, TTL-based short-term memory management
  - createWorkingMemory() with auto-generated unique names
  - getSessionMemories() with filtering by entityType, taskId, importance
  - clearExpired() for automatic cleanup of TTL-expired memories
  - extendTTL() to extend memory lifetime
  - markForPromotion() and getPromotionCandidates() for promotion workflow
- **WorkingMemoryConfig**: Configurable defaults (TTL, max per session, auto-promote thresholds)
- **SessionMemoryFilter**: Filter options for session memory queries
- **Session Index**: In-memory index for O(1) session lookups

#### Sprint 7: Working Memory Promotion
- **Enhanced markForPromotion()**: Added PromotionMarkOptions for target type and priority
  - targetType option to specify 'episodic' or 'semantic' destination
  - Adds promote_to_{type} tag for promotion workflow tracking
- **Enhanced getPromotionCandidates()**: Added PromotionCriteria for flexible candidate selection
  - Priority-based sorting (marked candidates get +100 priority)
  - Customizable thresholds for confidence, confirmations, and access count
  - includeMarked option to filter marked-only candidates
- **promoteMemory() Method**: Convert working memory to long-term storage
  - Supports promotion to episodic or semantic memory types
  - Clears TTL-related fields (expiresAt, isWorkingMemory, markedForPromotion)
  - Sets promotion tracking metadata (promotedAt, promotedFrom)
  - Removes entity from session index after promotion
- **confirmMemory() Method**: Strengthen memories with confirmation tracking
  - Increments confirmationCount on each call
  - Optional confidence boost parameter
  - Auto-promotion trigger when thresholds met (if enabled)
- **New Interfaces**: PromotionMarkOptions, PromotionCriteria, PromotionResult, ConfirmationResult

#### Sprint 8: Session Management
- **SessionManager Class**: Full session lifecycle management for conversations and tasks
  - startSession() with auto-generated or custom session IDs
  - Support for goal description, task type, and user intent metadata
  - Session continuation via previousSessionId linking
  - endSession() with configurable cleanup and promotion
  - getActiveSession() and getActiveSessions() for current session queries
  - getSessionHistory() with filtering by status, taskType, agentId, date range
  - Pagination support for session history
- **Session Linking**: Bidirectional session relationship management
  - linkSessions() for relating multiple sessions
  - getSessionChain() for traversing session continuity chains
  - Automatic linking when continuing from previous session
- **End Session Options**: Configurable behavior on session end
  - promoteOnEnd: Promote high-confidence memories to long-term storage
  - cleanupOnEnd: Delete remaining working memories
  - EndSessionResult with promotion and cleanup statistics
- **New Interfaces**: SessionConfig, StartSessionOptions, SessionHistoryOptions, EndSessionResult

#### Sprint 9: Session-Scoped Queries
- **SessionQueryBuilder Class**: Fluent interface for building session-scoped queries
  - forSession() to restrict to single session
  - forSessions() to search across multiple sessions
  - withRelatedSessions() to include related session memories
  - fromCurrentSession() and fromLastNSessions() for common patterns
  - Chainable filter methods for task, importance, and memory types
- **Temporal Query Helpers**: Easy date-based filtering
  - createdToday() for today's memories only
  - createdInLastHours(n) and createdInLastDays(n) for relative time
  - inTimeRange(start, end) for explicit date ranges
- **Cross-Session Search**: Search across multiple sessions with ranking
  - searchWithRecencyRanking() applies recency boost to recent sessions
  - Deduplication across session boundaries
- **Entity With Context**: Retrieve entities with session metadata
  - getEntityWithContext() returns entity with session and related sessions
  - EntityWithContext interface for typed context access
- **New Interfaces**: SessionSearchOptions, EntityWithContext, SearchFunction

#### Sprint 10: Episodic Memory Structure
- **EpisodicMemoryManager Class**: Temporal and causal organization of event history
  - createEpisode() for creating episodic memories with session/task context
  - createEventSequence() for batch creation of linked events
  - linkSequence() for linking existing events in temporal order
- **Temporal Relations**: Bidirectional event sequencing
  - EpisodicRelations constants (PRECEDES, FOLLOWS, CAUSES, CAUSED_BY, PART_OF_SEQUENCE)
  - Automatic linking when previousEventId specified
  - getNextEvent() and getPreviousEvent() for navigation
- **Timeline Queries**: Chronological retrieval of episodic memories
  - getTimeline() with ascending/descending order and time range filtering
  - iterateForward() and iterateBackward() async generators
  - Pagination support with limit/offset
  - getAllEpisodes() for cross-session retrieval
- **Causal Relationship Tracking**: Cause-effect chains between events
  - addCausalLink() creates bidirectional causes/caused_by relations
  - getCausalChain() traverses causal chains with cycle detection
  - getDirectCauses() and getDirectEffects() for immediate relationships
- **Session Integration**: Automatic session summaries on end
  - SessionManager creates episodic summary when session ends
  - Summary includes goal, timestamps, status, and memory count
  - has_summary relation links session to summary
  - createSummaryOnEnd config option (default: true when EpisodicMemoryManager provided)
- **New Interfaces**: EpisodicMemoryConfig, CreateEpisodeOptions, TimelineOptions

#### Sprint 11: Consolidation Pipeline Foundation
- **ConsolidationPipeline Class**: Orchestrates memory transformation to long-term storage
  - consolidateSession() processes all working memories for a session
  - consolidateSessions() for batch processing multiple sessions
  - Filters candidates by confidence and confirmation thresholds
  - Configurable summarization and pattern extraction flags
- **Promotion System**: Convert working memory to long-term storage
  - promoteMemory() with target type (episodic/semantic)
  - Clears TTL fields and sets promotion metadata
  - Reinforces memory against decay after promotion
  - getPromotionCandidates() for candidate evaluation
  - isPromotionEligible() for eligibility checks
- **Pipeline Stages**: Pluggable processing architecture
  - PipelineStage interface for custom processors
  - registerStage() to add processors
  - Stages executed in registration order
  - StageResult aggregation across all stages
- **Consolidation Types**: New type definitions for consolidation
  - ConsolidateOptions for operation configuration
  - ConsolidationResult for statistics tracking
- **New Interfaces**: ConsolidationPipelineConfig, PipelineStage, StageResult

#### Sprint 12: Observation Summarization
- **SummarizationService Class**: Text summarization with LLM fallback
  - summarize() with optional LLM provider or algorithmic fallback
  - calculateSimilarity() using TF-IDF cosine similarity
  - groupSimilarObservations() for clustering related observations
  - summarizeGroups() for batch summarization
  - Pluggable ISummarizationProvider interface for LLM integration
- **ConsolidationPipeline Summarization**: Memory observation compression
  - summarizeObservations() groups and summarizes entity observations
  - applySummarizationToEntity() updates storage with compressed observations
  - Configurable similarityThreshold for grouping control
  - Compression ratio tracking in SummarizationResult
- **New Interfaces**: SummarizationConfig, GroupingResult, SummarizationResult, ISummarizationProvider

#### Sprint 13: Pattern Extraction
- **PatternDetector Class**: Token-based pattern detection for observations
  - detectPatterns() identifies recurring templates with variable slots
  - extractTemplate() creates patterns with {X} variable markers
  - matchesPattern() checks if observation matches a template
  - calculatePatternSpecificity() measures pattern specificity
  - mergeConsecutiveVariables() for pattern normalization
- **ConsolidationPipeline Pattern Methods**: Pattern-based semantic memory creation
  - extractPatterns() analyzes entity observations by type
  - createSemanticFromPattern() converts patterns to semantic memories
  - extractAndCreateSemanticPatterns() end-to-end pattern processing
  - Creates derived_from relations to source entities
  - getPatternDetector() accessor for advanced operations
- **New Types**: PatternResult interface with pattern template, variables, occurrences, confidence, sourceEntities

#### Sprint 14: Memory Merging
- **ConsolidationPipeline Merge Methods**: Duplicate detection and memory consolidation
  - mergeMemories() with three strategies: newest, strongest, merge_observations
  - findDuplicates() for similarity-based duplicate detection using TF-IDF
  - autoMergeDuplicates() for automatic merging above similarity threshold
  - getMergeHistory() retrieves audit trail for entity merge operations
  - Automatic relation retargeting when entities are merged
  - Audit trail creation via merge_audit entities
- **New Types**: MemoryMergeStrategy type, MergeResult interface, DuplicatePair interface

#### Sprint 15: Auto-Consolidation Rules
- **RuleEvaluator Class**: Condition evaluation with caching and AND/OR logic
  - evaluate() checks conditions against entity properties
  - calculateAgeHours() for age-based condition evaluation
  - Caching with cache key based on entity name, lastModified, and conditions
  - clearCache() and getCacheSize() for cache management
- **ConsolidationPipeline Rule Management**: Rule-based automatic consolidation
  - addRule() to register consolidation rules
  - removeRule() to delete rules by name
  - getRules() returns readonly list of registered rules
  - clearRules() removes all rules
  - getRuleEvaluator() accessor for advanced operations
- **Auto-Consolidation Methods**: Trigger-based rule execution
  - runAutoConsolidation() processes rules matching trigger type
  - executeRule() evaluates entities against rule conditions and executes actions
  - triggerManualConsolidation() convenience method for manual trigger
  - Priority-based rule processing (higher priority first)
- **New Types**: ConsolidationTrigger, ConsolidationAction, RuleConditions, ConsolidationRule, RuleEvaluationResult

#### Sprint 16: Salience Engine Foundation
- **SalienceEngine Class**: Context-aware memory relevance scoring
  - calculateSalience() computes multi-factor score with component breakdown
  - rankEntitiesBySalience() for sorting entities by relevance
  - getTopSalient() retrieves highest-salience entities from storage
  - Configurable weights for importance, recency, frequency, context, and novelty
- **Salience Components**: Five-factor scoring model
  - baseImportance: DecayEngine effective importance normalized to 0-1
  - recencyBoost: Exponential decay from last access time with temporal focus
  - frequencyBoost: Log-normalized access count from AccessTracker
  - contextRelevance: Task/session/query/intent matching
  - noveltyBoost: Inverse recency to surface less recently accessed items
- **Temporal Focus Support**: Adjustable behavior for recent vs historical focus
  - recent: Boosts recently accessed, reduces novelty
  - historical: Boosts novelty, reduces recency
  - balanced: Default equal weighting
- **New Types**: SalienceContext, SalienceWeights, SalienceComponents, ScoredEntity, TemporalFocus

#### Sprint 17: Context Relevance Scoring
- **Enhanced Task Relevance**: TF-IDF similarity for semantic task matching
  - calculateTaskRelevance() uses SummarizationService for cosine similarity
  - Falls back to keyword matching when semantic similarity disabled
  - Returns 1.0 for exact task ID match
- **Query Text Matching**: Semantic query matching via TF-IDF
  - calculateQueryRelevance() for query text similarity scoring
  - Uses buildEntityText() to combine name, type, and observations
- **Session Context Scoring**: Configurable session boost factor
  - calculateSessionRelevance() with configurable boost factor
  - recentEntityBoostFactor for recent entity context boost
- **Intent Relevance**: User intent matching via semantic similarity
  - calculateIntentRelevance() for user intent scoring
- **Enhanced Novelty Calculation**: Multi-factor novelty scoring
  - Time-based novelty (50%): Inverse of recency
  - Access frequency novelty (30%): Rare access = more novel
  - Observation uniqueness (20%): Diverse observations = more novel
  - calculateObservationUniqueness() measures observation diversity
- **Configuration Options**: New configurable parameters
  - sessionBoostFactor: Boost for session match (default: 1.0)
  - recentEntityBoostFactor: Boost for recent entities (default: 0.7)
  - useSemanticSimilarity: Enable TF-IDF matching (default: true)
  - uniquenessThreshold: Threshold for observation uniqueness (default: 0.5)

#### Sprint 18: Context Window Manager Foundation
- **ContextWindowManager Class**: Token-budgeted memory retrieval
  - estimateTokens() using word count heuristic (words * 1.3 multiplier)
  - estimateTotalTokens() for batch estimation
  - prioritize() greedy algorithm maximizing salience/token efficiency
  - retrieveForContext() main retrieval method with options
- **Token Budget Management**: Stay within LLM context limits
  - Configurable maxTokens with reserve buffer
  - Greedy selection by salience/token ratio
  - Must-include entities bypass budget constraints
- **Memory Type Filtering**: Selective retrieval options
  - includeWorkingMemory, includeEpisodicRecent, includeSemanticRelevant
  - minSalience threshold filtering
- **Result Package**: Detailed retrieval results
  - Token breakdown by memory type (working, episodic, semantic, procedural)
  - Excluded entities with reasons (budget_exceeded, low_salience, filtered)
  - Suggestions for high-salience excluded entities
- **New Types**: ContextRetrievalOptions, TokenBreakdown, ContextPackage, ExcludedEntity

#### Sprint 19: Context-Optimized Retrieval
- **Budget Allocation Configuration**: Configurable budget percentages per memory type
  - workingBudgetPct: Working memory allocation (default: 30%)
  - episodicBudgetPct: Episodic memory allocation (default: 30%)
  - semanticBudgetPct: Semantic memory allocation (default: 40%)
  - recentSessionCount: Number of recent sessions for episodic (default: 3)
- **Type-Specific Retrieval Methods**: Specialized retrieval per memory type
  - retrieveWorkingMemory() with session filtering and budget constraints
  - retrieveEpisodicRecent() sorted by recency with session limiting
  - retrieveSemanticRelevant() prioritized by context salience
  - retrieveMustInclude() with warning generation for missing/exceeding budget
- **Budget Allocation Retrieval**: Coordinated multi-type retrieval
  - retrieveWithBudgetAllocation() allocates budget across memory types
  - Must-include entities subtracted from total budget first
  - Deduplication across memory type sources
  - Minimum salience filtering with must-include protection

#### Sprint 20: Spillover and Diversity
- **Spillover Handling**: Track and paginate content that exceeds budget
  - handleSpillover() tracks excluded entities with suggestions
  - retrieveSpilloverPage() pagination for follow-up retrieval
  - Cursor-based pagination with salience priority preservation
  - Generates suggestions for high-salience excluded content
- **Diversity Enforcement**: Prevent redundant context
  - enforceDiversity() detects and replaces similar entities
  - calculateDiversityScore() measures content variety
  - Configurable diversityThreshold (default: 0.8)
  - findDiverseReplacement() finds unique alternatives
- **Heap-Based Selection**: Efficient top-N retrieval
  - getMostSalient() uses min-heap for O(n log k) selection
  - calculateEntitySimilarity() for diversity checking
- **MemoryFormatter Class**: Format memories for LLM consumption
  - formatForPrompt() human-readable text output
  - formatAsJSON() structured data for tool use
  - formatCompact() minimal token format
  - formatByType() grouped by memory type
  - formatSummary() context package summary
  - Customizable templates and token limits
- **ManagerContext Integration**: Unified access to agent memory components
  - salienceEngine property with env var configuration
  - contextWindowManager property with env var configuration
  - memoryFormatter property with env var configuration
- **New Types**: SpilloverResult, MemoryFormatterConfig

#### Sprint 21: Agent Identity
- **AgentMetadata Type**: Agent identity and capability tracking
  - AgentType enum: llm, tool, human, system, default
  - trustLevel: Normalized 0-1 trust score
  - capabilities: String array for access control
  - createdAt/lastActiveAt: Activity timestamps
  - Optional custom metadata extension
- **MultiAgentMemoryManager Class**: Multi-agent memory coordination
  - registerAgent() with ID validation and metadata defaults
  - unregisterAgent() with default agent protection
  - getAgent() and hasAgent() for agent lookup
  - listAgents() with filtering by type, trust level, capability
  - getAgentCount() for registered agent count
- **Agent Memory Operations**: Ownership tracking
  - createAgentMemory() with automatic ownership assignment
  - getAgentMemories() for agent-owned memory retrieval
  - getVisibleMemories() respecting visibility rules
  - transferMemory() for ownership transfer
  - setMemoryVisibility() to change visibility level
- **Visibility Controls**: Cross-agent access control
  - private: Only visible to owning agent
  - shared: Visible to all registered agents
  - public: Visible to all including unregistered
  - allowCrossAgent config option for isolation
  - requireRegistration config option for strict mode
- **Event System**: Agent and memory lifecycle events
  - agent:registered, agent:unregistered events
  - memory:created, memory:transferred, memory:visibility_changed events
- **New Types**: MultiAgentConfig, AgentMetadata, AgentType

#### Sprint 22: Memory Visibility
- **Visibility Convenience Methods**: Simplified visibility changes
  - shareMemory() sets visibility to 'shared' for all registered agents
  - makePublic() sets visibility to 'public' for all including unregistered
  - makePrivate() sets visibility to 'private' for owner only
- **Visibility Filtering**: Filter entities by agent permissions
  - filterByVisibility() filters entity array by agent visibility rules
  - isMemoryVisible() checks if specific memory is visible to agent
  - getVisibleMemoriesByType() retrieves visible memories of specific type
- **Visibility-Aware Search**: Search with automatic visibility filtering
  - searchVisibleMemories() searches across visible memories only
  - Case-insensitive matching on name and observations
  - Respects private/shared/public visibility rules

#### Sprint 23: Cross-Agent Operations
- **Shared Memory Queries**: Find memories accessible to multiple agents
  - getSharedMemories() returns memories visible to all specified agents
  - Optional filtering by entity type and date range
  - Respects private/shared/public visibility rules
- **Cross-Agent Search**: Search across multiple agents with trust weighting
  - searchCrossAgent() searches visible memories from multiple agents
  - Optional trust-weighted scoring (useTrustWeighting, trustWeight)
  - Filter by specific agent IDs and entity type
  - Ranked results by combined relevance and trust score
- **Memory Copying**: Copy shared memories to private store
  - copyMemory() creates owned copy with source tracking
  - Tracks original entity ID and acquisition method
  - Optional custom name and annotation
  - Configurable visibility for the copy
- **Collaboration Events**: Audit trail for cross-agent operations
  - memory:cross_agent_search event for search operations
  - memory:copied event for memory copy operations
  - memory:cross_agent_access event for access tracking
  - recordCrossAgentAccess() for manual access recording
- **Collaboration Statistics**: Track sharing and access patterns
  - getCollaborationStats() returns sharing metrics
  - Counts shared, public, and accessible memories

#### Sprint 24: Conflict Resolution
- **ConflictResolver Class**: Detect and resolve memory conflicts
  - detectConflicts() finds contradictions using similarity and negation
  - Configurable similarityThreshold (default: 0.7)
  - Negation pattern detection for contradictory observations
- **Resolution Strategies**: Five strategies for conflict resolution
  - most_recent: Select by lastModified timestamp
  - highest_confidence: Select by confidence score
  - most_confirmations: Select by confirmation count
  - trusted_agent: Select by agent trustLevel
  - merge_all: Combine observations from all sources
- **resolveConflict() Method**: Apply strategy to conflicting memories
  - Returns resolution result with audit trail
  - Emits memory:conflict_resolved event
- **mergeCrossAgent() Method**: Merge memories from multiple agents
  - Trust-weighted confidence calculation
  - Preserves provenance from all sources
  - Optional conflict resolution with configurable strategy
- **Conflict Events**: Audit trail for conflict operations
  - memory:conflict event on detection
  - memory:conflict_resolved event on resolution
  - memory:merged event on cross-agent merge
- **New Types**: ConflictStrategy, ConflictInfo, ConflictResolverConfig, ResolutionResult

#### Sprint 25: Integration and Facade
- **AgentMemoryManager Class**: Unified facade for all agent memory operations
  - Session lifecycle: startSession(), endSession(), getActiveSession()
  - Working memory: addWorkingMemory(), getSessionMemories(), confirmMemory(), promoteMemory()
  - Episodic memory: createEpisode(), getTimeline()
  - Context retrieval: retrieveForContext(), formatForPrompt()
  - Decay management: getDecayedMemories(), forgetWeakMemories(), reinforceMemory()
  - Multi-agent: registerAgent(), getSharedMemories(), searchCrossAgent(), detectConflicts()
- **AgentMemoryConfig Interface**: Unified configuration for all components
  - Environment variable loading via loadConfigFromEnv()
  - Programmatic configuration with mergeConfig()
  - Configuration validation with validateConfig()
- **ManagerContext Integration**: agentMemory() accessor for facade
  - Optional configuration override parameter
  - Lazy initialization with proper dependency wiring
- **Component Lazy Loading**: All sub-managers initialized on demand
  - workingMemory, sessionManager, episodicMemory, consolidationPipeline
  - salienceEngine, contextWindowManager, memoryFormatter
  - multiAgentManager, conflictResolver
- **Event System**: Unified events for memory operations
  - session:started, session:ended, memory:created, memory:expired
  - consolidation:complete, memory:forgotten, agent:registered, manager:stopped

### Testing

- Added 67 unit tests for type guards and AccessContextBuilder
- Added 44 unit tests for AccessTracker
- Added 15 integration tests for access tracking across managers
- Added 36 unit tests for DecayEngine
- Added 14 unit tests for forgetWeakMemories
- Added 21 unit tests for DecayScheduler
- Added 4 integration tests for DecayEngine context access
- Added 58 unit tests for WorkingMemoryManager (32 Sprint 6 + 26 Sprint 7)
- Added 44 unit tests for SessionManager (39 Sprint 8 + 5 Sprint 10 integration)
- Added 20 unit tests for SessionQueryBuilder
- Added 30 unit tests for EpisodicMemoryManager
- Added 78 unit tests for ConsolidationPipeline (25 Sprint 11 + 12 Sprint 12 + 9 Sprint 13 + 18 Sprint 14 + 14 Sprint 15)
- Added 15 unit tests for RuleEvaluator
- Added 39 unit tests for SalienceEngine (24 Sprint 16 + 10 Sprint 17 + 5 Sprint 20)
- Added 44 unit tests for ContextWindowManager (18 Sprint 18 + 16 Sprint 19 + 10 Sprint 20)
- Added 19 unit tests for MemoryFormatter
- Added 41 unit tests for SummarizationService
- Added 25 unit tests for PatternDetector
- Added 13 unit tests for ConflictResolver
- Added 76 unit tests for MultiAgentMemoryManager (31 Sprint 21 + 19 Sprint 22 + 18 Sprint 23 + 8 Sprint 24)
- Added 23 unit tests for AgentMemoryManager facade

## [1.3.0] - 2026-01-20

### Added

#### Phase 1 Foundation: Sprints 6-10

##### Sprint 6: Query Logging and Tracing
- **QueryLogger Class**: Structured logging for search operations with configurable outputs
  - Console, file, and callback logging destinations
  - Log levels: debug, info, warn, error
  - `MEMORY_QUERY_LOGGING` and `MEMORY_QUERY_LOG_LEVEL` environment variables
  - `MEMORY_QUERY_LOG_FILE` for file-based logging
  - Query trace recording with timing and stage information
- **QueryTrace Interface**: Structured trace data for search operations
  - queryId, queryText, queryType tracking
  - Start/end timestamps with duration calculation
  - Stage-by-stage execution tracing
- **QueryTraceBuilder Class**: Fluent builder for constructing query traces

##### Sprint 7: Search Explanation
- **SearchExplanation Interface**: Detailed breakdown of search result scoring
  - finalScore with scoring signal breakdown
  - matchedTerms with positions and boost factors
  - scoreBoosts for bonus/penalty explanations
- **ScoringSignal Interface**: Individual signal contributions (TF-IDF, BM25, fuzzy, semantic)
- **ExplainedSearchResult Interface**: SearchResult extended with explanation data

##### Sprint 8: Full-Text Search Operators
- **QueryParser Class**: Advanced query syntax parsing
  - Phrase matching with quoted strings (`"exact phrase"`)
  - Wildcard patterns (`test*`, `*ing`, `te?t`)
  - Proximity search (`"word1 word2"~5`)
  - Field-specific queries (`name:value`, `type:Person`)
  - Boolean operators (AND, OR, NOT)
  - `hasAdvancedOperators()` for query classification
- **ProximitySearch Class**: Find entities where terms appear within N words
  - Configurable word distance threshold
  - Position-aware term matching
- **QueryNode Types**: AST representation for parsed queries
  - TermNode, PhraseNode, WildcardNode, ProximityNode, FieldNode, BooleanOpNode

##### Sprint 9: Entity Validation
- **EntityValidator Class**: Configurable validation rules for entities
  - `validate()` async validation with all rules
  - `validateSync()` for synchronous-only rules
  - `validateAll()` for batch entity validation
  - Per-field and cross-field validation support
- **Built-in Validators**: 15+ composable validation functions
  - `required()`, `minLength()`, `maxLength()`, `pattern()`
  - `range()`, `min()`, `max()`, `oneOf()`
  - `minItems()`, `maxItems()` for arrays
  - `email()`, `url()`, `isoDate()` format validators
  - `typeOf()` for type checking
  - `custom()` and `customSync()` for custom logic
  - `asWarning()` to convert errors to warnings
  - `all()` to combine multiple validators
  - `when()` for conditional validation
- **SchemaValidator Class**: JSON Schema validation support
  - Optional ajv integration via dynamic import
  - Schema registration and validation
  - Graceful fallback when ajv not installed

##### Sprint 10: Progress Callbacks and Error Handling
- **Progress Types**: Progress reporting for long-running operations
  - `ProgressInfo` interface with current, total, percentage, message
  - `ProgressCallback` type for progress handlers
  - `ProgressOptions` with phase, estimatedRemainingMs support
  - `createProgressInfo()` helper function
  - `createThrottledProgress()` for rate-limited callbacks
  - `createProgressReporter()` for standardized reporting
- **ErrorCode Enum**: Centralized error codes for programmatic handling
  - Validation: VALIDATION_FAILED, REQUIRED_FIELD_MISSING, INVALID_FIELD_VALUE, SCHEMA_VALIDATION_FAILED
  - Storage: STORAGE_READ_FAILED, STORAGE_WRITE_FAILED, ENTITY_NOT_FOUND, RELATION_NOT_FOUND, DUPLICATE_ENTITY, STORAGE_CORRUPTED, FILE_OPERATION_ERROR
  - Search: SEARCH_FAILED, INVALID_QUERY, INDEX_NOT_READY, EMBEDDING_FAILED
  - Configuration: INVALID_CONFIG, MISSING_DEPENDENCY, UNSUPPORTED_FEATURE
  - Operations: CYCLE_DETECTED, INVALID_IMPORTANCE, INSUFFICIENT_ENTITIES, OPERATION_CANCELLED, IMPORT_ERROR, EXPORT_ERROR
- **Enhanced KnowledgeGraphError**: Base error class with rich context
  - `code` property for programmatic handling
  - `context` property for debugging details
  - `suggestions` array with recovery hints
  - `getDetailedMessage()` for formatted output
  - `toJSON()` for serialization
- **Error Suggestion System**: Context-aware recovery suggestions
  - `generateSuggestions()` function for error-specific hints
  - `getQuickHint()` for single-line recovery hints
  - All error subclasses enhanced with suggestions

### Testing

- All existing 3604 tests continue to pass
- Query logging, parsing, and validation modules integrated with existing infrastructure

## [1.2.2] - 2026-01-18

### Fixed

- **Path Resolution Bug**: Fixed `defaultMemoryPath` and `ensureMemoryFilePath()` to use `process.cwd()` instead of `import.meta.url`
  - Previously, paths were resolved relative to the library's location in `node_modules/`, causing files to be created in wrong location when used as a dependency
  - Now correctly resolves paths relative to the consuming project's current working directory
  - Migration from `memory.json` to `memory.jsonl` now works correctly when library is consumed as npm package
- **Build Fix**: Rebuilt with fix included (v1.2.1 was published without rebuild)

## [1.1.0] - 2026-01-11

### Added

- **Dual Module Format**: Added tsup bundler for ESM and CommonJS output
  - `dist/index.js` - ES Module format
  - `dist/index.cjs` - CommonJS format
  - Proper `exports` field with `import` and `require` conditions
- **Test Reporter**: Added per-file-reporter for detailed test reports
  - JSON reports per test file in `tests/test-results/json/`
  - HTML reports per test file in `tests/test-results/html/`
  - Summary reports with coverage integration in `tests/test-results/summary/`
  - Configurable modes via `VITEST_REPORT_MODE` (all, summary, debug)
- **Build Scripts**:
  - `build` - tsup bundled build (ESM + CJS)
  - `build:watch` - tsup watch mode
  - `build:tsc` - original TypeScript compiler build
- **Worker Files**: Separate worker bundle for dynamic loading by workerpool
- **Tool Management Scripts**:
  - `tools:install` - install dependencies for all standalone tools
  - `tools:build` - build all standalone tool executables

### Changed

- Updated vitest.config.ts with `SKIP_BENCHMARKS` environment variable support
- Updated vitest.config.ts with `json-summary` coverage reporter for per-file-reporter integration
- Updated .gitignore to exclude tool build artifacts (`tools/*/node_modules/`, `tools/*/dist/`, `tools/*/*.exe`)

## [1.0.0] - 2026-01-10

### Added

Initial release - extracted core knowledge graph functionality from memory-mcp.

#### Core Features
- **Entity Management**: Full CRUD operations for entities with observations
- **Relation Management**: Create and manage typed relationships between entities
- **Hierarchical Organization**: Parent-child entity nesting with tree operations
- **Tag Management**: Tag aliasing, bulk operations, and filtering

#### Storage Backends
- **JSONL Storage**: Default file-based storage with in-memory caching
- **SQLite Storage**: Optional database backend with FTS5 full-text search
- **Storage Factory**: Automatic backend selection via configuration

#### Search Capabilities
- **Basic Search**: Name and observation content matching
- **Ranked Search**: TF-IDF relevance scoring
- **Boolean Search**: AND, OR, NOT operators
- **Fuzzy Search**: Levenshtein distance-based typo tolerance
- **BM25 Search**: Probabilistic ranking function
- **Semantic Search**: Vector similarity (requires embedding provider)
- **Hybrid Search**: Multi-signal fusion (semantic + lexical + symbolic)
- **Smart Search**: Reflection-based query refinement

#### Graph Algorithms
- **Shortest Path**: BFS-based pathfinding
- **All Paths**: DFS enumeration up to max depth
- **Centrality**: Degree, betweenness, and PageRank algorithms
- **Connected Components**: Graph connectivity analysis

#### Import/Export
- **Formats**: JSON, CSV, GraphML, GEXF, DOT, Markdown, Mermaid
- **Compression**: Optional Brotli compression for large exports
- **Streaming**: Memory-efficient export for large graphs (>= 5000 entities)
- **Backup/Restore**: Full graph backup with compression support

#### Utilities
- **Zod Validation**: Schema validation for all inputs
- **Compression**: Brotli compression utilities with base64 support
- **Search Cache**: LRU caching with TTL for search results
- **Indexes**: Name, type, and relation indexes for O(1) lookups
- **Worker Pool**: Parallel processing for CPU-intensive operations

### Architecture

- **ManagerContext**: Central access point with lazy-initialized managers
- **Layered Design**: Protocol → Managers → Storage
- **Barrel Exports**: Clean module organization via index files

### Testing

- 2882 tests across 90 test files
- Unit, integration, and performance benchmarks
- Coverage for edge cases and error handling

---

## Implementation Notes

The original Phase 13 plan specified adapter interfaces (`IStorageAdapter`, `IWorkerAdapter`) for
pluggable storage and worker backends. The actual implementation used a direct code copy approach,
preserving the existing class structure (`GraphStorage`, `SQLiteStorage`, `StorageFactory`) without
introducing adapter abstractions. This simplified the extraction while maintaining full functionality.

Future versions may introduce adapter interfaces to enable Bun/Deno support.

---

## Extracted From

This library was extracted from [@danielsimonjr/memory-mcp](https://github.com/danielsimonjr/memory-mcp) v10.1.0 as Phase 13 of the memory-mcp project evolution.

The extraction separates the core knowledge graph functionality from the MCP server implementation, enabling:
- Standalone use without MCP dependencies
- Cleaner dependency tree
- Independent versioning and releases
