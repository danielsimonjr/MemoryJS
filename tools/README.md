# tools/

Standalone developer tools. Each folder is self-contained. Only the four
folders with their own `package.json` (`chunking-for-files`,
`compress-for-context`, `create-dependency-graph`,
`migrate-from-jsonl-to-sqlite`) take part in `bun run tools:install` and
`tools:build`; the rest run directly on the repo's Node version.

| Tool | Entry point | Purpose |
|------|-------------|---------|
| `chunking-for-files` | `chunking-for-files.ts` (`split` / `merge <manifest>`) | Splits large Markdown / JSON / TypeScript files into editable chunks and merges them back from a manifest. |
| `close-differential` | `run.mjs [baselineVersion]` | Runs one scenario list (`scenarios.mjs`) against a published baseline package and the build in `dist/` to prove `closeAsync()` behaviour is unchanged; prints one row per scenario and backend (SAME/DIFF). Needs `bun run build` first; installs the baseline into a temp folder with npm and prints SKIP without network. `exitchild.mjs` is its helper child. |
| `compress-for-context` | `compress-for-context.ts` | Compresses graph data into a compact code legend for LLM context windows. |
| `create-dependency-graph` | `create-dependency-graph.ts` (also `cycles.ts`) | Generates `docs/architecture/DEPENDENCY_GRAPH.md` and the JSON/YAML/graph reports. Its companions are gates: `check-duplicates.mjs` (fails on TRUE_DUPLICATE names beyond `docs/architecture/duplicate-baseline.json`), `gen-duplicate-baseline.mjs` (shrinks the accepted baseline) and `duplicate-allowlist.json`. |
| `migrate-from-jsonl-to-sqlite` | `migrate-from-jsonl-to-sqlite.ts`; `scripts/rebuild-native.mjs` | Migrates an existing JSONL storage file to the SQLite backend. |
| `observations-to-columns` | `observations-to-columns.ts` | One-shot migration that bulk-extracts observations into the column sidecar used by `JsonlColumnStore` (`MEMORY_OBSERVATIONS_COLUMNAR`). |
| `plan-doc-audit` | `audit.ts` (`bun run audit:plans`) | Static check that task symbols named in the plan docs under `docs/superpowers/plans` and `docs/roadmap` exist in the codebase. Dry-run exits 0 and only reports; `--apply` ticks flip-eligible boxes, `--strict` exits 1. |
| `segment-jsonl` | `segment-jsonl.ts` | Converts between a single-file JSONL graph and the N-segment layout used by `FileSegmentStorage` (`MEMORY_STORAGE_SEGMENT_COUNT`). |

The [site generator](create-dependency-graph/generate-site.mjs) writes the landing page of the website.
Run `bun run docs:site`. The [website section](../docs/README.md#website) also shows how to build the API reference.

Other package scripts that drive these tools include `tools:install`, `tools:build`,
`tools:deps`, `tools:deps:full`, `tools:check-duplicates`,
`tools:check-census` and `audit:plans` (see `package.json`).
