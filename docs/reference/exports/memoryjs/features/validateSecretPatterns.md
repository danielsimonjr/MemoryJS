[MemoryJS Reference](../../index.md) / [features](index.md) / validateSecretPatterns

# validateSecretPatterns

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/features/amr/SecretScanner.ts:83`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/SecretScanner.ts#L83)

**Usage**

```ts
validateSecretPatterns(raw)
```

Check a parsed list of secret patterns.

## Import

```ts
import { validateSecretPatterns } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** raw - Value from a pattern file, or from an option. Any type is allowed.
- **Returns:** The checked patterns.
- **Throws:** ValidationError when the value is not a list of valid patterns, or the list is empty.

### TypeScript signatures

```ts
function validateSecretPatterns(raw: unknown): SecretPattern[]
```

## See Also

[`DEFAULT_SECRET_PATTERNS`](DEFAULT_SECRET_PATTERNS.md) · [`loadSecretPatterns`](loadSecretPatterns.md) · [`scanForSecrets`](scanForSecrets.md) · [`SecretHit`](SecretHit.md) · [`SecretPattern`](SecretPattern.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/SecretScanner.ts#L83`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/SecretScanner.ts#L83)

<!-- END GENERATED -->
