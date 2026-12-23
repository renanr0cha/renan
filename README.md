# renan

The personal website of Renan Rocha, software engineer and designer. In English and Brazilian Portuguese.

The idea: the Petitcodiac in Moncton and the Amazon are both wide brown rivers where the tide sends a wave upstream. On the home page that wave runs through the headline and turns one language into the other. You can drag it by the buoy. The same curve, `bore()` in `src/lib/bore.ts`, draws the logo, the favicon and every shoreline on the site.

It's a static [Astro](https://astro.build) site. No cookies, no trackers, and nothing loaded from other servers.

## Run it

You need Node 24 (see `.node-version`).

```sh
npm ci
npm run dev      # http://localhost:4321, updates while you edit
npm run check    # types
npm run build    # writes dist/
npm test         # checks dist/: links, languages, policy, weight
npm run serve    # http://localhost:4330, dist/ with the real security headers
```

## Change the content

| What | Where |
| --- | --- |
| Name, links, jobs, studies, portrait, availability | `src/config/site.ts` |
| Every text on the home page and in the menus | `src/i18n/en.ts` and `src/i18n/pt.ts` |
| Projects | one file each in `src/content/projects/` |
| Screenshots | `src/assets/work/` |
| Writing | `src/content/notes/en/` and `src/content/notes/pt/` |

Jobs, studies, portrait, availability, "What I learned" and Writing are hidden until they have content. `docs/CONTENT-QUESTIONS.md` lists what is still missing.

**Add a project.** Copy a file in `src/content/projects/`. The build tells you if a field is missing. For the picture shown when someone shares the link, run `scripts/previews.mjs`; for the picture to travel between pages, add its line to "One page flows into the next" in `src/styles/global.css`.

**Write something.** Create `src/content/notes/en/my-post.md`:

```md
---
title: My post
description: One sentence about it.
date: 2027-01-15
---
```

The Writing section, the page and the RSS feed appear by themselves. Give the Portuguese version the same file name and the two are linked. `draft: true` keeps a post out.

**Add French.** Write `src/i18n/fr.ts` in the shape of `en.ts`, register it in `src/i18n/index.ts` (`LOCALES` and `dictionaries`), add `fr` to the sitemap in `astro.config.mjs`, and give each project an `fr:` text. The header and the wave assume two languages, so look at `Header.astro` and `Hero.astro` as well.

## Put it online

`dist/` is plain files, so any host will do. Two settings, both optional:

- `SITE_URL`: the address, without a path. Default `https://renan.northedge.app`.
- `BASE_PATH`: the folder, if there is one. Default `/`.

**Docker.** `docker build --build-arg SITE_URL=https://example.com -t renan .` makes an nginx image that listens on 8080, answers `/healthz`, runs without root, and sends the headers in `hosting/security-headers.conf`.

**GitHub Pages.** For `https://renanr0cha.github.io/renan/`:

```sh
SITE_URL=https://renanr0cha.github.io BASE_PATH=/renan npm run build
BASE_PATH=/renan npm test
```

Pages can't send headers, so the content security policy is also in each page.

## Looking after it

- CI runs the audit, types, build and checks on every pull request. Dependabot opens one grouped pull request a week for each of npm, GitHub Actions and Docker.
- `overrides` in `package.json` lifts three packages deep inside Astro's SVG tool to versions without known problems. Remove them when `npm audit` is clean without them.
- `scripts/icons.mjs` draws the favicon. `scripts/previews.mjs` photographs the pages for `public/og/`.

## Credits

- [Hepta Slab](https://github.com/mjlagattuta/Hepta-Slab) and [Radio Canada](https://github.com/cbcrc/radiocanadafonts), both under the SIL Open Font License 1.1. The files here are reduced to Latin letters. Licences: `src/assets/fonts/`.
- Heights of the waves: [City of Moncton](https://www.moncton.ca/en/things-do/tidal-bore) and [Wikipedia](https://en.wikipedia.org/wiki/Pororoca).
- Screenshots are of Renan's own projects, with sample data.
