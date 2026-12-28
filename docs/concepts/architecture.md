# Architecture

Your site is described in your words, then translated into each standard. Keeping the two
apart is why you never write "hreflang", and why a new standard costs you nothing.

## Follow one article to Google

You publish "The first engine" in English and French. Your code lists it as a page of kind
`article`, at `/articles/first-engine`, in `en` and `fr`. That is all you say.

```text
    your content
         │ you list the pages
         ▼
  the model: what exists
  "an article, in en and fr"
         │ translated by
         ▼
  the projections: one per standard
  sitemap │ robots │ llms │ JSON-LD
         │ served by your site
         ▼
  the audit reads it back
```

1. `projectSitemap` gives two addresses, each naming the other, at priority 0.8, because
   that is what an article gets.
2. `projectLlms` lists the English one, your main language.
3. Your site serves both. Google reads the first, an assistant the second.
4. The audit fetches your site as a stranger would, and compares it with what you declared.

## The model says what you mean

`src/model/` holds `defineSite`, `person`, `page` and the rules for addresses. It names no
standard: no Open Graph, no schema.org, no sitemap. Standards change, and your
declaration should not have to.

It also holds only what something reads. A field nothing reads would look like it works,
and do nothing.

Every page has one of six kinds: `home`, `article`, `collection`, `software`, `gallery`,
`profile`. One table, `KIND_DEFAULTS`, turns a kind into a sitemap priority and frequency,
so you decide that once and never per page.

## The projections speak the standards

`src/projections/` has one file per surface: `json-ld.ts`, `sitemap.ts`, `robots.ts` and
`llms.ts`. Each reads the model. The model never reads them.

All of them ask the same file, `src/model/urls.ts`, for an address. That is how the sitemap
and the language links cannot disagree.

## Your content stays yours

The package never opens your files or your database. You write a `PageProvider`, a function
that lists your pages, and pass the list on. Any framework and any content source fit.

## The audit adds nothing to your site

There are two imports:

| Import                       | Source                 | Holds                         |
| ---------------------------- | ---------------------- | ----------------------------- |
| `@jterrazz/manifest`         | `src/index.ts`         | The model and the projections |
| `@jterrazz/manifest/testing` | `src/index.testing.ts` | The audit, `audit.website`    |

Give the audit your own `test` and `expect`, and a website handle with `fetch` and `visit`.
The audit reads the status, redirect location and text from a fetch, and browser errors
from a visit. Its declarations need no test framework or peer dependency.

That is deliberate. npm counts an installed peer, even an optional one, as a production
dependency, so your live site would carry a whole test toolchain.

`src/audit/markup.ts` reads the served HTML for the rules. It runs no script, like a crawler.

## Next

- [Projections](../reference/projections.md) gives the exact output of each function.
- [Audit](../reference/audit.md) lists the rules that read it back.
- [Develop](../guides/develop.md) says where a new file goes in this layout.
