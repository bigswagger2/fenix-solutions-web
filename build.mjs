// node build.mjs  ->  writes index.html, es/index.html and app.js from src/
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { page } from './src/page.mjs';
import { INDUSTRIES } from './src/demo.js';

const read = f => readFileSync(new URL(f, import.meta.url), 'utf8');
const write = (f, s) => { writeFileSync(new URL(f, import.meta.url), s); console.log(f.padEnd(16), `${(Buffer.byteLength(s) / 1024).toFixed(1)} KB`); };

const css = read('src/styles.css')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/(\d\.\d*?[1-9])0+(?=\D)/g, '$1')
  .replace(/\s+/g, ' ')
  .replace(/ ?([{};,>]) ?/g, '$1')
  .replace(/: /g, ':')
  .replace(/;}/g, '}')
  .trim();

const strip = s => s.replace(/^import .*$/gm, '').replace(/^export /gm, '');
const js = `(()=>{'use strict';\n${strip(read('src/demo.js'))}\n${strip(read('src/main.js'))}\n})();\n`
  .replace(/^\s*\/\/.*$/gm, '')
  .replace(/^\/\*.*\*\/$/gm, '')
  .replace(/^[ \t]+/gm, '')
  .replace(/\n{2,}/g, '\n');
const jsHash = createHash('sha256').update(js).digest('hex').slice(0, 8);

// First paint already shows the sample business, before any script runs.
const paint = html => {
  const sample = INDUSTRIES[0].sample.en;
  const ini = sample.split(' ').map(w => w[0]).join('');
  return html.replace(/(<(?:b|span) data-name>)/g, `$1${sample}`).replace(/data-ini(?=[ >])/g, `data-ini="${ini}"`);
};

mkdirSync(new URL('es', import.meta.url), { recursive: true });
write('app.js', js);
write('index.html', paint(page({ lang: 'en', css, jsHash, root: '' })));
write('es/index.html', paint(page({ lang: 'es', css, jsHash, root: '../' })));
