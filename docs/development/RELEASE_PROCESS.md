# Release Process

This document is the only description of the release procedure. Other pages, such as
`.claude/commands/RELEASE.md`, link here. They do not copy the steps.

In this document, `X.Y.Z` is the new version, for example `1.2.3`. The maintainer is a person
who can push a tag to the repository.

## How a release works

1. A release pull request changes four things. It sets the new version in `package.json`. It moves
   the `[Unreleased]` entries of `CHANGELOG.md` under a heading for the new version. It updates
   three pinned CLI version files. The pull request merges into `master` as a squash merge.
2. The maintainer creates the tag `vX.Y.Z` on the merge commit and pushes the tag.
3. The tag push starts `.github/workflows/publish.yml`. The workflow runs
   `scripts/publish-version-guard.mjs`, then publishes the package to npm with provenance.
4. The maintainer reads the registry back and creates the GitHub release by hand.

## Rules

- `master` is protected. A change to `master`, including a version change, goes through a pull request.
- Never run `npm version`. The command creates a git tag and a commit outside the pull request.
- Never run `npm publish` on a workstation. Only the publish workflow publishes. The workflow
  runs the version guard first and adds provenance.
- Never push all tags (`git push --tags`). Push the one tag of the release.
- The tag, the `version` field of `package.json`, and the CHANGELOG heading name the same version.

## Versioning

