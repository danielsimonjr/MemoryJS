[MemoryJS Reference](../../index.md) / [types](index.md) / ForgetOptions

# ForgetOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:955`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L955)

**Usage**

```ts
interface ForgetOptions
```

Options for forgetting weak memories.

## Import

```ts
import type { ForgetOptions } from '@danielsimonjr/memoryjs';
```

## Details

- effectiveImportanceThreshold is required and must be in range [0, 10]
- olderThanHours must be positive if specified

### TypeScript signatures

```ts
interface ForgetOptions
```

## Public Members

<a id="member-effectiveimportancethreshold"></a>
- `effectiveImportanceThreshold: number` — Threshold - forget memories with effective importance below this (required)
<a id="member-olderthanhours"></a>
- `olderThanHours?: number` — Only forget memories older than this many hours
<a id="member-excludetags"></a>
- `excludeTags?: string[]` — Tags that protect memories from forgetting
<a id="member-dryrun"></a>
- `dryRun?: boolean` — Preview mode - calculate but don't delete
<a id="member-archive"></a>
- `archive?: boolean` — Archive instead of hard delete

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L955`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L955)

<!-- END GENERATED -->
