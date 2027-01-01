[MemoryJS Reference](../../index.md) / [utils](index.md) / EnvNumberBounds

# EnvNumberBounds

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/envConfig.ts:26`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/envConfig.ts#L26)

**Usage**

```ts
interface EnvNumberBounds
```

Bounds accepted by readEnvNumber.

## Import

```ts
import type { EnvNumberBounds } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface EnvNumberBounds
```

## Public Members

<a id="member-integer"></a>
- `integer?: boolean` — Reject non-integers (logged, falls back to the default).
<a id="member-min"></a>
- `min?: number` — Inclusive lower bound.
<a id="member-max"></a>
- `max?: number` — Inclusive upper bound.

## See Also

[`EnvStrictIntBounds`](EnvStrictIntBounds.md) · [`MAX_SEGMENT_COUNT`](MAX_SEGMENT_COUNT.md) · [`parseSegmentCount`](parseSegmentCount.md) · [`parseStrictDecimalInt`](parseStrictDecimalInt.md) · [`readEnvLooseFlag`](readEnvLooseFlag.md) · [`readEnvNonNegativeIntOrDefault`](readEnvNonNegativeIntOrDefault.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/envConfig.ts#L26`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/envConfig.ts#L26)

<!-- END GENERATED -->
