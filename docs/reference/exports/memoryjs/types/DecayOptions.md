[MemoryJS Reference](../../index.md) / [types](index.md) / DecayOptions

# DecayOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:935`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L935)

**Usage**

```ts
interface DecayOptions
```

Options for decay operations.

## Import

```ts
import type { DecayOptions } from '@danielsimonjr/memoryjs';
```

## Details

- halfLifeHours must be positive
- minImportance should be in range [0, 10]

### TypeScript signatures

```ts
interface DecayOptions
```

## Public Members

<a id="member-halflifehours"></a>
- `halfLifeHours?: number` — Override half-life in hours (must be > 0)
<a id="member-importancemodulation"></a>
- `importanceModulation?: boolean` — Enable importance-based half-life modulation
<a id="member-accessmodulation"></a>
- `accessModulation?: boolean` — Enable access frequency-based modulation
<a id="member-minimportance"></a>
- `minImportance?: number` — Minimum importance floor (0-10)
<a id="member-dryrun"></a>
- `dryRun?: boolean` — Dry run - calculate but don't persist

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L935`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L935)

<!-- END GENERATED -->
