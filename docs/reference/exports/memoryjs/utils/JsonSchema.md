[MemoryJS Reference](../../index.md) / [utils](index.md) / JsonSchema

# JsonSchema

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/utils/SchemaValidator.ts:17`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/SchemaValidator.ts#L17)

**Usage**

```ts
interface JsonSchema
```

JSON Schema type definition (simplified).

## Import

```ts
import type { JsonSchema } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface JsonSchema
```

## Public Members

<a id="member-index"></a>
- `[key: string]: unknown` — *Unverified: no doc comment*
<a id="member-type"></a>
- `type?: string | string[]` — *Unverified: no doc comment*
<a id="member-properties"></a>
- `properties?: Record<string, JsonSchema>` — *Unverified: no doc comment*
<a id="member-required"></a>
- `required?: string[]` — *Unverified: no doc comment*
<a id="member-additionalproperties"></a>
- `additionalProperties?: boolean` — *Unverified: no doc comment*
<a id="member-minlength"></a>
- `minLength?: number` — *Unverified: no doc comment*
<a id="member-maxlength"></a>
- `maxLength?: number` — *Unverified: no doc comment*
<a id="member-minimum"></a>
- `minimum?: number` — *Unverified: no doc comment*
<a id="member-maximum"></a>
- `maximum?: number` — *Unverified: no doc comment*
<a id="member-pattern"></a>
- `pattern?: string` — *Unverified: no doc comment*
<a id="member-enum"></a>
- `enum?: unknown[]` — *Unverified: no doc comment*
<a id="member-items"></a>
- `items?: JsonSchema` — *Unverified: no doc comment*
<a id="member-minitems"></a>
- `minItems?: number` — *Unverified: no doc comment*
<a id="member-maxitems"></a>
- `maxItems?: number` — *Unverified: no doc comment*
<a id="member-format"></a>
- `format?: string` — *Unverified: no doc comment*
<a id="member-default"></a>
- `default?: unknown` — *Unverified: no doc comment*
<a id="member-description"></a>
- `description?: string` — *Unverified: no doc comment*
<a id="member-ref"></a>
- `$ref?: string` — *Unverified: no doc comment*
<a id="member-allof"></a>
- `allOf?: JsonSchema[]` — *Unverified: no doc comment*
<a id="member-anyof"></a>
- `anyOf?: JsonSchema[]` — *Unverified: no doc comment*
<a id="member-oneof"></a>
- `oneOf?: JsonSchema[]` — *Unverified: no doc comment*
<a id="member-not"></a>
- `not?: JsonSchema` — *Unverified: no doc comment*
<a id="member-if"></a>
- `if?: JsonSchema` — *Unverified: no doc comment*
<a id="member-then"></a>
- `then?: JsonSchema` — *Unverified: no doc comment*
<a id="member-else"></a>
- `else?: JsonSchema` — *Unverified: no doc comment*

## See Also

[`SchemaValidator`](SchemaValidator.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`addToSetBucket`](addToSetBucket.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/SchemaValidator.ts#L17`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/SchemaValidator.ts#L17)

<!-- END GENERATED -->
