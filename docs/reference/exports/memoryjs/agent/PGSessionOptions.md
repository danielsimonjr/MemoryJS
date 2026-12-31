[MemoryJS Reference](../../index.md) / [agent](index.md) / PGSessionOptions

# PGSessionOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/ProceduralGraphSession.ts:33`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphSession.ts#L33)

**Usage**

```ts
interface PGSessionOptions
```

Session options (feature plan 4.8).

## Import

```ts
import type { PGSessionOptions } from '@danielsimonjr/memoryjs';
```

## Details

- `maxObservationChars` (default 8000) is the one permitted addition to Section 4.8: per-step observation budget (feature plan 8.6). Oversized observations are truncated at `recordStep` with a visible marker, never silently dropped.

### TypeScript signatures

```ts
interface PGSessionOptions
```

## Public Members

<a id="member-taskdescription"></a>
- `taskDescription: string` — *Unverified: no doc comment*
<a id="member-toolcatalog"></a>
- `toolCatalog: readonly string[]` — *Unverified: no doc comment*
<a id="member-hoplimit"></a>
- `hopLimit?: number` — *Unverified: no doc comment*
<a id="member-trajectorywindow"></a>
- `trajectoryWindow?: number` — *Unverified: no doc comment*
<a id="member-guidancemode"></a>
- `guidanceMode?: PGGuidanceMode` — *Unverified: no doc comment*
<a id="member-serializerstyle"></a>
- `serializerStyle?: PGSerializerStyle` — *Unverified: no doc comment*
<a id="member-papercompatible"></a>
- `paperCompatible?: boolean` — *Unverified: no doc comment*
<a id="member-provider"></a>
- `provider?: PGCompletionProvider` — *Unverified: no doc comment*
<a id="member-degradetoattributesonerror"></a>
- `degradeToAttributesOnError?: boolean` — *Unverified: no doc comment*
<a id="member-maxcontextbytes"></a>
- `maxContextBytes?: number` — *Unverified: no doc comment*
<a id="member-maxguidancecalls"></a>
- `maxGuidanceCalls?: number` — *Unverified: no doc comment*
<a id="member-timeoutms"></a>
- `timeoutMs?: number` — *Unverified: no doc comment*
<a id="member-maxoutputchars"></a>
- `maxOutputChars?: number` — *Unverified: no doc comment*
<a id="member-maxobservationchars"></a>
- `maxObservationChars?: number` — *Unverified: no doc comment*

## See Also

[`ProceduralGraphSession`](ProceduralGraphSession.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/ProceduralGraphSession.ts#L33`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphSession.ts#L33)

<!-- END GENERATED -->
