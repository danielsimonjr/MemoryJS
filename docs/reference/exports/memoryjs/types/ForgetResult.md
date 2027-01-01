[MemoryJS Reference](../../index.md) / [types](index.md) / ForgetResult

# ForgetResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:985`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L985)

**Usage**

```ts
interface ForgetResult
```

Result of forget operation.

## Import

```ts
import type { ForgetResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ForgetResult
```

## Public Members

<a id="member-memoriesforgotten"></a>
- `memoriesForgotten: number` — Number of memories forgotten
<a id="member-forgottennames"></a>
- `forgottenNames: string[]` — Names of forgotten entities
<a id="member-memoriesprotected"></a>
- `memoriesProtected: number` — Memories protected by tags
<a id="member-memoriestooyoung"></a>
- `memoriesTooYoung: number` — Memories too young to forget
<a id="member-dryrun"></a>
- `dryRun: boolean` — Was this a dry run?
<a id="member-deniedbypolicy"></a>
- `deniedByPolicy?: string[]` — Names that the governance policy kept: the sweep did not delete them. Present only when a policy denied one.

## See Also

[`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L985`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/agent-memory.ts#L985)

<!-- END GENERATED -->
