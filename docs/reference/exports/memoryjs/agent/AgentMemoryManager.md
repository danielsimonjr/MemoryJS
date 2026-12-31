[MemoryJS Reference](../../index.md) / [agent](index.md) / AgentMemoryManager

# AgentMemoryManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/AgentMemoryManager.ts:95`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/AgentMemoryManager.ts#L95)

**Usage**

```ts
new AgentMemoryManager(storage, config?)
```

Unified API for agent memory operations. Component managers are accessible directly via public getters.

## Import

```ts
import { AgentMemoryManager } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class AgentMemoryManager
new AgentMemoryManager(storage: IGraphStorage, config?: AgentMemoryConfig): AgentMemoryManager
```

## Public Members

<a id="member-accesstracker"></a>
- `accessTracker: AccessTracker` — *Unverified: no doc comment*
<a id="member-decayengine"></a>
- `decayEngine: DecayEngine` — *Unverified: no doc comment*
<a id="member-decayscheduler"></a>
- `decayScheduler: DecayScheduler` — *Unverified: no doc comment*
<a id="member-workingmemory"></a>
- `workingMemory: WorkingMemoryManager` — *Unverified: no doc comment*
<a id="member-episodicmemory"></a>
- `episodicMemory: EpisodicMemoryManager` — *Unverified: no doc comment*
<a id="member-sessionmanager"></a>
- `sessionManager: SessionManager` — *Unverified: no doc comment*
<a id="member-consolidationpipeline"></a>
- `consolidationPipeline: ConsolidationPipeline` — *Unverified: no doc comment*
<a id="member-summarizationservice"></a>
- `summarizationService: SummarizationService` — *Unverified: no doc comment*
<a id="member-patterndetector"></a>
- `patternDetector: PatternDetector` — *Unverified: no doc comment*
<a id="member-ruleevaluator"></a>
- `ruleEvaluator: RuleEvaluator` — *Unverified: no doc comment*
<a id="member-collaborativesynthesis"></a>
- `collaborativeSynthesis: CollaborativeSynthesis` — CollaborativeSynthesis over this storage + salience engine; lazy, built once.
<a id="member-salienceengine"></a>
- `salienceEngine: SalienceEngine` — *Unverified: no doc comment*
<a id="member-contextwindowmanager"></a>
- `contextWindowManager: ContextWindowManager` — *Unverified: no doc comment*
<a id="member-memoryformatter"></a>
- `memoryFormatter: MemoryFormatter` — *Unverified: no doc comment*
<a id="member-multiagentmanager"></a>
- `multiAgentManager: MultiAgentMemoryManager` — *Unverified: no doc comment*
<a id="member-conflictresolver"></a>
- `conflictResolver: ConflictResolver` — *Unverified: no doc comment*
<a id="member-profilemanager"></a>
- `profileManager: ProfileManager` — Profile manager for persistent user/agent profile facts
<a id="member-setdistillationpolicy"></a>
- `setDistillationPolicy(policy: IDistillationPolicy | undefined): void` — Set a distillation policy on the underlying ContextWindowManager. When set, all calls to `retrieveForContext` will first filter the candidate memories through this policy before salience scoring.
<a id="member-setknowledgerepository"></a>
- `setKnowledgeRepository(repo?: KnowledgeRepositoryLike): void` — Repository `wakeUp` uses when `options.knowledge` is absent; undefined clears it.
<a id="member-wakeup"></a>
- `wakeUp(options?: WakeUpOptions): Promise<WakeUpResult>` — Wake-up context; uses the set knowledge repository unless `options.knowledge` is given.
<a id="member-workthreadmanager"></a>
- `workThreadManager: WorkThreadManager` — *Unverified: no doc comment*
<a id="member-checkpointmanager"></a>
- `checkpointManager: SessionCheckpointManager` — *Unverified: no doc comment*
<a id="member-startsession"></a>
- `startSession(options?: StartSessionOptions): Promise<SessionEntity>` — *Unverified: no doc comment*
<a id="member-endsession"></a>
- `endSession(sessionId: string, status?: 'completed' | 'abandoned'): Promise<EndSessionResult>` — *Unverified: no doc comment*
<a id="member-getactivesession"></a>
- `getActiveSession(): Promise<SessionEntity | undefined>` — *Unverified: no doc comment*
<a id="member-addworkingmemory"></a>
- `addWorkingMemory(options: CreateMemoryOptions): Promise<AgentEntity>` — *Unverified: no doc comment*
<a id="member-getsessionmemories"></a>
- `getSessionMemories(sessionId: string, filter?: { entityType?: string; taskId?: string; minImportance?: number; }): Promise<AgentEntity[]>` — *Unverified: no doc comment*
<a id="member-clearexpiredmemories"></a>
- `clearExpiredMemories(): Promise<number>` — *Unverified: no doc comment*
<a id="member-confirmmemory"></a>
- `confirmMemory(memoryName: string, confidenceBoost?: number): Promise<ConfirmationResult>` — *Unverified: no doc comment*
<a id="member-promotememory"></a>
- `promoteMemory(memoryName: string, targetType?: 'episodic' | 'semantic'): Promise<PromotionResult>` — *Unverified: no doc comment*
<a id="member-createepisode"></a>
- `createEpisode(content: string, options?: CreateEpisodeOptions): Promise<AgentEntity>` — *Unverified: no doc comment*
<a id="member-gettimeline"></a>
- `getTimeline(sessionId: string, options?: TimelineOptions): Promise<AgentEntity[]>` — *Unverified: no doc comment*
<a id="member-consolidatesession"></a>
- `consolidateSession(sessionId: string): Promise<ConsolidationResult>` — *Unverified: no doc comment*
<a id="member-retrieveforcontext"></a>
- `retrieveForContext(options?: RetrieveContextOptions): Promise<ContextPackage>` — *Unverified: no doc comment*
<a id="member-formatforprompt"></a>
- `formatForPrompt(memories: AgentEntity[], options?: { maxTokens?: number; header?: string; separator?: string; }): string` — *Unverified: no doc comment*
<a id="member-recordaccess"></a>
- `recordAccess(memoryName: string, context: AccessContext): void` — Record an access against a memory. Sync API for back-compat; the underlying call is async. Errors are logged via `logger.error` and never thrown — callers needing strict error propagation should call `accessTracker.recordAccess` directly.
<a id="member-getdecayedmemories"></a>
- `getDecayedMemories(threshold?: number): Promise<AgentEntity[]>` — *Unverified: no doc comment*
<a id="member-forgetweakmemories"></a>
- `forgetWeakMemories(options: ForgetOptions): Promise<ForgetResult>` — *Unverified: no doc comment*
<a id="member-reinforcememory"></a>
- `reinforceMemory(memoryName: string, options?: { confirmationBoost?: number; confidenceBoost?: number; }): Promise<void>` — *Unverified: no doc comment*
<a id="member-rundecaycycle"></a>
- `runDecayCycle(): Promise<DecayCycleResult>` — *Unverified: no doc comment*
<a id="member-registeragent"></a>
- `registerAgent(agentId: string, metadata: Omit<AgentMetadata, 'createdAt' | 'lastActiveAt'>): void` — Register an agent. Sync API for back-compat — the underlying call is async and runs fire-and-forget. The `'agent:registered'` event fires synchronously (immediately after this method returns), regardless of whether the underlying registration ultimately succeeds. Known limitation: a rejection from the underlying async call (e.g. a duplicate agentId) is logged via `logger.error` but the success event has already been emitted. Tightening this requires changing the wrapper to `Promise<void>`, which is a SemVer-breaking change deferred to the API-tiering work in Phase 2.
<a id="member-getsharedmemories"></a>
- `getSharedMemories(agentIds: string[]): Promise<AgentEntity[]>` — *Unverified: no doc comment*
<a id="member-searchcrossagent"></a>
- `searchCrossAgent(requestingAgentId: string, query: string, options?: { agentIds?: string[]; useTrustWeighting?: boolean; trustWeight?: number; entityType?: string; }): Promise<Array<{ memory: AgentEntity; relevanceScore: number; trustScore: number; combinedScore: number; }>>` — *Unverified: no doc comment*
<a id="member-copymemory"></a>
- `copyMemory(sourceMemoryName: string, targetAgentId: string): Promise<AgentEntity | undefined>` — *Unverified: no doc comment*
<a id="member-detectconflicts"></a>
- `detectConflicts(memories: AgentEntity[]): Promise<ConflictInfo[]>` — *Unverified: no doc comment*
<a id="member-resolveconflict"></a>
- `resolveConflict(conflict: ConflictInfo, strategy?: ConflictStrategy): Promise<ResolutionResult>` — *Unverified: no doc comment*
<a id="member-mergecrossagent"></a>
- `mergeCrossAgent(memoryNames: string[], targetAgentId: string, options?: { resolveConflicts?: boolean; conflictStrategy?: ConflictStrategy; }): Promise<AgentEntity | undefined>` — *Unverified: no doc comment*
<a id="member-checkpointsession"></a>
- `checkpointSession(sessionId: string, name?: string): Promise<SessionCheckpointData>` — *Unverified: no doc comment*
<a id="member-restoresession"></a>
- `restoreSession(checkpointId: string): Promise<void>` — *Unverified: no doc comment*
<a id="member-sleepsession"></a>
- `sleepSession(sessionId: string): Promise<string>` — *Unverified: no doc comment*
<a id="member-wakesession"></a>
- `wakeSession(sessionId: string, checkpointId?: string): Promise<void>` — *Unverified: no doc comment*
<a id="member-setsummarizationprovider"></a>
- `setSummarizationProvider(provider: ISummarizationProvider): void` — *Unverified: no doc comment*
<a id="member-getconfig"></a>
- `getConfig(): AgentMemoryConfig` — *Unverified: no doc comment*
<a id="member-createroleawaresalienceengine"></a>
- `createRoleAwareSalienceEngine(agentId: string): SalienceEngine` — Create a SalienceEngine tuned to the registered agent's role profile. Looks up the agent's roleProfile (attached at registration time by MultiAgentMemoryManager) and merges its salience weight overrides on top of the global configuration. Falls back to the 'default' profile when the agent is unknown.
<a id="member-createroleawarecontextwindowmanager"></a>
- `createRoleAwareContextWindowManager(agentId: string): ContextWindowManager` — Create a ContextWindowManager tuned to the registered agent's role profile. Uses a role-aware SalienceEngine (see createRoleAwareSalienceEngine) and applies the role's context budget percentages for working / episodic / semantic memory split.
<a id="member-startdreaming"></a>
- `startDreaming(config?: DreamEngineConfig): void` — Start the DreamEngine periodic maintenance timer.
<a id="member-stopdreaming"></a>
- `stopDreaming(): void` — Stop the DreamEngine periodic timer.
<a id="member-rundreamcycle"></a>
- `runDreamCycle(): Promise<DreamCycleResult>` — Run one dream cycle immediately, without affecting the timer.
<a id="member-writediary"></a>
- `writeDiary(agentId: string, entry: string, options?: { topic?: string; tags?: string[]; }): Promise<void>` — Write a timestamped diary entry for a specialist agent. Stored as an observation on entity 'diary-{agentId}'.
<a id="member-readdiary"></a>
- `readDiary(agentId: string, options?: { lastN?: number; topic?: string; }): Promise<string[]>` — Read recent diary entries for a specialist agent. Returns entries in reverse chronological order.
<a id="member-whenidle"></a>
- `whenIdle(): Promise<void>` — Wait until every fire-and-forget write this manager started has settled (`recordAccess`, `registerAgent` and the session-end dream cycle). Call it after `stop()` before the storage file or its folder is removed.
<a id="member-hasbackgroundwork"></a>
- `hasBackgroundWork(): boolean` — True while a fire-and-forget write of this manager is pending, or its decay scheduler or dream engine runs.
<a id="member-stop"></a>
- `stop(): void` — *Unverified: no doc comment*

## See Also

[`CreateMemoryOptions`](CreateMemoryOptions.md) · [`RetrieveContextOptions`](RetrieveContextOptions.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/AgentMemoryManager.ts#L95`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/AgentMemoryManager.ts#L95)

<!-- END GENERATED -->
