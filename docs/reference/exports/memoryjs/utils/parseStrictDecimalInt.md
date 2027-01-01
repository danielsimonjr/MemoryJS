[MemoryJS Reference](../../index.md) / [utils](index.md) / parseStrictDecimalInt

# parseStrictDecimalInt

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/envConfig.ts:132`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/envConfig.ts#L132)

**Usage**

```ts
parseStrictDecimalInt(raw, bounds?)
```

Parse a raw string as a strict decimal integer with optional inclusive bounds. Returns `undefined` for `undefined`, `''`, any non-matching literal, or an out-of-bounds value. Never throws and never logs.

## Import

```ts
import { parseStrictDecimalInt } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function parseStrictDecimalInt(raw: string | undefined, bounds?: EnvStrictIntBounds): number | undefined
```

## See Also

[`EnvNumberBounds`](EnvNumberBounds.md) · [`EnvStrictIntBounds`](EnvStrictIntBounds.md) · [`MAX_SEGMENT_COUNT`](MAX_SEGMENT_COUNT.md) · [`parseSegmentCount`](parseSegmentCount.md) · [`readEnvLooseFlag`](readEnvLooseFlag.md) · [`readEnvNonNegativeIntOrDefault`](readEnvNonNegativeIntOrDefault.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/envConfig.ts#L132`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/envConfig.ts#L132)

<!-- END GENERATED -->
