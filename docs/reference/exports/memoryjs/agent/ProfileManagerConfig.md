[MemoryJS Reference](../../index.md) / [agent](index.md) / ProfileManagerConfig

# ProfileManagerConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ProfileManager.ts:44`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ProfileManager.ts#L44)

**Usage**

```ts
interface ProfileManagerConfig
```

Configuration for `ProfileManager`: thresholds that classify facts as static or dynamic, the dynamic fact limit and automatic extraction.

## Import

```ts
import type { ProfileManagerConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ProfileManagerConfig
```

## Public Members

<a id="member-staticthreshold"></a>
- `staticThreshold?: number` — *Unverified: no doc comment*
<a id="member-dynamicrecencythreshold"></a>
- `dynamicRecencyThreshold?: number` — *Unverified: no doc comment*
<a id="member-maxdynamicfacts"></a>
- `maxDynamicFacts?: number` — *Unverified: no doc comment*
<a id="member-autoextract"></a>
- `autoExtract?: boolean` — *Unverified: no doc comment*

## See Also

[`ProfileManager`](ProfileManager.md) · [`ProfileOptions`](ProfileOptions.md) · [`ProfileResponse`](ProfileResponse.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ProfileManager.ts#L44`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ProfileManager.ts#L44)

<!-- END GENERATED -->
