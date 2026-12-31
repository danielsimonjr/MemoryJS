[MemoryJS Reference](../../index.md) / [utils](index.md) / SchemaValidator

# SchemaValidator

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/utils/SchemaValidator.ts:99`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/SchemaValidator.ts#L99)

**Usage**

```ts
new SchemaValidator()
```

Validates entities against JSON Schemas. Requires ajv to be installed as optional peer dependency.

## Import

```ts
import { SchemaValidator } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class SchemaValidator
new SchemaValidator(): SchemaValidator
```

## Public Members

<a id="member-initialize"></a>
- `initialize(): Promise<boolean>` — Initialize the validator by loading ajv dynamically. Call this before using validate() if you want schema validation.
<a id="member-isavailable"></a>
- `isAvailable(): boolean` — Check if schema validation is available.
<a id="member-isinitialized"></a>
- `isInitialized(): boolean` — Check if initialized.
<a id="member-registerschema"></a>
- `registerSchema(entityType: string, schema: JsonSchema): void` — Register a schema for an entity type.
<a id="member-unregisterschema"></a>
- `unregisterSchema(entityType: string): void` — Unregister a schema.
<a id="member-validate"></a>
- `validate(entity: Entity): EntityValidationResult` — Validate an entity against its type's schema.
<a id="member-validateall"></a>
- `validateAll(entities: Entity[]): Map<string, EntityValidationResult>` — Validate multiple entities.
<a id="member-getschema"></a>
- `getSchema(entityType: string): JsonSchema | undefined` — Get registered schema for entity type.
<a id="member-getregisteredtypes"></a>
- `getRegisteredTypes(): string[]` — Get all registered entity types.
<a id="member-hasschema"></a>
- `hasSchema(entityType: string): boolean` — Check if a schema is registered for an entity type.

## Examples

**In[1]:=**
```ts
const validator = new SchemaValidator();
await validator.initialize(); // Load ajv dynamically

validator.registerSchema('person', {
  type: 'object',
  required: ['name', 'entityType'],
  properties: {
    name: { type: 'string', minLength: 1 },
    entityType: { type: 'string', enum: ['person'] },
  },
});

const result = validator.validate(entity);
```
*Not executed during generation.*

## See Also

[`JsonSchema`](JsonSchema.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`addToSetBucket`](addToSetBucket.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/SchemaValidator.ts#L99`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/SchemaValidator.ts#L99)

<!-- END GENERATED -->
