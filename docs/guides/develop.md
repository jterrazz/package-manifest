# Develop

Set the package up, change it and prove the change. You need Node 24 or later and `make`.

## See it work

```sh
make install
npx playwright install --only-shell chromium
make test
```

The browser serves one rule of the audit, without a window. When the tests pass, you are ready.

| Command         | Does                                                                |
| --------------- | ------------------------------------------------------------------- |
| `make install`  | `npm ci`, once per lockfile. It never rewrites the lockfile         |
| `make build`    | Compiles the two imports into `dist/`                               |
| `make lint`     | Builds, then runs every quality check                               |
| `make fix`      | Repairs what a tool can repair, and rewrites the derived configs    |
| `make test`     | Builds, then runs the specs ([Test](test.md))                       |
| `make mutation` | Breaks the lines you changed on purpose, and expects a test to fail |
| `make check`    | `lint`, `test`, then `mutation`. Run it before a commit             |

Reports land in `.artifacts/`, which git ignores.

## Where a new file goes

| You add                           | It goes in                                                              |
| --------------------------------- | ----------------------------------------------------------------------- |
| Something a site can declare      | `src/model/`, in plain words, with no standard's vocabulary             |
| A new surface, or a change to one | `src/projections/<surface>.ts`, which reads the model                   |
| A rule a test can check           | `src/index.testing.ts`, named `<subject>/<rule>`, and listed in `RULES` |
| A reader several rules share      | `src/audit/`, used by `src/index.testing.ts` alone                      |
| A public export                   | `src/index.ts`                                                          |
| A new import path                 | `exports` in `package.json`, and `src/index.<subpath>.ts`               |
| Proof of a behaviour              | A spec under `specs/cli/`                                               |
| Advice a test cannot check        | `skills/`, never the package                                            |

## An export is documented in the same change

Update three places by hand: the [README](../../README.md) when a newcomer meets it, its page
in this manual, and `skills/studio-manifest/`. None is generated, so nothing warns you about a
stale one.

A public name keeps a one-line description. Other comments are rare, and say their kind:
`invariant:`, `hazard:`, `outside:` or `value:`.

## One file configures the tools

`studio.config.ts` says this is a Node library tested with `@jterrazz/test`. `make fix` writes
each tool's config from it, so never edit those by hand.

It holds one exception: this package may name `@jterrazz/test`, for the audit's types. The
exception covers every file, because it cannot name one import path. So it is up to you and
your reviewer to keep it to `import type`, in `src/index.testing.ts` and `src/audit/`. A real
import would send a test tool to every live site.

## Two versions are held above what a tool asks for

`overrides` in `package.json` lifts `semver` and `qs`. The tools we use here still ask for a version with a
known flaw. Remove a line once its tool has moved on:

| Line                 | Remove it when                                                          |
| -------------------- | ----------------------------------------------------------------------- |
| `dependency-cruiser` | `@jterrazz/typescript` brings `dependency-cruiser` 18.8 or later        |
| `typed-rest-client`  | Stryker, which runs the mutation, brings one that asks for a fixed `qs` |

`npm audit` still names `minimatch` 10. Only version 11 fixes it, and Stryker asks for 10. It reads only this
repository's own patterns, and none of it is in the published package.

## Next

- [Test](test.md) shows how your change is proved on a real consumer.
- [Architecture](../concepts/architecture.md) explains why the model and the standards are apart.
