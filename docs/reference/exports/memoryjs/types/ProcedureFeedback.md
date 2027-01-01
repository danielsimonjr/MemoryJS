[MemoryJS Reference](../../index.md) / [types](index.md) / ProcedureFeedback

# ProcedureFeedback

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/procedure.ts:66`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/procedure.ts#L66)

**Usage**

```ts
interface ProcedureFeedback
```

Caller feedback from a single execution, used by `refineProcedure`.

## Import

```ts
import type { ProcedureFeedback } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ProcedureFeedback
```

## Public Members

<a id="member-succeeded"></a>
- `succeeded: boolean` — Whether the run succeeded.
<a id="member-notes"></a>
- `notes?: string` — Optional notes / lesson appended to the procedure observations.
<a id="member-recordedat"></a>
- `recordedAt?: string` — ISO 8601; defaults to current time.

## See Also

[`Procedure`](Procedure.md) · [`ProcedureMatch`](ProcedureMatch.md) · [`ProcedureStep`](ProcedureStep.md) · [`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/procedure.ts#L66`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/procedure.ts#L66)

<!-- END GENERATED -->
