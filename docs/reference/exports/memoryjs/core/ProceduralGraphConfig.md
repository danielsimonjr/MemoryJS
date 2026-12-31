[MemoryJS Reference](../../index.md) / [core](index.md) / ProceduralGraphConfig

# ProceduralGraphConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/core/context/AgentCognitionFacade.ts:58`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/context/AgentCognitionFacade.ts#L58)

**Usage**

```ts
interface ProceduralGraphConfig
```

Config of `createProceduralGraph`: a backing spec (built and owned) or an injected backing (not owned).

## Import

```ts
import type { ProceduralGraphConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ProceduralGraphConfig
```

## Public Members

<a id="member-backing"></a>
- `backing: BackingSpec | IProceduralGraphBacking` — *Unverified: no doc comment*
<a id="member-policy"></a>
- `policy?: PGPolicy` — *Unverified: no doc comment*
<a id="member-guidanceprovider"></a>
- `guidanceProvider?: PGCompletionProvider` — *Unverified: no doc comment*
<a id="member-papercompatible"></a>
- `paperCompatible?: boolean` — *Unverified: no doc comment*

## See Also

[`BatchTransaction`](BatchTransaction.md) · [`canTransition`](canTransition.md) · [`createStorage`](createStorage.md) · [`createStorageFromPath`](createStorageFromPath.md) · [`DEFAULT_ENTITY_STATUS`](DEFAULT_ENTITY_STATUS.md) · [`DeltaCapableStorage`](DeltaCapableStorage.md)

## Reference

- [Public API index](../../../API.md)
- [core category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/core/context/AgentCognitionFacade.ts#L58`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/core/context/AgentCognitionFacade.ts#L58)

<!-- END GENERATED -->
