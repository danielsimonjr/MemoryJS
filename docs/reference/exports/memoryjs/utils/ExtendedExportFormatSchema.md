[MemoryJS Reference](../../index.md) / [utils](index.md) / ExtendedExportFormatSchema

# ExtendedExportFormatSchema

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** const · **Entry:** `.` · **Source:** [`src/utils/schemas.ts:609`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L609)

**Usage**

```ts
ExtendedExportFormatSchema
```

Export format validation (includes all output formats).

## Import

```ts
import { ExtendedExportFormatSchema } from '@danielsimonjr/memoryjs';
```

## Details

- Includes the η.5.4 W3C Linked Data formats:
- `turtle`: RDF 1.1 Turtle
- `rdf-xml`: RDF 1.1 XML serialization (uses Statement reification for non-NCName predicates)
- `json-ld`: JSON-LD 1.1 with

### TypeScript signatures

```ts
const ExtendedExportFormatSchema: EnumSchema<readonly ["json", "csv", "graphml", "gexf", "dot", "markdown", "mermaid", "turtle", "rdf-xml", "json-ld"]>
```

## See Also

[`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`ArchiveCriteriaInput`](ArchiveCriteriaInput.md) · [`ArchiveCriteriaSchema`](ArchiveCriteriaSchema.md) · [`BatchCreateEntitiesSchema`](BatchCreateEntitiesSchema.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/schemas.ts#L609`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/schemas.ts#L609)

<!-- END GENERATED -->
