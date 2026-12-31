[MemoryJS Reference](../../index.md) / [features](index.md) / scanForSecrets

# scanForSecrets

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/features/amr/SecretScanner.ts:119`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/SecretScanner.ts#L119)

**Usage**

```ts
scanForSecrets(text, patterns?)
```

Scan text for secret patterns. Lines start at 1. Hits come in line order, then in pattern order.

## Import

```ts
import { scanForSecrets } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** text - Text to scan. Lines end with LF or CRLF.
- **Param:** patterns - Patterns to use. Defaults to `DEFAULT_SECRET_PATTERNS`.
- **Returns:** One hit per line and pattern. A hit never holds the matched text.

### TypeScript signatures

```ts
function scanForSecrets(text: string, patterns?: readonly SecretPattern[]): SecretHit[]
```

## See Also

[`DEFAULT_SECRET_PATTERNS`](DEFAULT_SECRET_PATTERNS.md) · [`loadSecretPatterns`](loadSecretPatterns.md) · [`SecretHit`](SecretHit.md) · [`SecretPattern`](SecretPattern.md) · [`validateSecretPatterns`](validateSecretPatterns.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/SecretScanner.ts#L119`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/SecretScanner.ts#L119)

<!-- END GENERATED -->
