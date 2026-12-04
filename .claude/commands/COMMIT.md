---
description: Full project commit workflow - typecheck, test, changelog, and push to GitHub
allowed-tools: ["Bash", "Read", "Edit", "Write", "Glob", "Grep"]
argument-hint: "<description>"
---

# Project Commit Workflow

Execute a complete commit workflow with quality checks and a changelog entry.

This command never changes the version. Only a release pull request changes the version. The steps
are in `docs/development/RELEASE_PROCESS.md`
([link](../../docs/development/RELEASE_PROCESS.md)).

## Arguments

- **Description** (required): Brief description of changes for changelog

## Workflow Steps

Execute these steps in order. **Stop immediately if any step fails.**

### Step 1: Pre-flight Checks

```bash
git status
```

Verify:
- Working directory is clean or has only expected changes
- On correct branch (usually `master`)

### Step 2: TypeScript Type Check

```bash
bun run typecheck
```

**STOP if typecheck fails.** Fix type errors before continuing.

### Step 3: Run Tests

```bash
bun run test
```

**STOP if tests fail.** Fix failing tests before continuing.

### Step 4: Update CHANGELOG.md

Add the entry under the `## [Unreleased]` heading. Do not add a heading for a version:

```markdown
## [Unreleased]

### Added/Changed/Fixed

- **Category**: Description of changes
  - Detail 1
  - Detail 2
```

Use appropriate section header:
- `### Added` - New features
- `### Changed` - Changes to existing features
- `### Fixed` - Bug fixes
- `### Removed` - Removed features

### Step 5: Update CLAUDE.md

Update test count if tests were added.

### Step 6: Git Commit

```bash
git add -A && git commit -m "$(cat <<'EOF'
<type>: <description>

<detailed bullet points of changes>

Co-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>
EOF
)"
```

Commit type prefixes:
- `feat:` for new features
- `fix:` for bug fixes
- `chore:` for maintenance/cleanup
- `docs:` for documentation only

### Step 7: Push to GitHub

```bash
git push
```

### Step 8: Summary

Report final status:
- Commit hash
- Number of files changed
- Test results summary

## Example Usage

```
/COMMIT "Add parallel processing for graph algorithms"
/COMMIT "Fix test report cleanup"
```

## Error Handling

If any step fails:
1. Report the failure clearly
2. Do NOT continue to subsequent steps
3. Suggest how to fix the issue
4. User must re-run `/COMMIT` after fixing
