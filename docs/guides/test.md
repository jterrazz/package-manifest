# Test

Prove your change the way a site meets it: the package is packed, installed in an empty project
and run there.

```sh
make test
```

A file missing from the package then fails here, and not in someone's site. After an edit, use
`make test` or run `make build` first: a spec run alone tests the previous build.

## What each spec proves

`specs/cli/` holds them all. Each copies a small project from its `__fixtures__/consumer/`.

| Spec                       | Proves                                                                               |
| -------------------------- | ------------------------------------------------------------------------------------ |
| `node/urls.spec.ts`        | When an address has a language prefix, and when `x-default` exists                   |
| `node/identity.spec.ts`    | One site, one person, stable identifiers, optional fields only when declared         |
| `node/images.spec.ts`      | An image carries the declared license, and a site with none is refused               |
| `node/sitemap.spec.ts`     | One entry per page and language, each kind's priority, no invented date              |
| `node/robots.spec.ts`      | Hidden paths, and one closed door per AI crawler under `blocked`                     |
| `node/llms.spec.ts`        | Articles and software, in a language each exists in, optional lines only if declared |
| `tsc/declarations.spec.ts` | A TypeScript consumer compiles, and wrong calls are refused                          |
| `vitest/audit.spec.ts`     | Every rule passes on a healthy site, and fails on a broken one, with its evidence    |

## The audit is tested on small sites

`vitest/audit.spec.ts` starts a static server on folders of pages. The variable `SITE` picks
which, laid over each other:

| `SITE` holds | It serves or declares                                           |
| ------------ | --------------------------------------------------------------- |
| `healthy`    | A site that says what it declared. The default, with `channels` |
| `channels`   | An `llms.txt` and a feed                                        |
| `broken`     | A site that breaks all eleven rules                             |
| `welcoming`  | A site open to AI crawlers                                      |
| `quiet`      | No folder: it declares both channels off                        |

So each rule is seen passing and failing. A rule that never fails would prove nothing.

If it cannot find a browser, install the one your lockfile asks for:
`npx playwright install --only-shell chromium`.

## Accept a new expected result

When a behaviour changes on purpose, let the tool rewrite the result kept in the spec:

```sh
make build
TEST_UPDATE=1 npx vitest run <spec>
```

Then read the diff. Every line in it is a behaviour your users will see change.

## When you may write a smaller test

Almost never. The projections are pure functions, yet an odd case costs one line in a consumer
script and one in its result. A test of a single module is kept for an algorithm with many edge
cases, or a failure no consumer can provoke.

## When a planted fault survives

`make mutation` changes your lines on purpose and runs the specs on each change. A fault no test
notices fails the check: add the missing case. Measure a whole branch, or every source line, with:

```sh
npx typescript mutation --since <commit>
npx typescript mutation --mutate "$(ls src/*.ts src/*/*.ts | sed 's/$/:1-400/' | paste -sd, -)"
```

## Next

- [Develop](develop.md) says where the code of your change goes.
- [Audit](../reference/audit.md) describes the rules under test.
