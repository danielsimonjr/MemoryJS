[MemoryJS Reference](../../index.md) / [agent](index.md) / decodeProcedure

# decodeProcedure

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/procedural/ProcedureStore.ts:724`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/ProcedureStore.ts#L724)

**Usage**

```ts
decodeProcedure(id, observations)
```

Pure decoder for the legacy JSON-blob observation shape (`[procedure-steps]:` / `[procedure-meta]:` lines).

## Import

```ts
import { decodeProcedure } from '@danielsimonjr/memoryjs';
```

## Details

- **Deprecated:** Legacy decoder — kept for reading pre-decomposition
entities. `ProcedureStore.load()` auto-migrates such entities; new
code should go through `ProcedureStore`.

## TypeScript Signatures

```ts
function decodeProcedure(id: string, observations: string[]): Procedure
```

## See Also

[`migrateLegacyProcedures`](migrateLegacyProcedures.md) · [`PROCEDURE_ENTITY_TYPE`](PROCEDURE_ENTITY_TYPE.md) · [`PROCEDURE_NAME_ENTITY_TYPE`](PROCEDURE_NAME_ENTITY_TYPE.md) · [`ProcedureStore`](ProcedureStore.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/ProcedureStore.ts#L724`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/ProcedureStore.ts#L724)

<!-- END GENERATED -->
