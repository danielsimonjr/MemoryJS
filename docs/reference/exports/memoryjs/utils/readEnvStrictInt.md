[MemoryJS Reference](../../index.md) / [utils](index.md) / readEnvStrictInt

# readEnvStrictInt

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/envConfig.ts:150`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/envConfig.ts#L150)

**Usage**

```ts
readEnvStrictInt(name, bounds?)
```

Read an environment variable as a strict decimal integer. See parseStrictDecimalInt for the accepted grammar.

## Import

```ts
import { readEnvStrictInt } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function readEnvStrictInt(name: string, bounds?: EnvStrictIntBounds): number | undefined
```

## See Also

[`EnvNumberBounds`](EnvNumberBounds.md) · [`EnvStrictIntBounds`](EnvStrictIntBounds.md) · [`MAX_SEGMENT_COUNT`](MAX_SEGMENT_COUNT.md) · [`parseSegmentCount`](parseSegmentCount.md) · [`parseStrictDecimalInt`](parseStrictDecimalInt.md) · [`readEnvLooseFlag`](readEnvLooseFlag.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/envConfig.ts#L150`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/envConfig.ts#L150)

<!-- END GENERATED -->
