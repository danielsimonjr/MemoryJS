[MemoryJS Reference](../../index.md) / [utils](index.md) / readEnvNumberOrUndefined

# readEnvNumberOrUndefined

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/envConfig.ts:118`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/envConfig.ts#L118)

**Usage**

```ts
readEnvNumberOrUndefined(name)
```

Read a finite number, or `undefined` when the variable is unset, empty, or not a finite number. Does not trim and does not log.

## Import

```ts
import { readEnvNumberOrUndefined } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function readEnvNumberOrUndefined(name: string): number | undefined
```

## See Also

[`EnvNumberBounds`](EnvNumberBounds.md) · [`EnvStrictIntBounds`](EnvStrictIntBounds.md) · [`MAX_SEGMENT_COUNT`](MAX_SEGMENT_COUNT.md) · [`parseSegmentCount`](parseSegmentCount.md) · [`parseStrictDecimalInt`](parseStrictDecimalInt.md) · [`readEnvLooseFlag`](readEnvLooseFlag.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/envConfig.ts#L118`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/envConfig.ts#L118)

<!-- END GENERATED -->
