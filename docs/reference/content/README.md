# Hand-Written Reference Overlays

Optional overlay files in this directory customize generated API reference pages under `docs/reference/exports/` and `site/reference/exports/`. Overlays survive every regeneration by [`api-docs-gen`](https://github.com/danielsimonjr/api-docs-gen).

Place a JSON (or Markdown) file at:

```text
docs/reference/content/<entryId>/<SymbolName>.json
```

For `@danielsimonjr/memoryjs`, `<entryId>` is `memoryjs`.

## Supported JSON Fields

- `definition`: Concise one-sentence definition verified against source.
- `usage`: Optional custom call form shown in the usage callout.
- `details`: Array of detail bullets/paragraphs.
- `examples`: Array of `{ title?, description?, input, output?, executed? }` rendered as Mathematica-style `In[n]:=` / `Out[n]=` cells.
- `seeAlso`: Array of `{ name, entry?, member? }` entries (supporting `#member-<name>` links to class/interface members).
- `unverified`: Set `true` to retain the visible `Unverified: no doc comment` notice when source lacks JSDoc.
