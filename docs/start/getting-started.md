# Getting started

In four steps, your site describes itself from one file, and a test tells you the
day it stops being true.

You need Node 24 or later, and the `manifest.config.ts` of the [README](../../README.md#try-it)
at the root of your site.

## 1. List your pages

The package never reads your content, so you tell it which pages exist:

```ts
// pages.ts
import { page } from '@jterrazz/manifest';

export const pages = [
    page({
        kind: 'article',
        path: '/articles/first-engine',
        title: 'The first engine',
        description: 'How it counts.',
        locales: ['en', 'fr'],
        dates: { modified: '2026-05-09' },
    }),
];
```

In a real site, a small function builds this list from your files or your database. Give
only the languages a page really exists in: a French address that answers 404 is worse
than none.

## 2. Turn them into a sitemap

```ts
import { projectSitemap } from '@jterrazz/manifest';

const entries = projectSitemap(site, pages);
console.log(entries.map((entry) => entry.url));
```

```text
[
  'https://example.com/articles/first-engine',
  'https://example.com/fr/articles/first-engine'
]
```

One page, two addresses. Each entry also names the other language's address, a priority
and the date of the last change.

## 3. Serve it

The functions give data. Your site turns it into a response, in its own routes. For
`robots.txt`, that is:

```ts
import { projectRobots } from '@jterrazz/manifest';

const { rules, sitemap } = projectRobots(site);
const blocks = rules.map((rule) =>
    [
        `User-agent: ${rule.userAgent}`,
        ...(rule.allow ? [`Allow: ${rule.allow}`] : []),
        ...(rule.disallow ?? []).map((path) => `Disallow: ${path}`),
    ].join('\n'),
);
const text = [...blocks, `Sitemap: ${sitemap}`].join('\n\n');
```

```text
User-agent: *
Allow: /
Disallow: /api/

Sitemap: https://example.com/sitemap.xml
```

Then put the result of `projectIdentityGraph(site)`
once in your layout, as JSON in a `<script type="application/ld+json">`.

## 4. Check the real site

The audit runs with [`@jterrazz/test`](https://github.com/jterrazz/package-test), version
19, and vitest. One rule opens a page in Chromium, through Playwright, without a window.

```sh
npm install --save-dev \
  @jterrazz/test vitest playwright
npx playwright install --only-shell chromium
```

```ts
// specs/website/manifest.spec.ts
import { audit } from '@jterrazz/manifest/testing';
import { specification } from '@jterrazz/test';
import { afterAll, expect, test } from 'vitest';

import { site } from '../../manifest.config.js';

const { cleanup, website } = await specification.website({
    server: { command: 'npm start', ready: '/' },
});
afterAll(cleanup);

audit.website(website, site, { expect, test });
```

The command starts your site on the port given in `PORT`. Run `npx vitest run`, and each
fact you declared is a test. A failure names what it found:

```text
manifest/canonical-host
-   "canonical": "https://site.test/",
+   "canonical": "https://www.site.test/",
```

Here the site says its address is `www.site.test`, and the declaration says otherwise.
[Website specs](https://github.com/jterrazz/package-test/blob/main/docs/guides/website-specs.md)
shows how to point the same tests at a site already running.

## Next

- [Audit](../reference/audit.md) says what each rule checks, and how to repair it.
- [Projections](../reference/projections.md) lists every function and what it gives.
