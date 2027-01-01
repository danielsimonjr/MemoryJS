[MemoryJS Reference](../../index.md) / [utils](index.md) / typeOf

# typeOf

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/validators.ts:349`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/validators.ts#L349)

**Usage**

```ts
typeOf(field, expectedType, message?)
```

Require a field to be of a specific type.

## Import

```ts
import { typeOf } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function typeOf(field: string, expectedType: 'string' | 'number' | 'boolean' | 'object' | 'array', message?: string): EntityValidationRule
```

## See Also

[`all`](all.md) · [`asWarning`](asWarning.md) · [`custom`](custom.md) · [`customSync`](customSync.md) · [`email`](email.md) · [`isoDate`](isoDate.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/validators.ts#L349`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/validators.ts#L349)

<!-- END GENERATED -->
