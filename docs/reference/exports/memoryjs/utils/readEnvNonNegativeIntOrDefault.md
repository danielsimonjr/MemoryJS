[MemoryJS Reference](../../index.md) / [utils](index.md) / readEnvNonNegativeIntOrDefault

# readEnvNonNegativeIntOrDefault

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/envConfig.ts:194`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/envConfig.ts#L194)

**Usage**

```ts
readEnvNonNegativeIntOrDefault(name, defaultValue)
```

Lenient `parseInt` for a value that must be at least 0. `'10abc'` -> 10, `'0'` -> 0, `'-5'`, `'abc'`, and unset fall back to `defaultValue`.

## Import

```ts
import { readEnvNonNegativeIntOrDefault } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function readEnvNonNegativeIntOrDefault(name: string, defaultValue: number): number
```

## See Also

[`EnvNumberBounds`](EnvNumberBounds.md) · [`EnvStrictIntBounds`](EnvStrictIntBounds.md) · [`MAX_SEGMENT_COUNT`](MAX_SEGMENT_COUNT.md) · [`parseSegmentCount`](parseSegmentCount.md) · [`parseStrictDecimalInt`](parseStrictDecimalInt.md) · [`readEnvLooseFlag`](readEnvLooseFlag.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/envConfig.ts#L194`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/envConfig.ts#L194)

<!-- END GENERATED -->
