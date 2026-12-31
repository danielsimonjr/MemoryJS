[MemoryJS Reference](../../index.md) / [agent](index.md) / ProceduralGraphManagerConfig

# ProceduralGraphManagerConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/ProceduralGraphManager.ts:58`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/ProceduralGraphManager.ts#L58)

**Usage**

```ts
interface ProceduralGraphManagerConfig
```

Options for {@link ProceduralGraphManager}.

## Import

```ts
import type { ProceduralGraphManagerConfig } from '@danielsimonjr/memoryjs';
```

## Details

- `backing` stores the graphs. Set `ownsBacking` to true to close the backing on dispose. `policy` controls access, and `guidanceProvider` is the default model for sessions.

## TypeScript Signatures

```ts
interface ProceduralGraphManagerConfig
```

## Public Members

<a id="member-backing"></a>
- `backing: IProceduralGraphBacking` — *Unverified: no doc comment*
<a id="member-ownsbacking"></a>
- `ownsBacking: boolean` — *Unverified: no doc comment*
<a id="member-policy"></a>
- `policy?: PGPolicy` — *Unverified: no doc comment*
<a id="member-guidanceprovider"></a>
- `guidanceProvider?: PGCompletionProvider` — *Unverified: no doc comment*
<a id="member-papercompatible"></a>
- `paperCompatible?: boolean` — *Unverified: no doc comment*

## See Also

[`PGGraphStats`](PGGraphStats.md) · [`PGPolicy`](PGPolicy.md) · [`ProceduralGraphManager`](ProceduralGraphManager.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/ProceduralGraphManager.ts#L58`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/graph/ProceduralGraphManager.ts#L58)

<!-- END GENERATED -->
