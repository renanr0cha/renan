/**
 * The facts about Renan that do not depend on the language.
 * Everything here is public already. What is still missing is listed in
 * docs/CONTENT-QUESTIONS.md: fill it in here and the page grows the section by itself.
 */
import type { Locale } from '../i18n';

type Translated = Partial<Record<Locale, string>> & { en: string };

export interface Job {
  /** Shown as written, for example "2023" or "Mar 2023" */
  from: string;
  /** Leave out while the job lasts */
  to?: string;
  place: string;
  url?: string;
  title: Translated;
  text?: Translated;
}

export const person = {
  name: 'Renan Rocha',
  email: 'renanrochadev@gmail.com',
  links: [
    { id: 'linkedin', label: 'LinkedIn', handle: 'renanr0cha', url: 'https://www.linkedin.com/in/renanr0cha/' },
    { id: 'github', label: 'GitHub', handle: 'renanr0cha', url: 'https://github.com/renanr0cha' },
    { id: 'x', label: 'X', handle: '@codingwithrenan', url: 'https://x.com/codingwithrenan' },
  ],
  /** For search engines. The pages say it in src/i18n. */
  place: { city: 'Dieppe', region: 'New Brunswick', country: 'CA' },
  /** For search engines. The same tools as in `does` in src/i18n. */
  skills: ['Product design', 'User interface design', 'TypeScript', 'React', 'Next.js', 'Vue', 'Nuxt', 'Astro', 'React Native', 'Expo', 'Node.js', 'SQL databases', 'Elixir', 'Godot', 'three.js'],
  studio: { name: 'Northedge', url: 'https://northedge.app/' },

  /** Names only. Say what was made for them only after asking. `url` only if the site opens and is certainly theirs. */
  clients: [
    { name: 'Sofistofish', url: 'https://www.sofistofish.com/' },
    { name: 'Comuniverse' }, // comuniverse.com.br is gone, and comuniverse.com belongs to another company
    { name: 'UNIFAP', full: 'Universidade Federal do Amapá', url: 'https://www.unifap.br/' },
    { name: 'UEAP', full: 'Universidade do Estado do Amapá' }, // www.ueap.edu.br didn't answer from Canada in December 2026
  ] as { name: string; full?: string; url?: string }[],

  /** Put a file in src/assets/ and import it here to show a portrait beside "Two rivers" */
  portrait: null as null | { src: ImageMetadata; alt: Translated },

  /** One sentence beside the contact details, for example "Open to freelance work from March." */
  availability: null as null | Translated,

  /** Newest first. The section appears with the first entry. */
  experience: [] as Job[],
  education: [] as Job[],
};
