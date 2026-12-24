# Questions for Renan

The site reads well without these answers. Each one says where the answer goes. When a text exists in two languages, fill in both.

## Before it goes online

1. **What is the site's address?** I used `https://renan.northedge.app`, which is a guess. It appears in canonical links, the sitemap and link previews.
   Where: `site` in `astro.config.mjs`, and `docs/profile-README.md`.
2. **Is the first-person text true to you?** I wrote it from your GitHub profile, your READMEs and your sites. Please read `src/i18n/en.ts` and `src/i18n/pt.ts`, above all `hero`, `work`, `does` and `about`.
3. **"Where I come from … there's a river that now and then runs backwards": is that fair?** Your profile says you're proud of your Amazonian roots, not which town you're from. If your river has no pororoca, or you'd like to name the town, change it.
   Where: `hero.waveNote` and `about.paragraphs` in `src/i18n/en.ts` and `pt.ts`.
4. **How exactly should your home be described?** Now: "near Moncton, Canada" and "near Moncton, New Brunswick". It could be Moncton, Dieppe, Riverview or Greater Moncton.
   Where: `hero.intro`, `about.paragraphs` and `meta.description` in both language files.
5. **Is "Eu faço coisas legais" how you would say "I build nice things"?** Your profile has only the English sentence.
   Where: `hero.lines` in `src/i18n/pt.ts`. Keep it in three short pieces.
6. **Are you still at Comuniverse, with that title?** The site says "Software developer with a pinch of UX and UI design, at Comuniverse", as your profile does. But the address comuniverse.com.br doesn't exist any more, so the name has no link here. The link in your current GitHub profile is broken too.
   Where: first item of `about.facts` in both language files; name and link in `job` in `src/config/site.ts`; `docs/profile-README.md`.
7. **Is northedge.app online yet?** The site links to it in About and in the footer, and so does the profile README. When I checked, it had no valid certificate. Put Northedge online first, or take the link out for now.
   Where: `studio` in `src/config/site.ts`.
8. **Which e-mail address should be public?** The one in your GitHub account settings isn't the one on this site. The site uses renanrochadev@gmail.com. If you want only that one to be public, change it at github.com/settings/profile.

## Sections that appear when you fill them in

9. **Where have you worked, and when?** Place, title, from, to, and a sentence about each.
   Where: `experience` in `src/config/site.ts`. Example: `{ from: '2023', place: 'Company', url: 'https://…', title: { en: '…', pt: '…' }, text: { en: '…', pt: '…' } }`. Leave out `to` for a job you still have.
10. **Where did you study?** Same shape.
    Where: `education` in `src/config/site.ts`.
11. **Do you have a portrait you like?** Best at 1200 pixels or wider, upright.
    Where: save it as `src/assets/portrait.jpg`, import it at the top of `src/config/site.ts`, and set `portrait: { src: portrait, alt: { en: '…', pt: '…' } }`.
12. **Are you open to freelance work or job offers?** One sentence, shown beside your e-mail address.
    Where: `availability` in `src/config/site.ts`, for example `{ en: 'Open to freelance work.', pt: 'Aberto a trabalhos freelance.' }`.
13. **What did you learn from each project?** This is the part only you can write. Two or three sentences each, starting with the projects you're proudest of.
    Where: `learned` under `text.en` and `text.pt` in each file of `src/content/projects/`. The section "What I learned" appears by itself.
14. **Would you like to write?** One Markdown file is enough: `src/content/notes/en/my-post.md` or `pt/`, with `title`, `description` and `date`. The Writing section and the RSS feed appear with the first one.

## About the projects

15. **Reviver: what was your part, who else worked on it, and in which years?** The README doesn't say, so the page doesn't either.
    Where: a new section in `src/content/projects/reviver.yaml`.
16. **Reviver: do you have the original screenshots?** The ones in the README are 160 pixels wide, so they're shown small.
    Where: `src/assets/work/reviver-*.webp`.
17. **Are the "Built with" lines right?** Radis, Remynd, Vagante and Zura have private repositories. I took theirs from the code on your computer, so please also confirm that you're happy to show them.
    Where: `built` in `radis.yaml`, `remynd.yaml`, `vagante.yaml` and `zura.yaml`.
18. **Princess Learning: may the page say who you made it for?** I left that out on purpose.
    Where: `text` in `src/content/projects/princess-learning.yaml`.
19. **Do you want to say how you work with AI?** The site says that Vagante uses Claude, and nothing about how the projects or this site were made.
    Where: `footer.made` in both language files, or a new item in `does.items`.
20. **Events Moncton: what is its new address, once it's rebuilt?** The page shows the 2024 version and says "Being rebuilt".
    Where: `status`, `url` and `shots` in `src/content/projects/events-moncton.yaml`.

## Housekeeping

21. **Which licence do you want?** `LICENSE` is still the Apache 2.0 text that came with the old template. It would let anyone reuse your texts and screenshots too. You may prefer it for the code only, or no licence.
22. **French?** The site is ready for it. It needs a translation you trust: see "Add French" in the README.

## The contact and privacy pages

23. **Are the six answers on the contact page true?** I took them from the rest of the site. Two say a little more: that the work happens online, and that somebody who writes to Northedge works with you.
    Where: `questions` in both language files.
24. **Is the privacy page right about you?** It says that you're the person in charge of personal information, that Google hosts your mailbox, that you delete a message when asked, and that you answer within 30 days.
    Where: `src/i18n/privacy.ts`.
25. **Which mailbox should the form write to?** The site shows renanrochadev@gmail.com, but the form sends to support@northedge.app unless the secret `CONTACT_TO` says otherwise. See "The contact form" in the README.
