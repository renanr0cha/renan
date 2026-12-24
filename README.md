# renan

The personal website of Renan Rocha, software engineer and designer. In English and Brazilian Portuguese.

The idea: the Petitcodiac in Moncton and the Amazon are both wide brown rivers where the tide sends a wave upstream. On the home page that wave runs through the headline and turns one language into the other. You can drag it by the buoy. The same curve, `bore()` in `src/lib/bore.ts`, draws the logo, the favicon and every shoreline on the site.

It's a static [Astro](https://astro.build) site.

## Run it

You need Node 24 (see `.node-version`).

```sh
npm ci
npm run dev      # http://localhost:4321, updates while you edit
npm run check    # types
npm run build    # writes dist/
npm test         # checks dist/ (links, languages, policy, weight) and the contact form's Worker
npm run serve    # http://localhost:4330, dist/ with the real headers and 404 page
```

## Change the content

| What | Where |
| --- | --- |
| Name, links, jobs, studies, portrait, availability | `src/config/site.ts` |
| Every text on the home page and in the menus | `src/i18n/en.ts` and `src/i18n/pt.ts` |
| Projects | one file each in `src/content/projects/` |
| Screenshots | `src/assets/work/` |
| Counting visits, the contact form's key | `src/config/settings.mjs` |
| The privacy page | `src/i18n/privacy.ts` |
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

**Add French.** Write `src/i18n/fr.ts` in the shape of `en.ts`, register it in `src/i18n/index.ts` (`LOCALES` and `dictionaries`), add its contact addresses to `worker/contact.js`, give each project an `fr:` text and translate `src/i18n/privacy.ts`. The header and the wave assume two languages, so look at `Header.astro` and `Hero.astro` as well.

## Put it online

Cloudflare serves `dist/` from a Worker called `renan-site`, set up in `wrangler.jsonc`. The headers and the caching are in `public/_headers`.

```sh
npx wrangler deploy --dry-run   # builds, and says what would be sent
npx wrangler dev                # the built site on Cloudflare's own local server
npx wrangler deploy             # puts it online
```

The address is one setting: `site` in `astro.config.mjs`, or `SITE_URL` when building. Attach the same address to the Worker under Settings > Domains & Routes.

## Counting visits

`analyticsToken` in `src/config/settings.mjs` is the token of a Cloudflare Web Analytics site, set up as "JS snippet". While it's empty, nothing is counted and nothing is loaded. With a token, the build adds Cloudflare's script to every page, allows its two addresses in the content security policy, and adds a paragraph to the privacy page.

It uses no cookies and keeps nothing on the visitor's device, so the site has no consent banner. That changes with anything that does: Google Analytics, a Meta or LinkedIn pixel, advertising tags, session recording, embedded video or chat. Quebec's Law 25 wants such tools off until the visitor turns them on, and the EU's rules want consent first. Add the banner before you add the tool.

## The contact form

The form on `/contact/` and `/pt/contato/` posts to `/api/contact`, which `worker/contact.js` answers. It checks the fields, a hidden field that only robots fill in, how many messages came from one address in a minute (5), and Cloudflare Turnstile. Then it sends one email from `noreply@northedge.app` through the `EMAIL` binding, with the visitor's address as reply-to. It stores nothing and logs only the code of an error, never what was written.

To turn it on:

1. Create a Turnstile widget for the site's address (mode "Managed") and put its site key in `turnstileSiteKey` in `src/config/settings.mjs`. While that's empty, the form opens the visitor's mail app with their words in it.
2. `npx wrangler secret put TURNSTILE_SECRET` with the widget's secret key. Without it every message is refused with a page that offers to send it by email.
3. `npx wrangler secret put CONTACT_TO` with the address that should get the messages. On Cloudflare's free plan it must be a verified destination address of the account (Email > Destination addresses). Without this secret the messages go to `support@northedge.app`, which works only once that address is verified too, or on a paid plan.

Turnstile needs JavaScript. Without it a visitor gets a page with their text and a link that opens it in their mail app, and nothing is sent.

To try it on this computer, with Turnstile's public test keys and no real email:

```sh
export TURNSTILE_SITE_KEY=1x00000000000000000000AA
npm run build && npm run serve
cp .dev.vars.example .dev.vars && npx wrangler dev
```

## Looking after it

- CI runs the audit, types, build and checks on every pull request. Dependabot opens one grouped pull request a week for each of npm and GitHub Actions.
- `overrides` in `package.json` lifts three packages deep inside Astro's SVG tool to versions without known problems. Remove them when `npm audit` is clean without them.
- `scripts/icons.mjs` draws the favicon. `scripts/previews.mjs` photographs the pages for `public/og/`.

## Credits

- [Hepta Slab](https://github.com/mjlagattuta/Hepta-Slab) and [Radio Canada](https://github.com/cbcrc/radiocanadafonts), both under the SIL Open Font License 1.1. The files here are reduced to Latin letters. Licences: `src/assets/fonts/`.
- Heights of the waves: [City of Moncton](https://www.moncton.ca/en/things-do/tidal-bore) and [Wikipedia](https://en.wikipedia.org/wiki/Pororoca).
- Screenshots are of Renan's own projects, with sample data.
