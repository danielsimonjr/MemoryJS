[MemoryJS Reference](../../index.md) / [agent](index.md) / MemoryValidatorConfig

# MemoryValidatorConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/MemoryValidator.ts:71`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/MemoryValidator.ts#L71)

**Usage**

```ts
interface MemoryValidatorConfig
```

Configuration for `MemoryValidator`.

## Import

```ts
import type { MemoryValidatorConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface MemoryValidatorConfig
```

## Public Members

<a id="member-lowconfidencethreshold"></a>
- `lowConfidenceThreshold?: number` — Confidence floor below which `calculateReliability` flags `low-confidence`. Default 0.4.

## See Also

[`MemoryContradiction`](MemoryContradiction.md) · [`MemoryValidationIssue`](MemoryValidationIssue.md) · [`MemoryValidationResult`](MemoryValidationResult.md) · [`MemoryValidator`](MemoryValidator.md) · [`MemoryValidatorContradiction`](MemoryValidatorContradiction.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/MemoryValidator.ts#L71`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/MemoryValidator.ts#L71)

<!-- END GENERATED -->
