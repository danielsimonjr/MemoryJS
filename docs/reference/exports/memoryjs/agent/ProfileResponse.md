[MemoryJS Reference](../../index.md) / [agent](index.md) / ProfileResponse

# ProfileResponse

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ProfileManager.ts:32`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ProfileManager.ts#L32)

**Usage**

```ts
interface ProfileResponse
```

Profile facts in a static list and a dynamic list, with the name of the backing entity.

## Import

```ts
import type { ProfileResponse } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ProfileResponse
```

## Public Members

<a id="member-static"></a>
- `static: string[]` — Long-lived stable facts (parsed from [static] observations).
<a id="member-dynamic"></a>
- `dynamic: string[]` — Recent session-derived context (parsed from [dynamic] observations).
<a id="member-entityname"></a>
- `entityName: string` — The backing Entity name.

## See Also

[`ProfileManager`](ProfileManager.md) · [`ProfileManagerConfig`](ProfileManagerConfig.md) · [`ProfileOptions`](ProfileOptions.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ProfileManager.ts#L32`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ProfileManager.ts#L32)

<!-- END GENERATED -->
