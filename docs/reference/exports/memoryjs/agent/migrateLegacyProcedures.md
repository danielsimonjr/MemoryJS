[MemoryJS Reference](../../index.md) / [agent](index.md) / migrateLegacyProcedures

# migrateLegacyProcedures

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/procedural/ProcedureStore.ts:529`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/ProcedureStore.ts#L529)

**Usage**

```ts
migrateLegacyProcedures(entityManager, relationManager)
```

Scan every `entityType: 'procedure'` entity and migrate any that still use the legacy JSON-blob encoding to the decomposed graph shape.

## Import

```ts
import { migrateLegacyProcedures } from '@danielsimonjr/memoryjs';
```

## Details

- **Returns:** Number of procedures migrated.

## TypeScript Signatures

```ts
function migrateLegacyProcedures(entityManager: EntityManager, relationManager: RelationManager): Promise<number>
```

## See Also

[`decodeProcedure`](decodeProcedure.md) · [`PROCEDURE_ENTITY_TYPE`](PROCEDURE_ENTITY_TYPE.md) · [`PROCEDURE_NAME_ENTITY_TYPE`](PROCEDURE_NAME_ENTITY_TYPE.md) · [`ProcedureStore`](ProcedureStore.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/ProcedureStore.ts#L529`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/ProcedureStore.ts#L529)

<!-- END GENERATED -->
