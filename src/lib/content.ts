import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n';

export type Project = CollectionEntry<'projects'>;

export async function allProjects() {
  return (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
}

/** The texts of a project in one language. A language without them stops the build. */
export function storyOf(project: Project, locale: Locale) {
  const story = project.data.text[locale];
  if (!story) throw new Error(`src/content/projects/${project.id}.yaml has no "${locale}" text.`);
  return story;
}

const written = Object.keys(import.meta.glob('/src/content/notes/**/*.md')).length > 0;

/** Published writing in one language, newest first. Empty until the first real text exists. */
export async function notesIn(locale: Locale) {
  if (!written) return [];
  const notes = await getCollection('notes', (n) => n.id.startsWith(`${locale}/`) && !n.data.draft);
  return notes.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const noteSlug = (id: string) => id.split('/').slice(1).join('/');
