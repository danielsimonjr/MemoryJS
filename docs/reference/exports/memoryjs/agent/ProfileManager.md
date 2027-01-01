[MemoryJS Reference](../../index.md) / [agent](index.md) / ProfileManager

# ProfileManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/ProfileManager.ts:64`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ProfileManager.ts#L64)

**Usage**

```ts
new ProfileManager(storage, entityManager, observationManager, sessionManager?, salienceEngine?, config?)
```

Reads and updates user profiles that are stored as `profile` entities.

## Import

```ts
import { ProfileManager } from '@danielsimonjr/memoryjs';
```

## Details

- Each observation holds one fact with a `[static]` or `[dynamic]` prefix.

### TypeScript signatures

```ts
class ProfileManager
new ProfileManager(storage: IGraphStorage, entityManager: EntityManager, observationManager: ObservationManager, sessionManager?: SessionManager, salienceEngine?: SalienceEngine, config?: ProfileManagerConfig): ProfileManager
```

## Public Members

<a id="member-getprofileentityname"></a>
- `getProfileEntityName(projectId?: string): string` — Compute the profile entity name for a given scope. Sanitizes projectId: non-alphanumeric characters become '-', lowercased.
<a id="member-getprofile"></a>
- `getProfile(options?: ProfileOptions): Promise<ProfileResponse>` — *Unverified: no doc comment*
<a id="member-addfact"></a>
- `addFact(content: string, type: 'static' | 'dynamic', options?: ProfileOptions): Promise<void>` — *Unverified: no doc comment*
<a id="member-promotefact"></a>
- `promoteFact(content: string, options?: ProfileOptions): Promise<void>` — *Unverified: no doc comment*
<a id="member-extractfromsession"></a>
- `extractFromSession(sessionId: string): Promise<string[]>` — Extract profile-worthy facts from a session's observations and add them to the profile. Uses SalienceEngine to classify facts as static (high baseImportance, low recencyBoost) or dynamic. Requires SessionManager and SalienceEngine to be configured.

## See Also

[`ProfileManagerConfig`](ProfileManagerConfig.md) · [`ProfileOptions`](ProfileOptions.md) · [`ProfileResponse`](ProfileResponse.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ProfileManager.ts#L64`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ProfileManager.ts#L64)

<!-- END GENERATED -->
