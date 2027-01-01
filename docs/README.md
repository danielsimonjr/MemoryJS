# Documentation index

Start with `architecture/OVERVIEW.md` for the project shape and
`development/DEVELOPMENT_SETUP.md` to work on the code. The roadmap is
`roadmap/ROADMAP.md`. Descriptions are one line each; the file names are the
source of truth.

Completed plans, audit-driven fix plans and superseded designs live in
[`docs/archive/`](archive/README.md) (moved 2026-12-28). One file the source
tree still cites from code comments is kept at its original path and is noted
in `archive/README.md`.

## Website

The [MemoryJS website](https://danielsimonjr.com/MemoryJS/) includes a searchable
[API reference](https://danielsimonjr.com/MemoryJS/reference/).
The [generator](../tools/create-dependency-graph/generate-site.mjs) of the landing page reads the install command and the quick start from the README.
`repo-tools api` writes one page for each public export: Markdown in [`docs/reference/`](reference/API.md) and the website in `site/reference/`.
It reads the settings from `repo-tools.config.json` and uses the TypeScript compiler of this repository.
Hand-written text for a page is in [`docs/reference/content/`](reference/content/README.md).

Run these commands from the repository root.

```sh
bun install --frozen-lockfile
bun run docs:site
npx @danielsimonjr/repo-tools@2.18.0 api .
bun run test tests/unit/tools/generate-site.test.ts
```

`bun run docs:site` writes `site/index.html` and `site/api/index.html`. The second page only sends the old address to the new index.
Serve the `site/` directory with a static HTTP server to preview the website.
The [Site workflow](../.github/workflows/site.yml) runs on pushes to `master` and manual runs on `master`.
After a maintainer selects **GitHub Actions** as the Pages source, the workflow deploys the two pages and verifies their contents.

## `docs/architecture/`

How the library is built: architecture, API surface, data flow and generated
reference. (14 files)

- [`AGENT_MEMORY.md`](architecture/AGENT_MEMORY.md): Design of the agent memory system (short- and long-term memory).
- [`API.md`](architecture/API.md): API reference for the library surface and transaction primitives.
- [`ARCHITECTURE.md`](architecture/ARCHITECTURE.md): System architecture: layers, components and their interactions.
- [`COMPONENTS.md`](architecture/COMPONENTS.md): Component reference: what each major module does.
- [`DATAFLOW.md`](architecture/DATAFLOW.md): How data moves through reads, writes, search and persistence.
- [`DEPENDENCY_GRAPH.md`](architecture/DEPENDENCY_GRAPH.md): Generated module dependency graph and exports (from `repo-tools map`).
- [`FILE_INVENTORY.md`](architecture/FILE_INVENTORY.md): Generated inventory of every source file.
- [`KNOWLEDGE_GRAPH_CORE_FEASIBILITY.md`](architecture/KNOWLEDGE_GRAPH_CORE_FEASIBILITY.md): Feasibility study for making the knowledge graph the core of the library.
- [`OVERVIEW.md`](architecture/OVERVIEW.md): Short project overview for new readers.
- [`TEST_COVERAGE.md`](architecture/TEST_COVERAGE.md): Test coverage analysis by module.
- [`Toctou_and_Batch_Transaction_Design.md`](architecture/Toctou_and_Batch_Transaction_Design.md): Design for the TOCTOU race fix and BatchTransaction partial-save behaviour.
- [`duplicate-symbols.md`](architecture/duplicate-symbols.md): List of duplicate symbol names across the source tree.
- [`mmap-binding-decision-gate.md`](architecture/mmap-binding-decision-gate.md): Decision gate for adopting a native mmap binding.
- [`unused-analysis.md`](architecture/unused-analysis.md): Unused files and exports found by static analysis.

## `docs/development/`

Contributing: setup, testing, style, debugging, release, decisions and reviews. (12 files)

- [`ARCHITECTURE_DECISIONS.md`](development/ARCHITECTURE_DECISIONS.md): Architecture decision records (ADRs).
- [`AUDIT_2026-11-04.md`](development/AUDIT_2026-11-04.md): Optimization and completion audit of 2026-11-04.
- [`CLONES_REVIEW_2026-11-05.md`](development/CLONES_REVIEW_2026-11-05.md): Review of `repo-tools clones` output from 2026-11-05.
- [`CODE_STYLE.md`](development/CODE_STYLE.md): Code style conventions.
- [`DEBUGGING_GUIDE.md`](development/DEBUGGING_GUIDE.md): How to debug common failures in tests and storage.
- [`DESIGN_PASS_2026-11-04.md`](development/DESIGN_PASS_2026-11-04.md): Design pass of 2026-11-04.
- [`DEVELOPMENT_SETUP.md`](development/DEVELOPMENT_SETUP.md): Setting up a development environment (Bun, Node, native addons).
- [`OPTIMIZATION_OPPORTUNITIES.md`](development/OPTIMIZATION_OPPORTUNITIES.md): Ranked list of speed and security optimisation opportunities.
- [`RECURSA_SPEC_2026-11-06.md`](development/RECURSA_SPEC_2026-11-06.md): Recursa spec and phase plan; §4.1 maps each phase and RS item to its shipped PR.
- [`RELEASE_PROCESS.md`](development/RELEASE_PROCESS.md): Steps to cut and publish a release.
- [`REVIEW-2026-09-12.md`](development/REVIEW-2026-09-12.md): Performance, stability and security review of 2026-09-12.
- [`TESTING_GUIDE.md`](development/TESTING_GUIDE.md): How the test suite is organised and how to run it.

## `docs/guides/`

Using the library: configuration, API reference, recipes, migration and security. (13 files)

- [`AGENT_INTEGRATION.md`](guides/AGENT_INTEGRATION.md): Integrating an AI agent with the memory system.
- [`API_REFERENCE.md`](guides/API_REFERENCE.md): Method-by-method API reference.
- [`APPROXIMATE_VECTOR_SEARCH.md`](guides/APPROXIMATE_VECTOR_SEARCH.md): Opt-in approximate (LSH) vector search.
- [`CONFIGURATION.md`](guides/CONFIGURATION.md): Every environment variable and configuration option.
- [`IMPLEMENTATION_GUIDE.md`](guides/IMPLEMENTATION_GUIDE.md): Implementation patterns for contributors.
- [`MIGRATION_GUIDE.md`](guides/MIGRATION_GUIDE.md): Upgrading between versions and migrating storage backends.
- [`PERFORMANCE_TUNING.md`](guides/PERFORMANCE_TUNING.md): Tuning SQLite, JSONL and search for speed.
- [`QUICK_REFERENCE.md`](guides/QUICK_REFERENCE.md): One-page reference of the most used calls.
- [`RECIPES.md`](guides/RECIPES.md): Short recipes for common tasks.
- [`SECURITY_GUIDE.md`](guides/SECURITY_GUIDE.md): Security model, input handling and access controls.
- [`TASKSCHEDULER_INTEGRATION.md`](guides/TASKSCHEDULER_INTEGRATION.md): Progress reporting and cancellation for long-running operations.
- [`TFIDF_INDEX_PERSISTENCE.md`](guides/TFIDF_INDEX_PERSISTENCE.md): Recoverable persistence for the TF-IDF index.
- [`USE_CASES.md`](guides/USE_CASES.md): Worked use cases with example code.

## `docs/planning/`

Two plans that source code or other current docs still cite. (2 files)

- [`FUTURE_FEATURES_IMPLEMENTATION_PLAN.md`](planning/FUTURE_FEATURES_IMPLEMENTATION_PLAN.md): Per-phase task ledger of the executed perf & scale work (Phase 0–11); cited by `tests/unit/agent/DistillationPipeline.test.ts` and the roadmap.
- [`PROCEDURAL_GRAPH_FEATURE_PLAN.md`](planning/PROCEDURAL_GRAPH_FEATURE_PLAN.md): Procedural-graph feature plan; shipped (see the archive plan for the build order); cited by `src/agent/procedural/graph/prompts.ts`.

## `docs/roadmap/`

What is planned next, gap analyses and idea backlogs. ROADMAP.md is the tracker. (11 files)

- [`AGENT_MEMORY_REPO_PLAN.md`](roadmap/AGENT_MEMORY_REPO_PLAN.md): Agent Memory Repo (AMR) support plan, Phases 1–6.
- [`CLAWVAULT_IDEAS.md`](roadmap/CLAWVAULT_IDEAS.md): Ideas taken from ClawVault.
- [`CLAWVAULT_IMPLEMENTATION_PLAN.md`](roadmap/CLAWVAULT_IMPLEMENTATION_PLAN.md): Review and implementation plan for the ClawVault ideas (out of scope; spin-out candidate).
- [`CONTEXT_ENGINE_PRD.md`](roadmap/CONTEXT_ENGINE_PRD.md): Product requirements for the context engine.
- [`CONTEXT_ENGINE_WHITEPAPER.md`](roadmap/CONTEXT_ENGINE_WHITEPAPER.md): Essay on context engineering as an architecture.
- [`FEASIBILITY_REPORT.md`](roadmap/FEASIBILITY_REPORT.md): Feasibility report on paper-derived ideas (2026-03; must-have tier shipped in v1.7.0).
- [`GAP_ANALYSIS_VS_MEMPALACE.md`](roadmap/GAP_ANALYSIS_VS_MEMPALACE.md): Gap analysis against MemPalace.
- [`GAP_ANALYSIS_VS_SUPERMEMORY.md`](roadmap/GAP_ANALYSIS_VS_SUPERMEMORY.md): Gap analysis against Supermemory.
- [`PAPER_IDEAS_ROADMAP.md`](roadmap/PAPER_IDEAS_ROADMAP.md): Roadmap v2.0 built from paper ideas.
- [`ROADMAP.md`](roadmap/ROADMAP.md): Forward-looking work tracker; shipped items are struck through.
- [`future_features.md`](roadmap/future_features.md): Short list of future feature ideas with the §1–§15 narrative framing.

Side files: `context_engine_prd.html` / `context_engine_whitepaper.html` (rendered versions), `_paper_ideas_raw.json` (source list for PAPER_IDEAS_ROADMAP).

## `docs/analysis/`

One-off audits and reviews of the codebase. (5 Markdown files, plus JSON data
and `inspect-graph.mjs`, its helper script.)

- [`CLONES_REMAINING.md`](analysis/CLONES_REMAINING.md): Clone-detection findings still open after the refactor pass.
- [`CODE_REVIEW.md`](analysis/CODE_REVIEW.md): Code review report with findings and their status.
- [`DUPLICATE_FUNCTION_AUDIT.md`](analysis/DUPLICATE_FUNCTION_AUDIT.md): Audit of duplicated functions and where they live.
- [`SIMPLIFICATION_AUDIT.md`](analysis/SIMPLIFICATION_AUDIT.md): Audit of code that can be simplified without behaviour change.
- [`optimization-review.md`](analysis/optimization-review.md): Speed, stability and security review of the codebase.

## `docs/superpowers/specs/`

One active design spec. (1 file)

- [`2026-04-16-memory-engine-decay-extensions-design.md`](superpowers/specs/2026-04-16-memory-engine-decay-extensions-design.md): Design for memory engine decay extensions (shipped v1.12.0); kept in place because `src/agent/MemoryBackend.ts` and sibling headers cite the path.

## `docs/archive/`

Completed plans, executed fix plans, superseded designs and the sprint
backlogs they came from. See [`archive/README.md`](archive/README.md).
