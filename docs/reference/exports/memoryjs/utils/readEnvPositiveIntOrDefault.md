[MemoryJS Reference](../../index.md) / [utils](index.md) / readEnvPositiveIntOrDefault

# readEnvPositiveIntOrDefault

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/envConfig.ts:184`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/envConfig.ts#L184)

**Usage**

```ts
readEnvPositiveIntOrDefault(name, defaultValue)
```

Lenient `parseInt` for a value that must be at least 1. `'10abc'` -> 10, `'0'`, `'-5'`, `'abc'`, and unset fall back to `defaultValue`.

## Import

```ts
import { readEnvPositiveIntOrDefault } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function readEnvPositiveIntOrDefault(name: string, defaultValue: number): number
```

## See Also

[`EnvNumberBounds`](EnvNumberBounds.md) · [`EnvStrictIntBounds`](EnvStrictIntBounds.md) · [`MAX_SEGMENT_COUNT`](MAX_SEGMENT_COUNT.md) · [`parseSegmentCount`](parseSegmentCount.md) · [`parseStrictDecimalInt`](parseStrictDecimalInt.md) · [`readEnvLooseFlag`](readEnvLooseFlag.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/envConfig.ts#L184`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/envConfig.ts#L184)

<!-- END GENERATED -->
