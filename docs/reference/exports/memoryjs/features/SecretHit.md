[MemoryJS Reference](../../index.md) / [features](index.md) / SecretHit

# SecretHit

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/amr/SecretScanner.ts:23`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/SecretScanner.ts#L23)

**Usage**

```ts
interface SecretHit
```

One line that matches a secret pattern.

## Import

```ts
import type { SecretHit } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface SecretHit
```

## Public Members

<a id="member-line"></a>
- `line: number` — Line where the match is, starting at 1.
<a id="member-patternid"></a>
- `patternId: string` — Id of the pattern that matched.

## See Also

[`DEFAULT_SECRET_PATTERNS`](DEFAULT_SECRET_PATTERNS.md) · [`loadSecretPatterns`](loadSecretPatterns.md) · [`scanForSecrets`](scanForSecrets.md) · [`SecretPattern`](SecretPattern.md) · [`validateSecretPatterns`](validateSecretPatterns.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/SecretScanner.ts#L23`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/features/amr/SecretScanner.ts#L23)

<!-- END GENERATED -->
