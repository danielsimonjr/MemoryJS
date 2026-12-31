[MemoryJS Reference](../../index.md) / [core](index.md) / ManagerContext

# ManagerContext

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/core/ManagerContext.ts:82`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/ManagerContext.ts#L82)

**Usage**

```ts
new ManagerContext(pathOrOptions)
```

Holds the storage and the manager instances for one knowledge graph. Each manager is built on first read, apart from the storage, the cache-pressure coordinator, the facades and the observation manager, which the constructor builds.

## Import

```ts
import { ManagerContext } from '@danielsimonjr/memoryjs';
```

## Details

- Construct it with a storage path, or with options that include `storagePath` and optionally `storageType` such as `'jsonl'`.
- `entityManager`, `relationManager`, `observationManager` and `searchManager` are the managers used to write and query the graph.
- Call `closeAsync()` when finished so the storage is closed.

### TypeScript signatures

```ts
class ManagerContext
new ManagerContext(pathOrOptions: string | ManagerContextOptions): ManagerContext
```

## Public Members

<a id="member-storage"></a>
- `readonly storage: GraphStorage` — *Unverified: no doc comment*
<a id="member-defaultprojectid"></a>
- `readonly defaultProjectId?: string` — *Unverified: no doc comment*
<a id="member-cachepressure"></a>
- `readonly cachePressure: CachePressureCoordinator` — Shared cache budget; a no-op unless `MEMORY_CACHE_BUDGET_ENTRIES` is set.
<a id="member-entitymanager"></a>
- `entityManager: EntityManager` — *Unverified: no doc comment*
<a id="member-relationmanager"></a>
- `relationManager: RelationManager` — *Unverified: no doc comment*
<a id="member-observationmanager"></a>
- `observationManager: ObservationManager` — *Unverified: no doc comment*
<a id="member-hierarchymanager"></a>
- `hierarchyManager: HierarchyManager` — *Unverified: no doc comment*
<a id="member-graphtraversal"></a>
- `graphTraversal: GraphTraversal` — *Unverified: no doc comment*
<a id="member-iomanager"></a>
- `ioManager: IOManager` — *Unverified: no doc comment*
<a id="member-tagmanager"></a>
- `tagManager: TagManager` — *Unverified: no doc comment*
<a id="member-analyticsmanager"></a>
- `analyticsManager: AnalyticsManager` — *Unverified: no doc comment*
<a id="member-compressionmanager"></a>
- `compressionManager: CompressionManager` — *Unverified: no doc comment*
<a id="member-archivemanager"></a>
- `archiveManager: ArchiveManager` — *Unverified: no doc comment*
<a id="member-refindex"></a>
- `refIndex: RefIndex` — *Unverified: no doc comment*
<a id="member-observationstore"></a>
- `observationStore: ObservationStore` — *Unverified: no doc comment*
<a id="member-streamingexporter"></a>
- `streamingExporter(filePath: string): StreamingExporter` — Returns a new exporter on every call: it is bound to one output file.
<a id="member-observationcolumnstore"></a>
- `observationColumnStore: IColumnStore<ObservationColumn> | null` — *Unverified: no doc comment*
<a id="member-tieredpostingsindex"></a>
- `tieredPostingsIndex: TieredIndex<unknown> | null` — *Unverified: no doc comment*
<a id="member-compressedentitycache"></a>
- `compressedEntityCache: CompressedMap<string, Entity> | null` — *Unverified: no doc comment*
<a id="member-bloomprescreener"></a>
- `bloomPreScreener: BloomPreScreener | null` — *Unverified: no doc comment*
<a id="member-searchmanager"></a>
- `searchManager: SearchManager` — *Unverified: no doc comment*
<a id="member-temporalsearch"></a>
- `temporalSearch: TemporalSearch` — *Unverified: no doc comment*
<a id="member-rankedsearch"></a>
- `rankedSearch: RankedSearch` — *Unverified: no doc comment*
<a id="member-graphrankprior"></a>
- `graphRankPrior: GraphRankPrior` — *Unverified: no doc comment*
<a id="member-hybridsearchmanager"></a>
- `hybridSearchManager: HybridSearchManager` — *Unverified: no doc comment*
<a id="member-materializedviews"></a>
- `materializedViews: MaterializedViewsManager` — *Unverified: no doc comment*
<a id="member-semanticsearch"></a>
- `semanticSearch: SemanticSearch | null` — *Unverified: no doc comment*
<a id="member-autolinker"></a>
- `autoLinker: AutoLinker` — *Unverified: no doc comment*
<a id="member-factextractor"></a>
- `factExtractor: FactExtractor` — *Unverified: no doc comment*
<a id="member-llmqueryplanner"></a>
- `llmQueryPlanner(config?: LLMQueryPlannerConfig): LLMQueryPlanner` — *Unverified: no doc comment*
<a id="member-querynaturallanguage"></a>
- `queryNaturalLanguage(text: string): Promise<Entity[]>` — *Unverified: no doc comment*
<a id="member-agentmemory"></a>
- `agentMemory(config?: AgentMemoryConfig): AgentMemoryManager` — *Unverified: no doc comment*
<a id="member-memoryengine"></a>
- `memoryEngine: MemoryEngine` — *Unverified: no doc comment*
<a id="member-memorybackend"></a>
- `memoryBackend: IMemoryBackend` — *Unverified: no doc comment*
<a id="member-trajectorycompressor"></a>
- `trajectoryCompressor: TrajectoryCompressor` — *Unverified: no doc comment*
<a id="member-experienceextractor"></a>
- `experienceExtractor: ExperienceExtractor` — *Unverified: no doc comment*
<a id="member-patterndetector"></a>
- `patternDetector: PatternDetector` — *Unverified: no doc comment*
<a id="member-artifactmanager"></a>
- `artifactManager: ArtifactManager` — *Unverified: no doc comment*
<a id="member-accesstracker"></a>
- `accessTracker: AccessTracker` — *Unverified: no doc comment*
<a id="member-decayengine"></a>
- `decayEngine: DecayEngine` — *Unverified: no doc comment*
<a id="member-decayscheduler"></a>
- `decayScheduler: DecayScheduler | undefined` — *Unverified: no doc comment*
<a id="member-consolidationscheduler"></a>
- `consolidationScheduler: ConsolidationScheduler | undefined` — *Unverified: no doc comment*
<a id="member-dreamengine"></a>
- `dreamEngine(config?: DreamEngineConfig): DreamEngine` — *Unverified: no doc comment*
<a id="member-salienceengine"></a>
- `salienceEngine: SalienceEngine` — *Unverified: no doc comment*
<a id="member-contextwindowmanager"></a>
- `contextWindowManager: ContextWindowManager` — *Unverified: no doc comment*
<a id="member-memoryformatter"></a>
- `memoryFormatter: MemoryFormatter` — *Unverified: no doc comment*
<a id="member-observerpipeline"></a>
- `observerPipeline: ObserverPipeline | undefined` — *Unverified: no doc comment*
<a id="member-proceduremanager"></a>
- `procedureManager: ProcedureManager` — *Unverified: no doc comment*
<a id="member-createproceduralgraph"></a>
- `createProceduralGraph(config: ProceduralGraphConfig): Promise<ProceduralGraphManager>` — *Unverified: no doc comment*
<a id="member-eventmanager"></a>
- `eventManager: EventManager` — *Unverified: no doc comment*
<a id="member-prospectivememory"></a>
- `prospectiveMemory: ProspectiveMemoryManager` — *Unverified: no doc comment*
<a id="member-failuremanager"></a>
- `failureManager: FailureManager` — *Unverified: no doc comment*
<a id="member-plan"></a>
- `plan: PlanManager` — *Unverified: no doc comment*
<a id="member-reflectionmanager"></a>
- `reflectionManager: AgentReflectionManager` — *Unverified: no doc comment*
<a id="member-causalreasoner"></a>
- `causalReasoner: CausalReasoner` — *Unverified: no doc comment*
<a id="member-worldmodelmanager"></a>
- `worldModelManager: WorldModelManager` — *Unverified: no doc comment*
<a id="member-activeretrieval"></a>
- `activeRetrieval: ActiveRetrievalController` — *Unverified: no doc comment*
<a id="member-reconstructivememory"></a>
- `reconstructiveMemory(config?: ReconstructiveMemoryConfig): ReconstructiveMemory` — *Unverified: no doc comment*
<a id="member-memoryvalidator"></a>
- `memoryValidator: MemoryValidator` — *Unverified: no doc comment*
<a id="member-freshnessmanager"></a>
- `freshnessManager: FreshnessManager` — *Unverified: no doc comment*
<a id="member-heuristicmanager"></a>
- `heuristicManager: HeuristicManager` — *Unverified: no doc comment*
<a id="member-observationdedupmanager"></a>
- `observationDedupManager: ObservationDedupManager` — *Unverified: no doc comment*
<a id="member-exclusionmanager"></a>
- `exclusionManager: ExclusionManager` — *Unverified: no doc comment*
<a id="member-decisionmanager"></a>
- `decisionManager: DecisionManager` — *Unverified: no doc comment*
<a id="member-projectcontextmanager"></a>
- `projectContextManager: ProjectContextManager` — *Unverified: no doc comment*
<a id="member-spellchecker"></a>
- `spellChecker: SpellChecker` — *Unverified: no doc comment*
<a id="member-toolaffordancemanager"></a>
- `toolAffordanceManager: ToolAffordanceManager` — *Unverified: no doc comment*
<a id="member-toolcallobserver"></a>
- `toolCallObserver: ToolCallObserver` — *Unverified: no doc comment*
<a id="member-semanticforget"></a>
- `semanticForget: SemanticForget` — *Unverified: no doc comment*
<a id="member-governancemanager"></a>
- `governanceManager: GovernanceManager` — *Unverified: no doc comment*
<a id="member-auditlog"></a>
- `auditLog: AuditLog` — Read from `governanceManager` on every access.
<a id="member-transitionledger"></a>
- `transitionLedger: TransitionLedger | null` — *Unverified: no doc comment*
<a id="member-skillmanager"></a>
- `skillManager: SkillManager` — *Unverified: no doc comment*
<a id="member-instructionsets"></a>
- `instructionSets: InstructionSetManager` — *Unverified: no doc comment*
<a id="member-knowledgerepository"></a>
- `knowledgeRepository: KnowledgeRepository` — *Unverified: no doc comment*
<a id="member-skillpublisher"></a>
- `skillPublisher: SkillPublisher` — *Unverified: no doc comment*
<a id="member-roleassignmentstore"></a>
- `roleAssignmentStore: RoleAssignmentStore` — *Unverified: no doc comment*
<a id="member-rbacmiddleware"></a>
- `rbacMiddleware: RbacMiddleware` — *Unverified: no doc comment*
<a id="member-learningloop"></a>
- `learningLoop(deps: LearningLoopDeps): LearningLoop` — Builds new leaf and recursive learners on every call; nothing is built before the first call.
<a id="member-bootstrapper"></a>
- `bootstrapper(deps?: BootstrapperOptions): Bootstrapper` — Builds a new bootstrapper over this context's managers on every call.
<a id="member-indexhealth"></a>
- `indexHealth(): IndexHealthReport` — Reports index health from cached instances only; never builds `RankedSearch` or `SemanticSearch`.
<a id="member-batch"></a>
- `batch(fn: (b: BatchTransaction) => void | Promise<void>, options?: BatchOptions): Promise<BatchResult>` — Runs `fn` over a batch builder, then executes it; if `fn` throws, the queued work is cleared and the error rethrown.
<a id="member-diagnostics"></a>
- `diagnostics(options?: DiagnosticsOptions): DiagnosticsReport` — Reports diagnostics from cached state only; it builds no lazy subsystem.
<a id="member-flushaudits"></a>
- `flushAudits(): Promise<void>` — Wait until every governance audit append and every transition ledger append that a write started has settled. Use it to read the audit file or the ledger file while the context stays open; `closeAsync()` waits for these appends itself.
<a id="member-close"></a>
- `close(): void` — Disposes owned procedural graphs, detaches the Bloom pre-screener and closes the storage. Idempotent; stops no timers and waits for nothing. Use `await ctx.closeAsync()` to stop the timers and wait for the background work of the context.
<a id="member-closeasync"></a>
- `closeAsync(options?: { timeoutMs?: number; }): Promise<void>` — Closes the context and waits for the background work that the context itself started. Idempotent: every call returns the same promise, and the options of the first call apply. At once, the decay and consolidation schedulers and the dream engines that run now stop. A scheduler or engine that is started after the call is not stopped. Then the promise waits for: the cycles of those schedulers and engines that already run, the fire-and-forget writes of the agent memory managers, the storage writes that were called before the close, the disposal of owned procedural graphs, the observation column-store mirror writes, the governance audit appends and the transition ledger appends. Then the storage closes, also after a `close()` call. A call that the caller makes after the close is the caller's call: the context neither refuses it nor waits for it.

## Examples

### Create entities and relations, then search

**In[1]:=**
```ts
import { ManagerContext } from '@danielsimonjr/memoryjs';

const ctx = new ManagerContext({ storagePath: 'memory.jsonl', storageType: 'jsonl' });
await ctx.entityManager.createEntities([
  { name: 'TypeScript', entityType: 'language', observations: ['A typed superset of JavaScript'], importance: 8 },
  { name: 'Node.js', entityType: 'runtime', observations: ['JavaScript runtime built on V8'] },
]);
await ctx.relationManager.createRelations([
  { from: 'TypeScript', to: 'Node.js', relationType: 'runs_on' },
]);
const matches = await ctx.searchManager.searchNodes('runtime');
matches.entities.map((e) => e.name);
await ctx.closeAsync();
```
**Out[1]=**
```text
["Node.js"]
```

## See Also

[`EntityManager`](EntityManager.md) · [`SearchManager`](../search/SearchManager.md) · [`ManagerContext.entityManager`](ManagerContext.md#member-entitymanager) · [`ManagerContext.searchManager`](ManagerContext.md#member-searchmanager)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/ManagerContext.ts#L82`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/ManagerContext.ts#L82)

<!-- END GENERATED -->
