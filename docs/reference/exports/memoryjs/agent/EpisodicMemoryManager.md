[MemoryJS Reference](../../index.md) / [agent](index.md) / EpisodicMemoryManager

# EpisodicMemoryManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/EpisodicMemoryManager.ts:117`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/EpisodicMemoryManager.ts#L117)

**Usage**

```ts
new EpisodicMemoryManager(storage, config?)
```

Manages episodic memories with temporal and causal structure.

## Import

```ts
import { EpisodicMemoryManager } from '@danielsimonjr/memoryjs';
```

## Details

- Episodic memories represent specific events, conversations, or experiences that have a temporal context. This manager provides:
- Event creation with automatic temporal linking
- Event sequence management (precedes/follows relations)
- Timeline queries for chronological retrieval
- Causal relationship tracking (causes/caused_by)

### TypeScript signatures

```ts
class EpisodicMemoryManager
new EpisodicMemoryManager(storage: IGraphStorage, config?: EpisodicMemoryConfig): EpisodicMemoryManager
```

## Public Members

<a id="member-createepisode"></a>
- `createEpisode(content: string, options?: CreateEpisodeOptions): Promise<AgentEntity>` — Create an episodic memory.
<a id="member-createeventsequence"></a>
- `createEventSequence(contents: string[], options?: Omit<CreateEpisodeOptions, 'previousEventId'>): Promise<AgentEntity[]>` — Create multiple events as a sequence.
<a id="member-linksequence"></a>
- `linkSequence(entityNames: string[]): Promise<void>` — Link multiple events into a sequence.
<a id="member-gettimeline"></a>
- `getTimeline(sessionId: string, options?: TimelineOptions): Promise<AgentEntity[]>` — Get episodic memories for a session as timeline.
<a id="member-iterateforward"></a>
- `iterateForward(sessionId: string): AsyncGenerator<AgentEntity>` — Iterate through timeline forward (oldest to newest).
<a id="member-iteratebackward"></a>
- `iterateBackward(sessionId: string): AsyncGenerator<AgentEntity>` — Iterate through timeline backward (newest to oldest).
<a id="member-getnextevent"></a>
- `getNextEvent(entityName: string): Promise<AgentEntity | undefined>` — Get the next event after the given event.
<a id="member-getpreviousevent"></a>
- `getPreviousEvent(entityName: string): Promise<AgentEntity | undefined>` — Get the previous event before the given event.
<a id="member-addcausallink"></a>
- `addCausalLink(causeEntity: string, effectEntity: string): Promise<void>` — Add causal relationship between events.
<a id="member-getcausalchain"></a>
- `getCausalChain(entityName: string, direction: 'causes' | 'caused_by'): Promise<AgentEntity[]>` — Get causal chain from an event.
<a id="member-getdirectcauses"></a>
- `getDirectCauses(entityName: string): Promise<AgentEntity[]>` — Get direct causes of an event.
<a id="member-getdirecteffects"></a>
- `getDirectEffects(entityName: string): Promise<AgentEntity[]>` — Get direct effects of an event.
<a id="member-getallepisodes"></a>
- `getAllEpisodes(options?: TimelineOptions): Promise<AgentEntity[]>` — Get all episodic memories across all sessions.
<a id="member-getepisodecount"></a>
- `getEpisodeCount(sessionId: string): Promise<number>` — Count episodic memories for a session.

## Examples

**In[1]:=**
```ts
const emm = new EpisodicMemoryManager(storage);

// Create individual events
const event1 = await emm.createEpisode('User asked about hotels');
const event2 = await emm.createEpisode('Found 5 hotels', {
  previousEventId: event1.name,
  sessionId: 'session_123'
});

// Create a sequence of events
const events = await emm.createEventSequence([
  'User logged in',
  'User searched for flights',
  'User booked a flight'
], { sessionId: 'session_123' });

// Query timeline
const timeline = await emm.getTimeline('session_123', { order: 'asc' });

// Track causality
await emm.addCausalLink(event1.name, event2.name);
const chain = await emm.getCausalChain(event1.name, 'causes');
```
*Not executed during generation.*

## See Also

[`CreateEpisodeOptions`](CreateEpisodeOptions.md) · [`EpisodicMemoryConfig`](EpisodicMemoryConfig.md) · [`EpisodicRelations`](EpisodicRelations.md) · [`TimelineOptions`](TimelineOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/EpisodicMemoryManager.ts#L117`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/EpisodicMemoryManager.ts#L117)

<!-- END GENERATED -->
