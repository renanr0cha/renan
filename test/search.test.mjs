// What search engines and assistants read. Run `npm run build` first.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { person } from '../src/config/site.ts';

const file = (name) => readFileSync(new URL(`../dist/${name}`, import.meta.url), 'utf8');
const pages = readdirSync(new URL('../dist/', import.meta.url), { recursive: true }).filter((f) => f.endsWith('.html'));
const entities = { '&#39;': '’', '&quot;': '"', '&amp;': '&' };
const text = (html) => html.replace(/<script.*?<\/script>|<template.*?<\/template>|<[^>]+>/gs, ' ').replace(/&#?\w+;/g, (e) => entities[e] ?? e).replace(/\s+/g, ' ');
const data = (html) => [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].flatMap(([, json]) => JSON.parse(json)['@graph']);
const is = (node, type) => [node['@type']].flat().includes(type);

test('robots.txt turns nobody away, names the assistants and the sitemap', () => {
  const robots = file('robots.txt');
  assert.doesNotMatch(robots, /Disallow/);
  assert.match(robots, /^Sitemap: https:\/\/\S+\/sitemap-index\.xml$/m);
  for (const name of ['OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'Claude-SearchBot', 'Claude-User', 'ClaudeBot', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Bingbot', 'Applebot-Extended']) assert.ok(robots.includes(`User-agent: ${name}\n`), name);
});

test('home pages describe a person, project pages a piece of software with a way back', () => {
  for (const home of ['index.html', 'pt/index.html']) {
    const page = data(file(home)).find((n) => is(n, 'ProfilePage'));
    assert.ok(page.mainEntity.name && page.mainEntity.sameAs.length && page.mainEntity.knowsAbout.length);
    assert.equal(page.mainEntity.address.addressLocality, 'Dieppe');
    // The same address as on northedge.app, where the founder is this person
    const studio = data(file(home)).find((n) => n['@id'] === 'https://northedge.app/#organization');
    assert.equal(page.mainEntity.worksFor['@id'], studio['@id']);
    assert.equal(studio.founder['@id'], page.mainEntity['@id']);
    assert.match(page.mainEntity['@id'], /\/#renan$/);
  }
  const projects = pages.filter((p) => /^(work|pt\/projetos)\//.test(p));
  assert.ok(projects.length >= 20);
  for (const p of projects) {
    const [software, crumbs] = data(file(p));
    assert.ok(['MobileApplication', 'WebApplication'].some((t) => is(software, t)), p);
    assert.ok(text(file(p)).includes(software.description), `${p}: ${software.description}`);
    assert.ok(!('aggregateRating' in software) && !('offers' in software), p);
    assert.deepEqual(crumbs.itemListElement.map((i) => i.position), [1, 2]);
  }
});

test('every client is on both home pages and in llms.txt', () => {
  for (const seen of [text(file('index.html')), text(file('pt/index.html')), file('llms.txt')]) for (const { name, full } of person.clients) for (const words of [name, full ?? name]) assert.ok(seen.includes(words), words);
});

test('every question in the data is on the page, word for word', () => {
  for (const p of ['contact/index.html', 'pt/contato/index.html']) {
    const seen = text(file(p)).replace(/ ([.,?!])/g, '$1');
    for (const q of data(file(p)).find((n) => is(n, 'FAQPage')).mainEntity) for (const words of [q.name, q.acceptedAnswer.text]) assert.ok(seen.includes(words), words);
  }
});

test('the files for assistants have every project and no leftovers', () => {
  const short = file('llms.txt'), long = file('llms-full.txt');
  assert.match(short, /^# .+\n\n> /);
  for (const p of pages.filter((f) => f.startsWith('work/'))) assert.ok(short.includes(`/${p.replace('index.html', '')})`), p);
  for (const all of [short, long]) assert.doesNotMatch(all, /<\/?\w|undefined|\[object/);
});
