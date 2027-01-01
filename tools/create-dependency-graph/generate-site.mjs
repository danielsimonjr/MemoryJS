/** Build the landing page of the website from package.json and README.md. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { writeSite } from './site.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const github = 'https://github.com/danielsimonjr/MemoryJS';

const readme = readFileSync(join(root, 'README.md'), 'utf8').replaceAll('\r\n', '\n');
const installLine = readme.match(/## Installation\n\nInstall with (.+)/)?.[1] ?? '';
const install = Array.from(installLine.matchAll(/`([^`]+)`/g), match => match[1]);
const example = readme.match(/## Quick Start\n[\s\S]*?```ts\n([\s\S]+?)\n```/)?.[1];
const close = readme.match(/### Lifetime of a context\n\nCall `([^`]+)`/)?.[1];
if (!install.length || !example || !close) throw new Error('Check the installation and quick start sections of README.md');

writeSite(process.argv[2] ?? join(root, 'site'), {
  name: 'MemoryJS',
  pitch: pkg.description,
  github,
  docs: `${github}/tree/master/docs`,
  npm: `https://www.npmjs.com/package/${pkg.name}`,
  features: [
    ['Knowledge graph', 'Store entities, relations and observations in JSONL, SQLite or PostgreSQL.'],
    ['Search', 'Find matches with BM25 ranking, fuzzy search or hybrid search with evidence paths.'],
    ['Graph algorithms', 'Find shortest paths, measure centrality and detect communities.'],
  ],
  install,
  quickStart: `${example}\n\n${close};`,
});
