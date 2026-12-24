// Draws the site's icon from the same wave as everything else.
//   node scripts/icons.mjs      (Node 24: it can read the .ts file as it is)
import { writeFileSync } from 'node:fs';
import sharp from 'sharp';
import { bore } from '../src/lib/bore.ts';

const surface = [];
for (let x = 0; x <= 64; x += 1) surface.push(`${x} ${(44 - 17 * bore((x - 17) / 25)).toFixed(1)}`);
const svg = (radius) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><clipPath id="c"><rect width="64" height="64" rx="${radius}"/></clipPath><g clip-path="url(#c)"><path fill="#2a0f2e" d="M0 0h64v64H0z"/><path fill="#cda283" d="M${surface.join('L')}V64H0z"/><circle cx="17" cy="19" r="7" fill="#f1431f"/></g></svg>\n`;

writeFileSync('public/favicon.svg', svg(14));
await sharp(Buffer.from(svg(14)), { density: 300 }).resize(96, 96).png().toFile('public/favicon.png');
await sharp(Buffer.from(svg(0)), { density: 400 }).resize(180, 180).png().toFile('public/apple-touch-icon.png');
