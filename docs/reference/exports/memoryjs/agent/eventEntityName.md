[MemoryJS Reference](../../index.md) / [agent](index.md) / eventEntityName

# eventEntityName

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/events/EventManager.ts:94`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/events/EventManager.ts#L94)

**Usage**

```ts
eventEntityName(action, shortId)
```

Build an event entity name from the naming convention `event-<action>-<shortId>`. Sanitizes `action` the same way `ArtifactManager` sanitizes tool names (alphanumerics + hyphens, lowercased) so the name is safe as a JSONL key / URL segment.

## Import

```ts
import { eventEntityName } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function eventEntityName(action: string, shortId: string): string
```

## See Also

[`ACTOR_OF_RELATION`](ACTOR_OF_RELATION.md) · [`EVENT_ENTITY_TYPE`](EVENT_ENTITY_TYPE.md) · [`EVENT_STUB_ENTITY_TYPE`](EVENT_STUB_ENTITY_TYPE.md) · [`EVENT_TAG`](EVENT_TAG.md) · [`EventManager`](EventManager.md) · [`EventManagerConfig`](EventManagerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/events/EventManager.ts#L94`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/events/EventManager.ts#L94)

<!-- END GENERATED -->
