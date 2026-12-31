[MemoryJS Reference](../../index.md) / [agent](index.md) / ContextProfileManager

# ContextProfileManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/ContextProfileManager.ts:196`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ContextProfileManager.ts#L196)

**Usage**

```ts
new ContextProfileManager()
```

Manages named context profiles for tuning retrieval strategy.

## Import

```ts
import { ContextProfileManager } from '@danielsimonjr/memoryjs';
```

## Details

- Provides preset profiles for common scenarios and supports custom profile registration. Can auto-detect appropriate profiles from query text using regex pattern matching.

## TypeScript Signatures

```ts
class ContextProfileManager
new ContextProfileManager(): ContextProfileManager
```

## Public Members

<a id="member-getprofile"></a>
- `getProfile(name: string): ProfileConfig` — Get profile configuration by name.  For 'auto' profile, returns the default profile config. Use `inferProfile()` to determine the appropriate profile from query text, then call `getProfile()` with the inferred name.
<a id="member-registerprofile"></a>
- `registerProfile(name: string, config: ProfileConfig): void` — Register a custom profile.
<a id="member-inferprofile"></a>
- `inferProfile(query: string): ContextProfile` — Infer appropriate profile from query text using regex pattern matching.  Tests query against known patterns in priority order: 1. incident (outage, sev0-4, broken, emergency, etc.) 2. planning (plan, architect, design, roadmap, etc.) 3. handoff (resume, continue, where left off, etc.) 4. review (review, retrospect, recap, summary, etc.) 5. lookup (who, which, when, where at the start of the query) 6. synthesis (why, how at the start of the query) 7. default (fallback)
<a id="member-buildsaliencecontext"></a>
- `buildSalienceContext(profile: string, baseContext?: SalienceContext): SalienceContext` — Build a SalienceContext from a profile configuration.  Merges profile settings (temporal focus, metadata) with an optional base context. Profile settings take precedence unless explicitly overridden in the base context.
<a id="member-getavailableprofiles"></a>
- `getAvailableProfiles(): string[]` — Get all registered profile names.

## Examples

**In[1]:=**
```ts
const manager = new ContextProfileManager();

// Get a preset profile
const config = manager.getProfile('incident');

// Auto-detect from query
const profile = manager.inferProfile("There's an outage in production");
// Returns 'incident'

// Register a custom profile
manager.registerProfile('debugging', {
  salienceWeights: { importanceWeight: 0.20, recencyWeight: 0.40, ... },
  temporalFocus: 'recent',
  budgetAllocation: { working: 50, episodic: 30, semantic: 20 },
});
```
*Not executed during generation.*

## See Also

[`ProfileConfig`](ProfileConfig.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ContextProfileManager.ts#L196`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ContextProfileManager.ts#L196)

<!-- END GENERATED -->
