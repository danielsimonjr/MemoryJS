[MemoryJS Reference](../../index.md) / [types](index.md) / PGGuidanceResult

# PGGuidanceResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/types/proceduralGraph.ts:242`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/proceduralGraph.ts#L242)

**Usage**

```ts
type PGGuidanceResult
```

Result of a guidance request.

## Import

```ts
import type { PGGuidanceResult } from '@danielsimonjr/memoryjs';
```

## Details

- The `status` field gives the variant: guidance text, disabled, context budget exceeded, or provider error.

## TypeScript Signatures

```ts
type PGGuidanceResult =
  | {
      status: 'ok';
      mode: 'generative' | 'attributes-only';
      guidance: string;
      localization: PGLocalization;
      usage?: { input: number; output: number; approximate: boolean };
      degraded?: { from: 'generative'; error: string };
    }
  | { status: 'disabled' }
  | { status: 'context-budget-exceeded'; localization: PGLocalization; serializedBytes: number; budgetBytes: number }
  | { status: 'provider-error'; error: string; localization: PGLocalization };
```

## See Also

[`PG_BUILT_IN_RELATIONS`](PG_BUILT_IN_RELATIONS.md) · [`PGBuiltInRelation`](PGBuiltInRelation.md) · [`PGConstructionMode`](PGConstructionMode.md) · [`PGCyclePolicy`](PGCyclePolicy.md) · [`PGDiagnostic`](PGDiagnostic.md) · [`PGEdge`](PGEdge.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/proceduralGraph.ts#L242`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/proceduralGraph.ts#L242)

<!-- END GENERATED -->
