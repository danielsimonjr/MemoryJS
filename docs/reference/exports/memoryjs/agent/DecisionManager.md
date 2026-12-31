[MemoryJS Reference](../../index.md) / [agent](index.md) / DecisionManager

# DecisionManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/DecisionManager.ts:98`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/DecisionManager.ts#L98)

**Usage**

```ts
new DecisionManager(storage, entityManager)
```

Stores decision records and moves them through the proposed, accepted, rejected and superseded states.

## Import

```ts
import { DecisionManager } from '@danielsimonjr/memoryjs';
```

## Details

- Mutations use optimistic concurrency through `EntityManager.updateEntity`. An illegal transition returns a discriminated result and does not throw.

## TypeScript Signatures

```ts
class DecisionManager
new DecisionManager(storage: IGraphStorage, entityManager: EntityManager): DecisionManager
```

## Public Members

<a id="member-static-parseadrmarkdown"></a>
- `static parseAdrMarkdown(text: string): DecisionInput | null` — Parse a hand-written or previously-exported ADR into a `DecisionInput` shape. Returns `null` when the required `## Context` and `## Decision` sections are missing or empty — callers should branch on null rather than catch.  Static so callers can parse without instantiating a manager. Status / supersedes-link in the markdown are informational only; imports flow through `propose()` and start as `'proposed'`.
<a id="member-propose"></a>
- `propose(input: DecisionInput, options?: DecisionEntityOptions): Promise<DecisionRecord>` — Register a new proposed decision. Validates non-empty `context` and `decision`. Default `importance` is 8 (decisions are high-importance by nature; one step above `FailureRecord`'s 7).
<a id="member-get"></a>
- `get(id: DecisionId | string): DecisionRecord | undefined` — Sync lookup by id.  On a storage that cannot load synchronously (JSONL segment mode, a file read by mmap) and has not loaded yet, this method throws `StorageNotLoadedError`: call `await storage.ensureLoaded()` first.
<a id="member-list"></a>
- `list(options?: ListDecisionsOptions): Promise<DecisionRecord[]>` — All decisions, optionally filtered.
<a id="member-findbycontext"></a>
- `findByContext(query: string): Promise<DecisionRecord[]>` — Substring search across `context`, `decision`, and `consequences`. Conservative for v1 — semantic / embedding search comes later if usage data motivates it.
<a id="member-getchain"></a>
- `getChain(id: DecisionId | string): Promise<DecisionRecord[]>` — Walk the `supersedes` link backward from the supplied id to the original proposal. Returns the chain ordered oldest-first; the supplied id is the last element. Single-element chain when the decision has no predecessor.
<a id="member-accept"></a>
- `accept(id: DecisionId | string): Promise<AcceptDecisionResult>` — *Unverified: no doc comment*
<a id="member-reject"></a>
- `reject(id: DecisionId | string, reason: string): Promise<RejectDecisionResult>` — *Unverified: no doc comment*
<a id="member-supersede"></a>
- `supersede(id: DecisionId | string, by: DecisionId): Promise<SupersedeDecisionResult>` — *Unverified: no doc comment*
<a id="member-exportasadrmarkdown"></a>
- `exportAsAdrMarkdown(id: DecisionId | string): string` — Render a stored decision as ADR-format markdown. Pure function; synchronous via the storage name-index.

## See Also

[`AcceptDecisionResult`](AcceptDecisionResult.md) · [`DecisionEntityOptions`](DecisionEntityOptions.md) · [`DecisionInput`](DecisionInput.md) · [`ListDecisionsOptions`](ListDecisionsOptions.md) · [`RejectDecisionResult`](RejectDecisionResult.md) · [`SupersedeDecisionResult`](SupersedeDecisionResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/DecisionManager.ts#L98`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/DecisionManager.ts#L98)

<!-- END GENERATED -->
