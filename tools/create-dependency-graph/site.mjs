/** Render a self-contained landing page and a searchable reference under any Pages path. */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// MathTS uses the TypeDoc palette, system fonts and rounded code panels.
const css = `
:root { color-scheme: light; --bg:#f2f4f8; --panel:#eff0f1; --line:#c5c7c9; --ink:#222; --muted:#525963; --accent:#155da6; }
@media (prefers-color-scheme: dark) {
  :root { color-scheme:dark; --bg:#2b2e33; --panel:#1e2024; --line:#666974; --ink:#f5f5f5; --muted:#ddd; --accent:#53c7ff; }
}
* { box-sizing:border-box; }
body { max-width:68rem; margin:auto; padding:0 clamp(1rem,4vw,3rem); background:var(--bg); color:var(--ink); font:1rem/1.6 system-ui,sans-serif; overflow-wrap:anywhere; }
a { color:var(--accent); text-underline-offset:.2em; }
a:hover { text-decoration-thickness:2px; }
:focus-visible { outline:3px solid var(--accent); outline-offset:3px; }
nav, footer, .links { display:flex; align-items:center; flex-wrap:wrap; gap:.75rem 1.4rem; }
nav, footer { padding:1.25rem 0; }
nav { border-bottom:1px solid var(--line); }
nav a:first-child { font-weight:700; margin-right:auto; color:var(--ink); text-decoration:none; }
footer { border-top:1px solid var(--line); margin-top:3rem; justify-content:space-between; }
.button { background:var(--accent); color:var(--bg); font-weight:650; padding:.55rem 1rem; border-radius:.65rem; text-decoration:none; }
.button:hover { text-decoration:underline; }
h1,h2,h3 { line-height:1.2; letter-spacing:-.025em; }
h1 { font-size:clamp(2rem,6vw,4rem); margin:1em 0 .4em; }
h2 { margin:1.75em 0 .6em; }
.pitch { max-width:60ch; font-size:1.25rem; color:var(--muted); margin:0 0 1.5rem; }
.features { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(16rem,100%),1fr)); gap:1.5rem; margin:2.5rem 0; }
.features section { border-top:3px solid var(--accent); }
.features h2 { font-size:1.2rem; margin:1rem 0 .5rem; }
p { margin:.5em 0; }
code { font: .925rem/1.65 Menlo,Consolas,monospace; }
pre,input { background:var(--panel); color:inherit; padding:1rem; border:1px solid var(--line); border-radius:.8rem; }
pre { white-space:pre-wrap; overflow-wrap:anywhere; }
input { font:inherit; width:100%; margin:.5rem 0; }
article { padding:.9rem 0; border-top:1px solid var(--line); }
article h3 { margin:0; }
article h3 code { font-size:1.05rem; font-weight:bold; }
article pre { margin:.5rem 0; padding:.55rem .8rem; }
`;

function escape(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function page(site, api, content) {
  const { name, pitch, github, docs, npm } = site;
  const home = api ? '../' : './';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(name)}${api ? ' API reference' : ''}</title>
<meta name="description" content="${escape(pitch)}">
<style>${css}</style>
</head>
<body>
<nav aria-label="Main">
  <a href="${home}">${escape(name)}</a>
  <a href="${api ? './' : 'api/'}">${api ? 'API reference' : 'Source index'}</a>
  <a href="${escape(docs)}">Docs</a>
  ${npm ? `<a href="${escape(npm)}">npm</a>` : ''}
  <a href="${escape(github)}">GitHub</a>
</nav>
<main>${content}</main>
<footer>
  <a href="${home}">${escape(name)}</a>
  <a class="button" href="https://buymeacoffee.com/danielsimonjr" target="_blank" rel="noopener">Buy me a coffee</a>
</footer>
</body>
</html>
`;
}

function entry({ name, href, signature, description }) {
  const label = `<code>${escape(name)}</code>`;
  return `<article>
<h3>${href ? `<a href="${escape(href)}">${label}</a>` : label}</h3>
${signature ? `<pre><code>${escape(signature)}</code></pre>` : ''}
${description ? `<p>${escape(description)}</p>` : ''}
</article>`;
}

function reference({ name, entries }) {
  if (!entries.length) throw new Error('The API reference is empty');
  const groups = new Map();
  const ordered = [...entries].sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0);
  for (const item of ordered) {
    if (!groups.has(item.group)) groups.set(item.group, []);
    groups.get(item.group).push(entry(item));
  }
  const sections = [...groups.keys()].sort().map(group =>
    `<section><h2>${escape(group)}</h2>\n${groups.get(group).join('\n')}</section>`
  );
  return `
<h1>${escape(name)} API reference</h1>
<label hidden>Search the reference<input type="search"></label>
<p role="status"></p>
${sections.join('\n')}
<script>
const search = document.querySelector('input');
search.parentElement.hidden = false;
search.addEventListener('input', () => {
  const query = search.value.toLowerCase().trim();
  let matches = 0;
  for (const section of document.querySelectorAll('section')) {
    const group = section.querySelector('h2').textContent.toLowerCase();
    for (const item of section.querySelectorAll('article')) {
      item.hidden = !group.includes(query) && !item.textContent.toLowerCase().includes(query);
      if (!item.hidden) matches++;
    }
    section.hidden = !section.querySelector('article:not([hidden])');
  }
  document.querySelector('[role=status]').textContent = matches ? matches + ' found' : 'No matches';
});
</script>
`;
}

/** Write both pages from project facts and the generated reference. */
export function writeSite(outputDir, site) {
  const api = page(site, true, reference(site));
  const home = page(site, false, `
<h1>${escape(site.name)}</h1>
<p class="pitch">${escape(site.pitch)}</p>
<div class="links"><a class="button" href="reference/">Browse API reference</a><a href="#start">Quick start</a></div>
<div class="features">
${site.features.map(([title, detail]) =>
    `<section><h2>${escape(title)}</h2><p>${escape(detail)}</p></section>`
  ).join('\n')}
</div>
<h2 id="start">Install</h2>
${site.install.map(command => `<pre><code>${escape(command)}</code></pre>`).join('\n<p>or</p>\n')}
<h2>Quick start</h2>
<pre><code>${escape(site.quickStart)}</code></pre>
`);
  mkdirSync(join(outputDir, 'api'), { recursive: true });
  writeFileSync(join(outputDir, 'index.html'), home);
  writeFileSync(join(outputDir, 'api', 'index.html'), api);
}
