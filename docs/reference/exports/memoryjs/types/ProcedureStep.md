[MemoryJS Reference](../../index.md) / [types](index.md) / ProcedureStep

# ProcedureStep

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/procedure.ts:21`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/procedure.ts#L21)

**Usage**

```ts
interface ProcedureStep
```

Atomic step in a procedure. Steps are ordered by `order` (1-indexed) and may carry parameters consumed by the executor.

## Import

```ts
import type { ProcedureStep } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ProcedureStep
```

## Public Members

<a id="member-order"></a>
- `order: number` — 1-indexed step order.
<a id="member-action"></a>
- `action: string` — Caller-meaningful action identifier (e.g. `"http.get"`, `"db.commit"`).
<a id="member-parameters"></a>
- `parameters: Record<string, string>` — Parameter map; values are caller-defined strings.
<a id="member-fallback"></a>
- `fallback?: ProcedureStep` — Optional fallback step to run if `action` fails (recursive).
<a id="member-timeout"></a>
- `timeout?: number` — Maximum step duration in ms. Caller-enforced.

## See Also

[`Procedure`](Procedure.md) · [`ProcedureFeedback`](ProcedureFeedback.md) · [`ProcedureMatch`](ProcedureMatch.md) · [`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/procedure.ts#L21`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/procedure.ts#L21)

<!-- END GENERATED -->
