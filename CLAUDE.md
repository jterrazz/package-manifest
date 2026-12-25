# Agent brief: `@jterrazz/manifest`

**Read [the constitution](CONSTITUTION.md) first.** It says what the maintainer expects of this project, and it wins
over the code and every other page. Never edit it: when a task goes against it, stop and ask.

This package owns the web presence manifest. Use `.` for the model and projections and `./testing` for `audit.website` through `specification.website()`. The platform's `manifest` Helm chart has a separate owner and deployment contract.

## Where knowledge lives (route here first)

The corpus is `docs/` + `README.md`, mapped by `docs/README.md`. Decisions this package alone took are in `docs/decisions/`. Do not duplicate it; link to it.

| Working on                                               | Read                            |
| -------------------------------------------------------- | ------------------------------- |
| the two entries, the model and projections boundary      | `docs/concepts/architecture.md` |
| the declaration, the gestures, where a new file goes     | `docs/guides/develop.md`        |
| wiring a site for the first time                         | `docs/start/getting-started.md` |
| the specs from the tarball, the audit spec, the mutation | `docs/guides/test.md`           |
| the release, and the test major                          | `docs/guides/release.md`        |
| what each projection produces                            | `docs/reference/projections.md` |
| the eleven audit rules                                   | `docs/reference/audit.md`       |

Domain knowledge (SEO, GEO, structured data, content reach) ships as agent skills in `skills/`, beside `studio-manifest` (wiring this package). They route into the corpus and never restate it.

## Setup and commands

The gestures (`make install`, which is `npm ci` and never a plain `npm install` that can rewrite the lockfile, then `make build`, `make lint`, `make fix`, `make test`, `make mutation`, `make check`) and what each runs are [Develop § See it work](docs/guides/develop.md#see-it-work)'s.

## Standing rule

A new or changed export reaches `README.md`, the relevant `docs/` page and the `skills/studio-manifest/` skill in the same change. None of the three is generated, so nothing else catches a stale one ([Develop](docs/guides/develop.md#an-export-is-documented-in-the-same-change)).
