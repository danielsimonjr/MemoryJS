[MemoryJS Reference](../../index.md) / [utils](index.md) / readEnvNumber

# readEnvNumber

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/envConfig.ts:79`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/envConfig.ts#L79)

**Usage**

```ts
readEnvNumber(name, defaultValue, bounds)
```

Read a finite number with optional bounds. Unset or blank values return `defaultValue` silently. Malformed, non-finite, or out-of-bounds values log a warning and return `defaultValue`.

## Import

```ts
import { readEnvNumber } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function readEnvNumber(name: string, defaultValue: number, bounds?: EnvNumberBounds): number
```

## See Also

[`EnvNumberBounds`](EnvNumberBounds.md) · [`EnvStrictIntBounds`](EnvStrictIntBounds.md) · [`MAX_SEGMENT_COUNT`](MAX_SEGMENT_COUNT.md) · [`parseSegmentCount`](parseSegmentCount.md) · [`parseStrictDecimalInt`](parseStrictDecimalInt.md) · [`readEnvLooseFlag`](readEnvLooseFlag.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/envConfig.ts#L79`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/envConfig.ts#L79)

<!-- END GENERATED -->
