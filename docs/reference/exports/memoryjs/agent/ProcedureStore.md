[MemoryJS Reference](../../index.md) / [agent](index.md) / ProcedureStore

# ProcedureStore

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/procedural/ProcedureStore.ts:157`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/ProcedureStore.ts#L157)

**Usage**

```ts
new ProcedureStore(entityManager, relationManager)
```

Saves and loads procedures as graph entities and relations.

## Import

```ts
import { ProcedureStore } from '@danielsimonjr/memoryjs';
```

## Details

- The procedure, each step and each fallback become separate entities, so search and traversal can reach procedure content.

## TypeScript Signatures

```ts
class ProcedureStore
new ProcedureStore(entityManager: EntityManager, relationManager: RelationManager): ProcedureStore
```

## Public Members

<a id="member-save"></a>
- `save(procedure: Procedure): Promise<void>` — Persist a procedure (upsert). The entity name = `procedure.id`; each step (and recursive fallback) becomes its own `procedure-step` entity linked via `has_step` / `precedes` / `has_fallback` relations. When a procedure with the same id exists, `procedure` replaces it through `update`: description, triggers, scalars and the whole step graph are the new ones, and no old step remains. Step `order` values are assumed unique within a procedure (they name the step entities).  The whole new graph is validated before any write, so a rejected procedure leaves the stored one unchanged. A later write failure writes the old procedure entity and step graph back. Saves and updates of one id run one at a time (per `EntityManager`), so parallel saves never mix steps.
<a id="member-load"></a>
- `load(id: string): Promise<Procedure | undefined>` — Load a procedure by id, or undefined if not found. Tolerant of partial encodings — steps default to `[]`, scalars to zero.  **Side effect (auto-migration):** when the entity still uses the legacy JSON-blob encoding (`[procedure-steps]:` observation), it is decoded with the legacy decoder and then rewritten in place to the decomposed graph shape (step entities + relations) before returning.
<a id="member-update"></a>
- `update(procedure: Procedure): Promise<void>` — Replace an existing procedure's steps + metadata. Deletes the procedure's current step entities (cascading their relations — see `EntityManager.deleteEntities`) and recreates the step graph from `procedure.steps`. Throws if the entity doesn't exist. Validation, restore on failure and per-id ordering are the same as in `save`.
<a id="member-delete"></a>
- `delete(id: string): Promise<boolean>` — Delete a procedure with its steps, fallbacks, name companion and all their relations. Returns false when no procedure has this id.

## See Also

[`decodeProcedure`](decodeProcedure.md) · [`migrateLegacyProcedures`](migrateLegacyProcedures.md) · [`PROCEDURE_ENTITY_TYPE`](PROCEDURE_ENTITY_TYPE.md) · [`PROCEDURE_NAME_ENTITY_TYPE`](PROCEDURE_NAME_ENTITY_TYPE.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/ProcedureStore.ts#L157`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/procedural/ProcedureStore.ts#L157)

<!-- END GENERATED -->
