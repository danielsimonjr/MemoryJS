Prepare the release pull request for memoryjs. This command does not publish.

The procedure is in `docs/development/RELEASE_PROCESS.md`
([link](../../docs/development/RELEASE_PROCESS.md)). Read that document first. It is the only copy
of the procedure, and this command does not repeat the steps.

## Scope

1. Ask the user which part of the version to raise: patch, minor, or major. The default is patch.
   Check the answer against the `[Unreleased]` entries with the versioning table of the procedure.
2. Do release steps 1 to 9 of the procedure.
3. Stop when every check of the pull request passes. Report the number and the URL of the pull
   request, and the new version.

## Do not

- Do not merge the pull request.
- Do not create or push a tag.
- Do not publish the package. The publish workflow does that after the maintainer pushes the tag.
- Do not create a GitHub release.

The maintainer does release steps 10 to 17.

## Important

- If a step fails, stop and report the error. Do not continue.
- The package is scoped as `@danielsimonjr/memoryjs`.
