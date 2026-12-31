[MemoryJS Reference](../../index.md) / [agent](index.md) / PGPolicy

# PGPolicy

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/ProceduralGraphManager.ts:87`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphManager.ts#L87)

**Usage**

```ts
interface PGPolicy
```

Access and audit hooks for ProceduralGraphManager.

## Import

```ts
import type { PGPolicy } from '@danielsimonjr/memoryjs';
```

## Details

- A missing `can*` hook allows the operation. A hook that returns false denies it. `audit` receives an event after each successful mutation.

### TypeScript signatures

```ts
interface PGPolicy
```

## Public Members

<a id="member-canread"></a>
- `canRead?(graphId: string): boolean | Promise<boolean>` — *Unverified: no doc comment*
<a id="member-canwrite"></a>
- `canWrite?(graphId: string): boolean | Promise<boolean>` — *Unverified: no doc comment*
<a id="member-canevolve"></a>
- `canEvolve?(graphId: string): boolean | Promise<boolean>` — *Unverified: no doc comment*
<a id="member-audit"></a>
- `audit?(event: { op: string; graphId: string; revisionId?: string; at: string; }): void | Promise<void>` — *Unverified: no doc comment*

## See Also

[`PGGraphStats`](PGGraphStats.md) · [`ProceduralGraphManager`](ProceduralGraphManager.md) · [`ProceduralGraphManagerConfig`](ProceduralGraphManagerConfig.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/ProceduralGraphManager.ts#L87`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphManager.ts#L87)

<!-- END GENERATED -->