MemoryJS follows [Semantic Versioning](https://semver.org/): `MAJOR.MINOR.PATCH`.

| Change | Version part | Example |
|--------|--------------|---------|
| Bug fix | PATCH | A search returns wrong results |
| Performance improvement | PATCH or MINOR | A faster search algorithm |
| Documentation | PATCH | A typo fix, a new example |
| New feature that keeps the API | MINOR | A new export format |
| Change that breaks the API | MAJOR | A renamed method, a changed return type |
| Removal of a deprecated feature | MAJOR | An old API is removed |
| Higher `engines.node` floor | MAJOR | The Node.js minimum rises |

The supported Node.js range is the `engines.node` field of `package.json`.

A pre-release version, such as `1.2.0-rc.1`, passes the tag pattern of the workflow. The workflow
passes no `--tag` option to npm, so the workflow publishes under the default dist-tag. Do not tag a
pre-release version until the workflow supports another dist-tag.

## Release steps

### Part 1: Prepare the release pull request

1. Update `master` and create the release branch.

   ```bash
   git switch master
   git pull --ff-only origin master
   git switch -c release-vX.Y.Z
   ```

2. Choose `X.Y.Z` with the table in the Versioning section. Read the `[Unreleased]` section of
   `CHANGELOG.md` to see the changes that the release contains.

3. Set the `version` field in `package.json` to `X.Y.Z`. Edit the file by hand. Then read the value back.

   ```bash
   node -p "require('./package.json').version"
   ```

4. Promote the changelog. Insert the heading `## [X.Y.Z] - YYYY-MM-DD` directly below
   `## [Unreleased]`, with one blank line between the two headings. `YYYY-MM-DD` is the release date.
   The entries of the release stay in place, under the new heading. The `[Unreleased]` section is
   now empty.

5. Replace the previous version with `X.Y.Z` in the three pinned CLI version files. The files
   pin the output of `memory --version`.

   - `tests/unit/cli/fixtures/parseArgsPinned.json`
   - `tests/unit/cli/helpers/captureCliParity.ts`
   - `tests/unit/cli/parseArgsPinned.test.ts`

6. Run the local checks. The first test file fails when one of the three pinned files does not
   carry the version of `package.json`.

   ```bash
   bun run typecheck
   bun run lint
   bun run build
   bunx vitest run tests/unit/scripts/release-docs.test.ts tests/unit/cli/parseArgsPinned.test.ts
   ```

7. Commit the five changed files. Name each file in the command.

   ```bash
   git add package.json CHANGELOG.md tests/unit/cli/fixtures/parseArgsPinned.json tests/unit/cli/helpers/captureCliParity.ts tests/unit/cli/parseArgsPinned.test.ts
   git commit -m "release: vX.Y.Z" -m "Version X.Y.Z: <one sentence about the main change>."
   ```

8. Push the branch and open the pull request. The title of the pull request is `release: vX.Y.Z`.

   ```bash
   git push -u origin release-vX.Y.Z
   gh pr create --title "release: vX.Y.Z" --body "Version X.Y.Z. The changes are in the CHANGELOG section of the version."
   ```

9. Wait until every check of the pull request passes.

   ```bash
   gh pr checks <number>
   ```

10. Merge the pull request as a squash merge. The title of the squash commit is
    `release: vX.Y.Z (#<number>)`.

    ```bash
    gh pr merge <number> --squash
    ```

### Part 2: Tag the merge commit and publish

11. Read the SHA of the merge commit. Fetch it, and check that `package.json` at that commit
    carries `X.Y.Z`.

    ```bash
    gh pr view <number> --json mergeCommit --jq .mergeCommit.oid
    git fetch origin master
    git show <sha>:package.json | grep '"version"'
    ```

12. Create the tag on the merge commit. The tag is a lightweight tag, as for `v5.2.0` and `v5.3.0`.
    The workflow also accepts an annotated tag.

    ```bash
    git tag vX.Y.Z <sha>
    ```

13. Push the tag. The push starts the publish workflow. Push only this tag.

    ```bash
    git push origin vX.Y.Z
    ```

14. Wait until the run of the `Publish` workflow ends with the conclusion `success`.

    ```bash
    gh run list --workflow publish.yml --limit 3
    gh run watch <run-id>
    ```

### Part 3: Verify and release

15. Read the registry back. The first command shows `X.Y.Z` as the `version` and as the `latest`
    dist-tag. The second command prints `https://slsa.dev/provenance/v1`.

    ```bash
    npm view @danielsimonjr/memoryjs version dist-tags
    npm view @danielsimonjr/memoryjs@X.Y.Z dist.attestations.provenance.predicateType
    ```

16. Create the GitHub release by hand. The title is the tag name. The notes are the CHANGELOG
    section of the version. The command reads that section from `CHANGELOG.md`.

    ```bash
    awk -v v=X.Y.Z '/^## \[/ { if (found) exit; if (index($0, "## [" v "]") == 1) { found = 1; next } } found' CHANGELOG.md | gh release create vX.Y.Z --verify-tag --title vX.Y.Z --notes-file -
    ```

17. Check the release page.

    ```bash
    gh release view vX.Y.Z
    ```

## What the publish workflow does

The workflow file is [`.github/workflows/publish.yml`](../../.github/workflows/publish.yml). It
has two triggers: the push of a tag that matches `v*`, and `workflow_dispatch` with the input `tag`.
The job does these things:

1. It refuses a tag that does not match `^v[0-9]+\.[0-9]+\.[0-9]+(-[0-9A-Za-z.-]+)?$`.
2. It checks out the tagged commit. For `workflow_dispatch`, it also checks out the workflow
   commit of `master`, to get the guard script.
3. It sets up Bun 1.4.2 and Node.js 22.16, and runs `bun install --frozen-lockfile`.
4. It runs `node scripts/publish-version-guard.mjs <tag> package.json`. The script exits with
   code 1 when the version in the tag is not the `version` of `package.json`.
5. It runs `npm publish --provenance --access public`, with the repository secret `NPM` as the
   npm token. Before the upload, npm runs the `prepublishOnly` script of `package.json`:
   `bun run clean && bun run build && bun run test:ci`.

The job has the permissions `contents: read` and `id-token: write`. The job does not push, tag, or
create a release.

## If the publish fails

- **The guard fails.** The version in the tag is not the version in `package.json`. Nothing is
  published. Delete the tag with `git push origin --delete vX.Y.Z` and `git tag -d vX.Y.Z`.
  Then correct the cause. A wrong tag name needs a new tag: do release steps 12 to 17. A wrong
  `package.json` version needs a new pull request: do release steps 1 to 17.
- **The secret `NPM` is missing or empty.** Add a valid npm automation token as the repository
  secret `NPM`. Then start the workflow again for the same tag.

  ```bash
  gh workflow run publish.yml --ref master -f tag=vX.Y.Z
  ```

  The run takes the guard script from `master`. Use the same command to publish a tag that is older
  than the guard script.
- **The `prepublishOnly` script fails.** The tagged commit has a defect in the build or in a test.
  Fix the defect in a pull request. Then do release steps 1 to 17 for the next patch version.

## Changelog entries

`CHANGELOG.md` follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/). Put each entry
under a section heading, such as `### Added`, `### Changed`, `### Fixed`, `### Security` or
`### Documentation`. Write one entry for each change. Name the exported symbol or the file that
changes. Say what the consumer sees before and after the change. Start an entry with
`**Behaviour change:**` when existing code behaves differently.

An entry such as "Fixed bug" or "Updated code" is not acceptable. It does not tell the reader what
changed.

## Hotfix

The repository has one release line: `master`. A hotfix is a patch release.

1. Fix the defect on a branch from `master`. Add a test that fails without the fix.
2. Merge the pull request of the fix.
3. Release the next patch version with release steps 1 to 17.

## Rollback

A version that is on npm stays there. If a release has a defect, mark the version as deprecated.
Then release the fix with release steps 1 to 17. The `npm deprecate` command needs an npm account
that has publish rights for the package.

```bash
npm deprecate @danielsimonjr/memoryjs@X.Y.Z "Defect: <short reason>. Use X.Y.Z+1."
```
