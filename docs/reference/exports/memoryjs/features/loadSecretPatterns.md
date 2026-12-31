[MemoryJS Reference](../../index.md) / [features](index.md) / loadSecretPatterns

# loadSecretPatterns

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/features/amr/SecretScanner.ts:95`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/SecretScanner.ts#L95)

**Usage**

```ts
loadSecretPatterns(env?)
```

Load the secret patterns. The defaults are used when the environment variable is unset or empty.

## Import

```ts
import { loadSecretPatterns } from '@danielsimonjr/memoryjs';
```

## Details

- **Param:** env - Environment to read. Defaults to the process environment.
- **Returns:** The defaults, or the checked patterns of the file that the variable names.
- **Throws:** ValidationError when the file is unreadable, not valid JSON, or holds an invalid list.

### TypeScript signatures

```ts
function loadSecretPatterns(env?: NodeJS.ProcessEnv): SecretPattern[]
```

## See Also

[`DEFAULT_SECRET_PATTERNS`](DEFAULT_SECRET_PATTERNS.md) · [`scanForSecrets`](scanForSecrets.md) · [`SecretHit`](SecretHit.md) · [`SecretPattern`](SecretPattern.md) · [`validateSecretPatterns`](validateSecretPatterns.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/amr/SecretScanner.ts#L95`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/amr/SecretScanner.ts#L95)

<!-- END GENERATED -->
