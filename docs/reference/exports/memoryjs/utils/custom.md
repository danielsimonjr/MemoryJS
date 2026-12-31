[MemoryJS Reference](../../index.md) / [utils](index.md) / custom

# custom

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/validators.ts:375`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/validators.ts#L375)

**Usage**

```ts
custom(field, validator, message)
```

Custom validator with user-provided function.

## Import

```ts
import { custom } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function custom(field: string, validator: (value: unknown, entity: Entity) => boolean | Promise<boolean>, message: string): EntityValidationRule
```

## See Also

[`all`](all.md) · [`asWarning`](asWarning.md) · [`customSync`](customSync.md) · [`email`](email.md) · [`isoDate`](isoDate.md) · [`max`](max.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/validators.ts#L375`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/validators.ts#L375)

<!-- END GENERATED -->
