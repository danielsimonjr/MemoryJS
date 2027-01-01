[MemoryJS Reference](../../index.md) / [adapters](index.md) / AmrToolDeps

# AmrToolDeps

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/adapters/AmrToolAdapter.ts:47`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/adapters/AmrToolAdapter.ts#L47)

**Usage**

```ts
interface AmrToolDeps
```

Dependencies of createAmrTools.

## Import

```ts
import type { AmrToolDeps } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface AmrToolDeps
```

## Public Members

<a id="member-root"></a>
- `root: string` — The one memory root (the repository top). Required. Relative paths resolve against the cwd.
<a id="member-allowwrite"></a>
- `allowWrite?: boolean` — Allows writes: `apply: true` on export and import, and every commit. Default false.
<a id="member-namespace"></a>
- `namespace?: string` — Namespace of the exported and imported files. Not an argument of any tool.
<a id="member-maxbytes"></a>
- `maxBytes?: number` — Byte budget of a bounded result: an integer of at least 64 (else the factory throws `RangeError`). Default 65536.

## See Also

[`AmrToolDescriptor`](AmrToolDescriptor.md) · [`AmrToolResult`](AmrToolResult.md) · [`AmrToolSet`](AmrToolSet.md) · [`createAmrTools`](createAmrTools.md)

## Reference

- [Public API index](../../../API.md)
- [adapters category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/adapters/AmrToolAdapter.ts#L47`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/adapters/AmrToolAdapter.ts#L47)

<!-- END GENERATED -->
