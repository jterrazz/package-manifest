# Release

Publishing takes one gesture: the maintainer creates a GitHub Release. The npm package
`@jterrazz/manifest` is all this repository ships.

## A merge publishes nothing

`check.yaml` runs on every pull request and every push to `main`: build, lint, tests and
mutation, with a browser for the audit. A green `main` could be published. It is not, so you can
merge without a site noticing.

## Publish a version

These steps are the maintainer's.

1. **Merge the change**, and wait for `main` to be green.
2. **Raise `version`** in `package.json` and the lockfile, on `main`.
3. **Rehearse it.** This runs the checks on Linux, as the release will. It needs Docker.

    ```sh
    make rehearse
    ```

    It exits 0. [A rehearsal on Linux](https://github.com/jterrazz/package-typescript/blob/main/docs/reference/commands.md#a-rehearsal-on-linux)
    says what it covers.

4. **Tag it** `vX.Y.Z`, and create the GitHub Release from the tag.

`publish.yaml` then publishes to npm with provenance, a public record of which commit built the
package.

Never raise the version in a feature branch. Two branches open at once would claim the same
number.

## Follow the test package

The compatibility test uses `@jterrazz/test` 19. Before updating the sites to a new major,
compile its website handle against the packaged audit. If the handle changes, update and
release the audit first.

## Next

- [Test](test.md) details what runs before a release.
- [Develop](develop.md) lists the commands a change must pass.
