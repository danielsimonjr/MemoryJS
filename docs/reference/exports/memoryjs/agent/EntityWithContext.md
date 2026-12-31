[MemoryJS Reference](../../index.md) / [agent](index.md) / EntityWithContext

# EntityWithContext

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/SessionQueryBuilder.ts:32`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SessionQueryBuilder.ts#L32)

**Usage**

```ts
interface EntityWithContext
```

Entity result with optional session context.

## Import

```ts
import type { EntityWithContext } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface EntityWithContext
```

## Public Members

<a id="member-entity"></a>
- `entity: AgentEntity` — *Unverified: no doc comment*
<a id="member-session"></a>
- `session?: SessionEntity` — *Unverified: no doc comment*
<a id="member-relatedsessions"></a>
- `relatedSessions?: SessionEntity[]` — *Unverified: no doc comment*

## See Also

[`SearchFunction`](SearchFunction.md) · [`SessionQueryBuilder`](SessionQueryBuilder.md) · [`SessionSearchOptions`](SessionSearchOptions.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/SessionQueryBuilder.ts#L32`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/SessionQueryBuilder.ts#L32)

<!-- END GENERATED -->
