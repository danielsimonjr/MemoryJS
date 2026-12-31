[MemoryJS Reference](../../index.md) / [utils](index.md) / customSync

# customSync

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/validators.ts:396`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/validators.ts#L396)

**Usage**

```ts
customSync(field, validator, message)
```

Synchronous custom validator.

## Import

```ts
import { customSync } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function customSync(field: string, validator: (value: unknown, entity: Entity) => boolean, message: string): EntityValidationRule
```

## See Also

[`all`](all.md) · [`asWarning`](asWarning.md) · [`custom`](custom.md) · [`email`](email.md) · [`isoDate`](isoDate.md) · [`max`](max.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/validators.ts#L396`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/validators.ts#L396)

<!-- END GENERATED -->
