# Projections

What you declare, and exactly what each function gives back. The values come from
`src/model/` and `src/projections/`.

## What you declare

`defineSite` takes:

| Field                  | Means                                                               |
| ---------------------- | ------------------------------------------------------------------- |
| `address`              | Your one address, with no slash at the end                          |
| `languages`            | `all`, `main`, and `prefixMain` (off by default)                    |
| `identity`             | The result of `person`, below                                       |
| `voice.description`    | One sentence about the site                                         |
| `sharing.card.image`   | The path of the image shown when your site is shared                |
| `discovery.hidden`     | Path prefixes crawlers should leave alone                           |
| `discovery.aiCrawlers` | `'welcome'` or `'blocked'`                                          |
| `channels`             | Whether you publish a `feed` (`/feed.xml`) and `llms` (`/llms.txt`) |
| `images.license`       | Optional. The license address of the images you publish             |

`person` takes `name`, `headline` (for people), `occupation` (for machines) and `profiles`
(your public accounts), then optionally `contact`, `portrait` and `topics`.

`page` takes `kind`, `path` (without a language), `title`, `description`, `locales`, and
optionally `dates.modified`.

## Addresses

| Function                     | Gives                                                         |
| ---------------------------- | ------------------------------------------------------------- |
| `urlFor(site, path, locale)` | The full address: `https://example.com/fr/about`              |
| `alternatesFor(site, page)`  | One address per language the page exists in, plus `x-default` |

The main language has no prefix unless `languages.prefixMain` is `true`. `x-default` is the
main language's address. It is left out when the page does not exist in that language, so no
link leads to a missing page.

## Sitemap

`projectSitemap(site, pages)` gives one entry per page and per language. A page with no
language gives none.

```text
{
  url: 'https://example.com/fr/articles/first-engine',
  alternates: { languages: {
    en: 'https://example.com/articles/first-engine',
    fr: 'https://example.com/fr/articles/first-engine',
    'x-default': 'https://example.com/articles/first-engine'
  } },
  changeFrequency: 'monthly',
  priority: 0.8,
  lastModified: 2026-05-09T00:00:00.000Z
}
```

`lastModified` appears only when you give `dates.modified`. An invented date would teach
search engines to ignore yours. The rest comes from the kind, in `KIND_DEFAULTS`:

| Kind         | Priority | Change frequency |
| ------------ | -------- | ---------------- |
| `home`       | 1        | weekly           |
| `collection` | 0.9      | weekly           |
| `article`    | 0.8      | monthly          |
| `software`   | 0.7      | monthly          |
| `gallery`    | 0.6      | monthly          |
| `profile`    | 0.5      | monthly          |

## Robots

`projectRobots(site)` gives `{ rules, sitemap }`. The first rule, for every crawler, allows
`/` and hides your `discovery.hidden` paths. `sitemap` is `<address>/sitemap.xml`.

With `aiCrawlers: 'blocked'`, seven more rules each close the whole site to one crawler:
`anthropic-ai`, `ChatGPT-User`, `ClaudeBot`, `Google-Extended`, `GPTBot`, `OAI-SearchBot`
and `PerplexityBot`. With `'welcome'`, none is named.

## Identity

Search engines meet your name on many pages. A stable identifier tells them it is one
person. The output is JSON-LD, a block of data for machines inside a page.

| Function                     | Gives                                                                         |
| ---------------------------- | ----------------------------------------------------------------------------- |
| `projectIdentityGraph(site)` | The site and the person together. Put it once, in your root layout            |
| `projectWebSite(site)`       | The site alone, with its languages, published by the person                   |
| `projectPerson(site)`        | The person alone. `email`, `image` and `knowsAbout` only if you declared them |
| `projectAuthorRef(site)`     | A short reference to the person, to sign an article with                      |
| `personId(site)`             | `<address>/#person`                                                           |
| `websiteId(site)`            | `<address>/#website`                                                          |

## Image credits

`projectImageObject(site, options)` gives the data of one image, credited to you. The options
are `contentUrl`, `description` and `acquireLicensePage`, the page where someone gets the
right to use it.

`creditText` and `copyrightNotice` carry your name, and `license` is the `images.license` of
your site. Google recommends both license fields on a credited image, and Search Console warns
when one is missing. So a site that declares no `images` gets an error here, not a warning
weeks later:

```text
projectImageObject needs a license:
declare `images: { license }` on defineSite
```

## llms.txt

`projectLlms(site, pages)` gives the text of an index for AI assistants, in the
[llms.txt](https://llmstxt.org) format: your name, your description, then your pages.

- `## Articles` lists the `article` pages, and `## Experiments` the `software` ones. An empty
  section is left out, and other kinds are not listed.
- Each page is linked once, in your main language, or else in its first one.
- `## Optional` ends the file: a photography link, your feed if you declared one, and each
  profile on `github.com`.

> [!WARNING]
> Two parts are still written for jterrazz.com: the paragraph under the description, and the
> `/photographs` link. Every site gets them as they are, so read the output before you serve it.

## Types

Each function's input and output has an exported type: `SiteDefinition`, `PageDefinition`,
`PageKind`, `PageProvider`, `SitemapEntry`, `RobotsProjection`, `IdentityGraph`, `PersonNode`,
`PersonRef`, `WebSiteNode`, `ImageObjectNode`, `ImageObjectOptions`.
