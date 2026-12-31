[MemoryJS Reference](../../index.md) / [features](index.md) / DEFAULT_SECRET_PATTERNS

# DEFAULT_SECRET_PATTERNS

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** const · **Entry:** `.` · **Source:** [`src/features/amr/SecretScanner.ts:38`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/SecretScanner.ts#L38)

**Usage**

```ts
DEFAULT_SECRET_PATTERNS
```

Built-in patterns. Each source is anchored on a fixed prefix and has no nested repeat, so a match runs in linear time. The scan works line by line: a key that a line break or a zero-width character splits is not found.

## Import

```ts
import { DEFAULT_SECRET_PATTERNS } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
const DEFAULT_SECRET_PATTERNS: readonly SecretPattern[]
```

## See Also

[`loadSecretPatterns`](loadSecretPatterns.md) · [`scanForSecrets`](scanForSecrets.md) · [`SecretHit`](SecretHit.md) · [`SecretPattern`](SecretPattern.md) · [`validateSecretPatterns`](validateSecretPatterns.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/SecretScanner.ts#L38`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/SecretScanner.ts#L38)

<!-- END GENERATED -->
