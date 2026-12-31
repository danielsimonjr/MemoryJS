[MemoryJS Reference](../../index.md) / [utils](index.md) / customSync

# customSync

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/validators.ts:396`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/validators.ts#L396)

**Usage**

```ts
customSync(field, validator, message)
```

Synchronous custom validator.

## Import

```ts
import { customSync } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function customSync(field: string, validator: (value: unknown, entity: Entity) => boolean, message: string): EntityValidationRule
```

## See Also

[`all`](all.md) · [`asWarning`](asWarning.md) · [`custom`](custom.md) · [`email`](email.md) · [`isoDate`](isoDate.md) · [`max`](max.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/validators.ts#L396`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/validators.ts#L396)

<!-- END GENERATED -->
