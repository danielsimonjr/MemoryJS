/** Render the self-contained landing page of the website under any Pages path. */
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
pre { background:var(--panel); color:inherit; padding:1rem; border:1px solid var(--line); border-radius:.8rem; }
pre { white-space:pre-wrap; overflow-wrap:anywhere; }
`;

function escape(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function page(site, content) {
  const { name, pitch, github, docs, npm } = site;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(name)}</title>
<meta name="description" content="${escape(pitch)}">
<style>${css}</style>
</head>
<body>
<nav aria-label="Main">
  <a href="./">${escape(name)}</a>
  <a href="reference/">API reference</a>
  <a href="reference/api/">Public API index</a>
  <a href="${escape(docs)}">Docs</a>
  ${npm ? `<a href="${escape(npm)}">npm</a>` : ''}
  <a href="${escape(github)}">GitHub</a>
</nav>
<main>${content}</main>
<footer>
  <a href="./">${escape(name)}</a>
  <a class="button" href="https://buymeacoffee.com/danielsimonjr" target="_blank" rel="noopener">Buy me a coffee</a>
</footer>
</body>
</html>
`;
}

/** The old address of the API index. It sends the reader to the index of the reference. */
function moved({ name }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="refresh" content="0; url=../reference/api/">
<link rel="canonical" href="../reference/api/">
<title>${escape(name)} public API index</title>
</head>
<body><p>The index is now at <a href="../reference/api/">Public API index</a>.</p></body>
</html>
`;
}

/** Write the landing page from project facts, and the page at the old address of the index. */
export function writeSite(outputDir, site) {
  const home = page(site, `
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
  writeFileSync(join(outputDir, 'api', 'index.html'), moved(site));
}
