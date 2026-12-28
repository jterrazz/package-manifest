# @jterrazz/manifest

You describe your website once, and this package writes what search engines and
AI assistants read about it. Then it checks that the live site really says so.

## Why it exists

A site introduces itself to machines in many places: a sitemap, `robots.txt`, a
hidden block saying who the author is, the French address of each page. Each is
usually written by hand, in its own file.

They drift apart, and nothing looks broken. You move to a new domain, the pages
work, and the sitemap still lists the old address. Google finds out before you do.

## How it works

One file states the facts: your address, your name, your languages. Everything
else is computed from it, so two places cannot disagree.

```text
     manifest.config.ts
  who you are, where you live
             │
             ▼
  sitemap, robots.txt, llms.txt,
      identity, image credits
             │
             ▼
         your live site
             │
             ▼
  the audit: eleven tests, does the
   site say what the file says?
```

- **The functions are plain.** Each takes your declaration and returns data or
  text. They work with any framework, and none reads your content.
- **The audit is a set of tests** you run on your built or deployed site.
  Pass a site handle with `fetch` and `visit` and your own test runner.
  [The eleven rules](docs/reference/audit.md).

## Try it

You need Node 24 or later.

```sh
npm install @jterrazz/manifest
```

```ts
// manifest.config.ts
import { defineSite, person } from '@jterrazz/manifest';

export const site = defineSite({
    address: 'https://example.com',
    languages: { all: ['en', 'fr'], main: 'en' },
    identity: person({
        name: 'Ada Lovelace',
        headline: 'Engineer',
        occupation: 'Software engineer',
        profiles: ['https://github.com/ada'],
    }),
    voice: { description: 'Notes on engines and numbers.' },
    sharing: { card: { image: '/og.png' } },
    discovery: { hidden: ['/api/'], aiCrawlers: 'welcome' },
    channels: { feed: true, llms: true },
});
```

```ts
// try.ts
import { projectRobots } from '@jterrazz/manifest';

import { site } from './manifest.config.ts';

console.log(JSON.stringify(projectRobots(site), null, 2));
```

```sh
node try.ts
```

```json
{
    "rules": [
        {
            "allow": "/",
            "disallow": ["/api/"],
            "userAgent": "*"
        }
    ],
    "sitemap": "https://example.com/sitemap.xml"
}
```

[Getting started](docs/start/getting-started.md) goes on from here, to a page in
your sitemap and an audit of your site.

## Find your way

| You want to                     | Read                                             |
| ------------------------------- | ------------------------------------------------ |
| Describe your site and audit it | [Getting started](docs/start/getting-started.md) |
| Know what each function gives   | [Projections](docs/reference/projections.md)     |
| Understand a rule that fails    | [Audit](docs/reference/audit.md)                 |
| Understand how it is built      | [Architecture](docs/concepts/architecture.md)    |
| Change this package             | [Develop](docs/guides/develop.md)                |
| See every page                  | [The map](docs/README.md)                        |

What a tool cannot judge, such as a good title or content worth citing, is written as
skills for coding agents, in [`skills/`](skills/).

## License

[MIT](LICENSE)
