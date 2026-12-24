/**
 * The facts of each page as schema.org data, for search engines and assistants.
 * Only say here what the page says too. No ratings and no reviews: there are none.
 */
import { homePath, t, workPath, type Locale } from '../i18n';
import { person } from '../config/site';
import { storyOf, type Project } from './content';

const full = (path: string) => new URL(path, import.meta.env.SITE).href;
const home = full(homePath('en'));
const ME = { '@type': 'Person', '@id': `${home}#renan`, name: person.name, url: home };

/** The address Northedge's own pages give the studio, so search engines see one organization */
const STUDIO = `${person.studio.url}#organization`;

export const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes });

export function profile(locale: Locale) {
  const d = t(locale), url = full(homePath(locale));
  return graph(
    {
      '@type': 'ProfilePage', '@id': `${url}#page`, url, name: d.meta.title, inLanguage: d.lang, isPartOf: { '@id': `${url}#website` },
      mainEntity: {
        ...ME,
        jobTitle: d.meta.role,
        description: d.meta.description,
        email: person.email,
        nationality: { '@type': 'Country', name: 'Brazil' },
        address: { '@type': 'PostalAddress', addressLocality: person.place.city, addressRegion: person.place.region, addressCountry: person.place.country },
        knowsAbout: person.skills,
        knowsLanguage: ['pt-BR', 'en'],
        worksFor: { '@id': STUDIO },
        sameAs: person.links.map((l) => l.url),
      },
    },
    { '@type': 'WebSite', '@id': `${url}#website`, name: person.name, url, inLanguage: d.lang, author: { '@id': ME['@id'] } },
    { '@type': 'Organization', '@id': STUDIO, ...person.studio, founder: { '@id': ME['@id'] } },
  );
}

export function software(project: Project, locale: Locale) {
  const p = project.data, story = storyOf(project, locale), url = full(workPath(locale, project.id));
  const web = p.browser || p.type === 'WebApplication';
  return graph(
    {
      '@type': p.type === 'VideoGame' ? ['VideoGame', web ? 'WebApplication' : 'MobileApplication'] : p.type,
      '@id': `${url}#project`, name: p.name, description: story.line, url: p.url ?? url, mainEntityOfPage: url, image: full(`/og/${project.id}.jpg`),
      applicationCategory: p.category, operatingSystem: web ? 'Any' : p.os,
      ...(p.free && { isAccessibleForFree: true }), ...(p.code && { sameAs: p.code }),
      creator: ME,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [[person.name, full(homePath(locale))], [p.name, url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
    },
  );
}

/** Answers without their links */
const plain = (html: string) => html.replace(/<[^>]+>/g, '');
export const contactPage = (url: string, name: string, questions: [string, string][]) => graph(
  { '@type': 'ContactPage', url: full(url), name, about: ME },
  { '@type': 'FAQPage', url: full(url), mainEntity: questions.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: plain(answer) } })) },
);
