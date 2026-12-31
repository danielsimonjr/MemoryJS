[MemoryJS Reference](../../index.md) / [agent](index.md) / CreateEpisodeOptions

# CreateEpisodeOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/EpisodicMemoryManager.ts:46`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/EpisodicMemoryManager.ts#L46)

**Usage**

```ts
interface CreateEpisodeOptions
```

Options for creating an episodic memory.

## Import

```ts
import type { CreateEpisodeOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface CreateEpisodeOptions
```

## Public Members

<a id="member-sessionid"></a>
- `sessionId?: string` — Session this episode belongs to
<a id="member-previouseventid"></a>
- `previousEventId?: string` — Previous event in sequence
<a id="member-taskid"></a>
- `taskId?: string` — Task ID
<a id="member-entitytype"></a>
- `entityType?: string` — Entity type (default: 'episode')
<a id="member-importance"></a>
- `importance?: number` — Importance (0-10)
<a id="member-confidence"></a>
- `confidence?: number` — Confidence (0-1)
<a id="member-agentid"></a>
- `agentId?: string` — Agent ID
<a id="member-contenthash"></a>
- `contentHash?: string` — SHA-256 content hash, stored with the episode in the same write (`MemoryEngine` dedup).

## See Also

[`EpisodicMemoryConfig`](EpisodicMemoryConfig.md) · [`EpisodicMemoryManager`](EpisodicMemoryManager.md) · [`EpisodicRelations`](EpisodicRelations.md) · [`TimelineOptions`](TimelineOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/EpisodicMemoryManager.ts#L46`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/EpisodicMemoryManager.ts#L46)

<!-- END GENERATED -->
