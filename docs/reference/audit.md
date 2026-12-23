# Audit

Eleven tests that compare your live site with what you declared, and what to look at when one
fails. [Getting started](../start/getting-started.md#4-check-the-real-site) shows how to run
them.

```ts
audit.website(website, site, { expect, test });
```

`website` comes from `specification.website()` of `@jterrazz/test`, `site` is your
declaration, and `expect` and `test` are vitest's.

There are no options, and no list of rules to skip. Your declaration decides: say
`feed: false`, and the audit expects `/feed.xml` to answer 404. A skip list would let the file
and the site disagree in silence.

## The rules

| Rule                                 | Passes when                                                                        |
| ------------------------------------ | ---------------------------------------------------------------------------------- |
| `manifest/canonical-host`            | The homepage answers 200, and says its address is `<address>/`                     |
| `manifest/hreflang-self-and-default` | The homepage links every language you declared, and `x-default` is `<address>/`    |
| `identity/single-person`             | The homepage describes exactly one person, `<address>/#person`, with your name     |
| `identity/named-in-title`            | Your name is in the homepage title                                                 |
| `discovery/robots-serves-sitemap`    | `robots.txt` answers 200, names `<address>/sitemap.xml` and hides each hidden path |
| `discovery/ai-crawlers-policy`       | `robots.txt` names `GPTBot` when you chose `blocked`, and not otherwise            |
| `channels/llms-index`                | `llms.txt` answers 200 and holds `# <name>` if declared, and 404 if not            |
| `channels/feed`                      | `/feed.xml` answers 200 if declared, and 404 if not                                |
| `sharing/card-reachable`             | The homepage's `og:image` is your card, and the card answers 200                   |
| `images/credit-licensed`             | Every credited image has a license, and a page to acquire it                       |
| `quality/console-silence`            | The homepage opens in a browser with no console error                              |

## Read a failure

The rule's name comes first, then what you declared (`-`) and what the site said (`+`):

```text
discovery/robots-serves-sitemap
-   "namesSitemap": true,
+   "namesSitemap": false,
    "status": 200,
-   "unhidden": [],
+   "unhidden": [
+     "/go/",
+   ],
```

This `robots.txt` forgets the sitemap, and leaves `/go/` open. The usual cause is a file
written by hand that should come from [a projection](projections.md).

## What it reads, and what it cannot see

- **The page as the server sends it.** It follows redirects and runs no script, like a simple
  crawler. A tag added later by JavaScript is not seen. Only `quality/console-silence` uses a
  browser, once.
- **The homepage, mostly.** Images live elsewhere, so `images/credit-licensed` also reads each
  page listed in `/sitemap.xml`, and names the page beside the image. It does not follow a
  sitemap that points to other sitemaps. A page the sitemap forgets is not checked.
- **An unprefixed homepage.** Two rules expect it at `<address>/`. With `prefixMain: true`,
  your addresses start with `/en/`, and those rules do not follow.

An image counts as credited when it carries `creator`, `creditText`, `copyrightNotice` or
`license`. It then needs both `license` and `acquireLicensePage`.

## What it needs

`@jterrazz/test` 19, vitest and Playwright's Chromium, installed as development dependencies of
your site. This package declares none of them, so
[your production site stays free of them](../concepts/architecture.md#the-audit-adds-nothing-to-your-site).
