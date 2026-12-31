[MemoryJS Reference](../../index.md) / [agent](index.md) / DreamEngineCallbacks

# DreamEngineCallbacks

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/DreamEngine.ts:55`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DreamEngine.ts#L55)

**Usage**

```ts
interface DreamEngineCallbacks
```

Callbacks fired at key lifecycle moments.

## Import

```ts
import type { DreamEngineCallbacks } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface DreamEngineCallbacks
```

## Public Members

<a id="member-oncyclecomplete"></a>
- `onCycleComplete?: ((result: DreamCycleResult) => void)` — Called when a full dream cycle completes successfully.
<a id="member-onerror"></a>
- `onError?: ((error: Error, context: string) => void)` — Called when a phase or cycle throws an unhandled error.

## See Also

[`DreamCycleResult`](DreamCycleResult.md) · [`DreamEngine`](DreamEngine.md) · [`DreamEngineConfig`](DreamEngineConfig.md) · [`DreamPhaseConfig`](DreamPhaseConfig.md) · [`DreamPhaseResult`](DreamPhaseResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/DreamEngine.ts#L55`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DreamEngine.ts#L55)

<!-- END GENERATED -->
