[MemoryJS Reference](../../index.md) / [utils](index.md) / readEnvStrictFlag

# readEnvStrictFlag

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/envConfig.ts:56`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/envConfig.ts#L56)

**Usage**

```ts
readEnvStrictFlag(name)
```

Strict flag: enabled only when the variable is exactly `'true'`. Unset, empty, `'TRUE'`, `'1'`, and `'yes'` all read as disabled.

## Import

```ts
import { readEnvStrictFlag } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function readEnvStrictFlag(name: string): boolean
```

## See Also

[`EnvNumberBounds`](EnvNumberBounds.md) · [`EnvStrictIntBounds`](EnvStrictIntBounds.md) · [`MAX_SEGMENT_COUNT`](MAX_SEGMENT_COUNT.md) · [`parseSegmentCount`](parseSegmentCount.md) · [`parseStrictDecimalInt`](parseStrictDecimalInt.md) · [`readEnvLooseFlag`](readEnvLooseFlag.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/envConfig.ts#L56`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/envConfig.ts#L56)

<!-- END GENERATED -->
