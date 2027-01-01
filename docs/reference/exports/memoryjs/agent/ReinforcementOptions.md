[MemoryJS Reference](../../index.md) / [agent](index.md) / ReinforcementOptions

# ReinforcementOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/DecayEngine.ts:115`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DecayEngine.ts#L115)

**Usage**

```ts
interface ReinforcementOptions
```

Options for reinforcing a memory.

## Import

```ts
import type { ReinforcementOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ReinforcementOptions
```

## Public Members

<a id="member-confirmationboost"></a>
- `confirmationBoost?: number` — Number of confirmations to add (default: 1)
<a id="member-confidenceboost"></a>
- `confidenceBoost?: number` — Amount to boost confidence by (0-1 scale)

## See Also

[`DecayEngine`](DecayEngine.md) · [`DecayEngineConfig`](DecayEngineConfig.md) · [`DecayOperationOptions`](DecayOperationOptions.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/DecayEngine.ts#L115`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DecayEngine.ts#L115)

<!-- END GENERATED -->
