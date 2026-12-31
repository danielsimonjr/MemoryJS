[MemoryJS Reference](../../index.md) / [agent](index.md) / ValidationVerdictResult

# ValidationVerdictResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/RevisionValidator.ts:33`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/RevisionValidator.ts#L33)

**Usage**

```ts
interface ValidationVerdictResult
```

Outcome of validating one revision.

## Import

```ts
import type { ValidationVerdictResult } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface ValidationVerdictResult
```

## Public Members

<a id="member-verdict"></a>
- `verdict: "reject" | "accept"` — `accept` only when `fixed.length > 0` and `regressed.length === 0`.
<a id="member-fixed"></a>
- `fixed: string[]` — Affected tasks that pass on the scratch copy.
<a id="member-regressed"></a>
- `regressed: string[]` — Sampled previously passing tasks that fail on the scratch copy.
<a id="member-unchanged"></a>
- `unchanged: string[]` — Affected tasks still failing plus sampled tasks still passing.
<a id="member-reason"></a>
- `reason?: string` — Why the revision was rejected before any solve, when its ops do not apply.

## See Also

[`decideValidation`](decideValidation.md) · [`planValidation`](planValidation.md) · [`RevisionValidator`](RevisionValidator.md) · [`ValidateOptions`](ValidateOptions.md) · [`ValidationPlan`](ValidationPlan.md) · [`ValidationPlanOptions`](ValidationPlanOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/RevisionValidator.ts#L33`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/RevisionValidator.ts#L33)

<!-- END GENERATED -->
