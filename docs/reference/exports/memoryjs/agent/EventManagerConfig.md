[MemoryJS Reference](../../index.md) / [agent](index.md) / EventManagerConfig

# EventManagerConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/events/EventManager.ts:104`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/events/EventManager.ts#L104)

**Usage**

```ts
interface EventManagerConfig
```

Options for `EventManager`.

## Import

```ts
import type { EventManagerConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface EventManagerConfig
```

## Public Members

<a id="member-autocreateendpoints"></a>
- `autoCreateEndpoints?: boolean` — When true (default), endpoint entities (actor/target/context/ participants) that don't exist yet are auto-created as `entityType: 'concept'` stubs. When false, `recordEvent` throws (before writing anything) if any endpoint is missing.

## See Also

[`ACTOR_OF_RELATION`](ACTOR_OF_RELATION.md) · [`EVENT_ENTITY_TYPE`](EVENT_ENTITY_TYPE.md) · [`EVENT_STUB_ENTITY_TYPE`](EVENT_STUB_ENTITY_TYPE.md) · [`EVENT_TAG`](EVENT_TAG.md) · [`eventEntityName`](eventEntityName.md) · [`EventManager`](EventManager.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/events/EventManager.ts#L104`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/events/EventManager.ts#L104)

<!-- END GENERATED -->
