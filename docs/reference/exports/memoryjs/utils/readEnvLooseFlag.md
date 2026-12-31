[MemoryJS Reference](../../index.md) / [utils](index.md) / readEnvLooseFlag

# readEnvLooseFlag

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/envConfig.ts:66`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/envConfig.ts#L66)

**Usage**

```ts
readEnvLooseFlag(name, defaultValue)
```

Loose flag: enabled when the variable equals `'true'` ignoring case. Returns `defaultValue` when the variable is unset.

## Import

```ts
import { readEnvLooseFlag } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function readEnvLooseFlag(name: string, defaultValue: boolean): boolean
```

## See Also

[`EnvNumberBounds`](EnvNumberBounds.md) · [`EnvStrictIntBounds`](EnvStrictIntBounds.md) · [`MAX_SEGMENT_COUNT`](MAX_SEGMENT_COUNT.md) · [`parseSegmentCount`](parseSegmentCount.md) · [`parseStrictDecimalInt`](parseStrictDecimalInt.md) · [`readEnvNonNegativeIntOrDefault`](readEnvNonNegativeIntOrDefault.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/envConfig.ts#L66`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/envConfig.ts#L66)

<!-- END GENERATED -->
