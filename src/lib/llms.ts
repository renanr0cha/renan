/** llms.txt and llms-full.txt: the site as plain Markdown, for assistants that ask for it. */
import { contactPath, homePath, privacyPath, t, workPath } from '../i18n';
import { person } from '../config/site';
import { allProjects, storyOf } from './content';

const full = (path: string) => new URL(path, import.meta.env.SITE).href;
const md = (html: string) => html.replace(/<a href="([^"]+)">([^<]+)<\/a>/g, (_, href, text) => `[${text}](${full(href)})`);
const d = t('en');

const intro = `# ${person.name}

> ${person.name} is a Brazilian software engineer and designer in ${person.place.city}, ${person.place.region}, Canada, next to Moncton. He makes apps, websites and games, from the first sketch to the server. He founded ${person.studio.name} (${person.studio.url}) and publishes his own work under its name. He works remotely with clients anywhere, in English and Portuguese, and in any other language with a translator.

Contact: ${full(contactPath('en'))} or ${person.email}. Elsewhere: ${person.links.map((l) => `[${l.label}](${l.url})`).join(', ')}.

Clients and organizations he has worked with: ${person.clients.map((c) => (c.full ? `${c.name} (${c.full})` : c.name)).join(', ')}.`;

export async function short() {
  return `${intro}

## Projects

${(await allProjects()).map((p) => `- [${p.data.name}](${full(workPath('en', p.id))}): ${storyOf(p, 'en').line} ${d.status[p.data.status]}.${p.data.url ? ` Its site: ${p.data.url}` : ''}`).join('\n')}

## About

- [Home](${full(homePath('en'))}): what he builds, and with what
- [Contact](${full(contactPath('en'))}): a form, and answers to common questions
- [Em português](${full(homePath('pt'))}): the same site in Brazilian Portuguese

## Optional

- [Everything in one file](${full('/llms-full.txt')})
- [Privacy](${full(privacyPath('en'))})
`;
}

export async function long() {
  return `${intro}

# What he does

${d.does.items.map((item) => `- ${item.title}. ${item.text}`).join('\n')}
- ${d.open.title}. ${d.open.text}

# Projects

${(await allProjects()).map((p) => {
  const story = storyOf(p, 'en');
  return `## ${p.data.name}

${story.line} ${story.intro}

${story.sections.map((s) => `${s.title}: ${s.text}`).join('\n\n')}

Status: ${d.status[p.data.status]}.${p.data.statusNote ? ` ${p.data.statusNote.en}` : ''} Runs on: ${p.data.platform.en.replace(/\.$/, '')}. Built with ${p.data.built.join(', ')}.${p.data.url ? ` Site: ${p.data.url}` : ''}${p.data.code ? ` Code: ${p.data.code}` : ''}`;
}).join('\n\n')}

# Questions

${d.questions.list.map(([question, answer]) => `## ${question}\n\n${md(answer)}`).join('\n\n')}
`;
}
