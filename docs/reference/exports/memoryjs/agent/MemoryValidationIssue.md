[MemoryJS Reference](../../index.md) / [agent](index.md) / MemoryValidationIssue

# MemoryValidationIssue

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/MemoryValidator.ts:31`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/MemoryValidator.ts#L31)

**Usage**

```ts
interface MemoryValidationIssue
```

Per-issue annotation produced by `validateConsistency` / `validateTemporalOrder`. Named `MemoryValidationIssue` to avoid collision with the existing `ValidationIssue` re-exported under `src/types/`.

## Import

```ts
import type { MemoryValidationIssue } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface MemoryValidationIssue
```

## Public Members

<a id="member-kind"></a>
- `kind: "duplicate-observation" | "low-confidence" | "semantic-contradiction" | "temporal-disorder"` — Stable kind identifier — useful for filtering in higher layers.
<a id="member-message"></a>
- `message: string` — Human-readable description (no localization yet).
<a id="member-observation"></a>
- `observation?: string` — Optional pointer to the offending observation (when applicable).

## See Also

[`MemoryContradiction`](MemoryContradiction.md) · [`MemoryValidationResult`](MemoryValidationResult.md) · [`MemoryValidator`](MemoryValidator.md) · [`MemoryValidatorConfig`](MemoryValidatorConfig.md) · [`MemoryValidatorContradiction`](MemoryValidatorContradiction.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/MemoryValidator.ts#L31`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/MemoryValidator.ts#L31)

<!-- END GENERATED -->
