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
  /** No link: comuniverse.com.br did not exist any more in December 2026. Add `url` if there is a new address. */
  job: { name: 'Comuniverse' } as { name: string; url?: string },
  /** For search engines. The same tools as in `does` in src/i18n. */
  skills: ['Product design', 'User interface design', 'TypeScript', 'React', 'Next.js', 'Vue', 'Nuxt', 'Astro', 'React Native', 'Expo', 'Node.js', 'SQL databases', 'Elixir', 'Godot', 'three.js'],
  studio: { name: 'Northedge', url: 'https://northedge.app/' },

  /** Put a file in src/assets/ and import it here to show a portrait beside "Two rivers" */
  portrait: null as null | { src: ImageMetadata; alt: Translated },

  /** One sentence beside the contact details, for example "Open to freelance work from March." */
  availability: null as null | Translated,

  /** Newest first. The section appears with the first entry. */
  experience: [] as Job[],
  education: [] as Job[],
};
