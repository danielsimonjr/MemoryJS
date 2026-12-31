[MemoryJS Reference](../../index.md) / [agent](index.md) / MemoryValidationResult

# MemoryValidationResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/MemoryValidator.ts:45`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/MemoryValidator.ts#L45)

**Usage**

```ts
interface MemoryValidationResult
```

Composite result returned by the `validate*` methods. Distinct from the existing `ContradictionDetector.Contradiction` shape because it spans multiple issue kinds, not just semantic similarity hits. Named `MemoryValidationResult` to avoid collision with the existing `MemoryValidationResult` re-exported under `src/utils/`.

## Import

```ts
import type { MemoryValidationResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface MemoryValidationResult
```

## Public Members

<a id="member-isvalid"></a>
- `isValid: boolean` — *Unverified: no doc comment*
<a id="member-confidence"></a>
- `confidence: number` — Confidence in the validation itself (0-1). Reflects how certain we are about the verdict, separate from the entity's own confidence.
<a id="member-issues"></a>
- `issues: MemoryValidationIssue[]` — *Unverified: no doc comment*
<a id="member-suggestions"></a>
- `suggestions: string[]` — Plain-text follow-up actions a higher-level orchestrator might apply (e.g., "drop observation X", "re-confirm with user").

## See Also

[`MemoryContradiction`](MemoryContradiction.md) · [`MemoryValidationIssue`](MemoryValidationIssue.md) · [`MemoryValidator`](MemoryValidator.md) · [`MemoryValidatorConfig`](MemoryValidatorConfig.md) · [`MemoryValidatorContradiction`](MemoryValidatorContradiction.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/MemoryValidator.ts#L45`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/MemoryValidator.ts#L45)

<!-- END GENERATED -->
