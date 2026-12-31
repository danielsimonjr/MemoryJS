[MemoryJS Reference](../../index.md) / [utils](index.md) / oneOf

# oneOf

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/validators.ts:254`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/validators.ts#L254)

**Usage**

```ts
oneOf(field, values, message)
```

Require a field to be one of specified values.

## Import

```ts
import { oneOf } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function oneOf<T>(field: string, values: T[], message?: string): EntityValidationRule
```

## See Also

[`all`](all.md) · [`asWarning`](asWarning.md) · [`custom`](custom.md) · [`customSync`](customSync.md) · [`email`](email.md) · [`isoDate`](isoDate.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/validators.ts#L254`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/validators.ts#L254)

<!-- END GENERATED -->
