[MemoryJS Reference](../../index.md) / [utils](index.md) / parseSegmentCount

# parseSegmentCount

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/envConfig.ts:163`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/envConfig.ts#L163)

**Usage**

```ts
parseSegmentCount(raw)
```

Resolve a raw `MEMORY_STORAGE_SEGMENT_COUNT` value. Returns the segment count when it is a strict decimal integer in `[2, MAX_SEGMENT_COUNT]`, and `null` otherwise (segment mode stays off). Floats (`3.7`), exponents (`1e3`), hex (`0x10`), leading zeros (`007`), signs, and whitespace fail closed so the misconfiguration is visible.

## Import

```ts
import { parseSegmentCount } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function parseSegmentCount(raw: string | undefined): number | null
```

## See Also

[`EnvNumberBounds`](EnvNumberBounds.md) · [`EnvStrictIntBounds`](EnvStrictIntBounds.md) · [`MAX_SEGMENT_COUNT`](MAX_SEGMENT_COUNT.md) · [`parseStrictDecimalInt`](parseStrictDecimalInt.md) · [`readEnvLooseFlag`](readEnvLooseFlag.md) · [`readEnvNonNegativeIntOrDefault`](readEnvNonNegativeIntOrDefault.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/envConfig.ts#L163`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/envConfig.ts#L163)

<!-- END GENERATED -->
