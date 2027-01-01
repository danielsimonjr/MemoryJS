[MemoryJS Reference](../../index.md) / [features](index.md) / SecretPattern

# SecretPattern

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/amr/SecretScanner.ts:13`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/SecretScanner.ts#L13)

**Usage**

```ts
interface SecretPattern
```

One secret pattern. `source` is the text of a regular expression.

## Import

```ts
import type { SecretPattern } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SecretPattern
```

## Public Members

<a id="member-id"></a>
- `id: string` — Pattern id. It appears in every hit.
<a id="member-source"></a>
- `source: string` — Regular expression source text.
<a id="member-flags"></a>
- `flags?: string` — Optional regular expression flags. The flags `g` and `y` are removed.

## See Also

[`DEFAULT_SECRET_PATTERNS`](DEFAULT_SECRET_PATTERNS.md) · [`loadSecretPatterns`](loadSecretPatterns.md) · [`scanForSecrets`](scanForSecrets.md) · [`SecretHit`](SecretHit.md) · [`validateSecretPatterns`](validateSecretPatterns.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/SecretScanner.ts#L13`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/SecretScanner.ts#L13)

<!-- END GENERATED -->
