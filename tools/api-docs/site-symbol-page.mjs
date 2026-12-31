/**
 * Shared, self-contained HTML for a public symbol reference page.
 * Ported directly from MathTS (tools/site-symbol-page.mjs).
 */
import { THEME_CSS } from './site-theme.mjs';

/** Escape plain text for HTML content and double-quoted attribute values. */
export function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

const css = `${THEME_CSS}
:root { --paper: #fff; --ink: #202939; --muted: #57657a; --rule: #d8dfe7;
  --accent: #135e9c; --symbol: #ad4314; --highlight: #f4f7fb; --code-bg: #eff3f8;
  --warn-bg: #fff8e6; --warn-border: #d4a72c; --warn-ink: #6a4c00; }
@media (prefers-color-scheme: dark) {
  :root { --paper: #1b2029; --ink: #e6ebf4; --muted: #b5c0d2; --rule: #404d61;
    --accent: #86caff; --symbol: #ffad7d; --highlight: #222b37; --code-bg: #2a3545;
    --warn-bg: #332b16; --warn-border: #a67c00; --warn-ink: #ffd670; }
}
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
body { background: var(--paper); color: var(--ink); }
main { max-width: 1090px; margin: auto; padding: 0 32px 4rem; overflow-wrap: anywhere; }
:target { scroll-margin-top: 1rem; }
a { text-underline-offset: .17em; }
a:focus-visible, summary:focus-visible, button:focus-visible { outline-offset: 3px; }
.breadcrumb { padding: 1rem 0; border-bottom: 1px solid var(--rule); color: var(--muted); font-size: .875rem; }
.breadcrumb a { margin: 0 .35rem; }
.breadcrumb a:first-child { font-weight: 650; margin-left: 0; }
.symbol-layout { display: grid; grid-template-columns: minmax(0,1fr) 196px; column-gap: clamp(2rem,6vw,5rem); align-items: start; }
.symbol-nav { grid-column: 2; grid-row: 1; position: sticky; top: 1rem; margin-top: 2.5rem; border-left: 1px solid var(--rule); padding: 0 0 0 1.25rem; max-height: calc(100vh - 2rem); overflow: auto; font-size: .875rem; }
.symbol-nav strong { display: block; margin-bottom: .5rem; font-size: .75rem; color: var(--muted); text-transform: uppercase; letter-spacing: .09em; }
.symbol-nav a { display: block; padding: .23rem 0; }
.symbol-nav .sub { padding-left: .85rem; font-size: .8125rem; color: var(--muted); }
article { grid-column: 1; grid-row: 1; min-width: 0; }
h1 { font-size: clamp(2.1rem,5vw,2.9rem); font-weight: 600; color: var(--symbol); letter-spacing: -.04em; margin: 1.75rem 0 1rem; }
h2 { font-size: 1.375rem; letter-spacing: -.02em; font-weight: 600; margin-bottom: .85rem; }
h3 { font-size: 1.06rem; font-weight: 600; margin: 1.5rem 0 .75rem; }
h2 + h3 { margin-top: 1rem; }
p { margin: .6rem 0; }
ul, ol { padding-left: 1.25rem; }
li { padding-left: .25rem; margin: .45rem 0; }
li::marker { color: var(--symbol); }
section { margin-top: 1.6rem; padding-top: 1.25rem; border-top: 1px solid var(--rule); }
code { padding: .1em .3em; border-radius: .25em; }
a code { color: inherit; }
pre { white-space: pre-wrap; overflow-wrap: anywhere; font-size: .9rem; line-height: 1.65; padding: .75rem 1rem; margin: .6rem 0; background: var(--highlight); border-radius: .25rem; }
pre code { background: none; padding: 0; font-size: inherit; }
.usage { border-left: 3px solid var(--symbol); padding: .25rem 0 .25rem 1.1rem; margin: 1.15rem 0; }
.usage code.call { padding: 0; background: none; font-size: 1.2rem; font-weight: 600; color: var(--text-strong); display: block; margin-bottom: .25rem; }
.usage p { margin: .15rem 0 0; font-size: 1.075rem; }
.unverified-note { background: var(--warn-bg); border: 1px solid var(--warn-border); color: var(--warn-ink); border-radius: .375rem; padding: .5rem .85rem; font-size: .92rem; margin: .6rem 0; }
.member-item { padding: .6rem 0; border-bottom: 1px solid var(--rule); }
.member-item:last-child { border-bottom: none; }
.member-item:target { background: var(--highlight); padding-left: .5rem; border-left: 3px solid var(--accent); }
.member-sig { font-size: .92rem; font-weight: 600; }
.member-doc { margin: .25rem 0 0; font-size: .92rem; color: var(--muted); }
details { margin-top: 1rem; }
summary { cursor: pointer; color: var(--accent); font-weight: 550; }
summary:hover { text-decoration: underline; }
summary h2 { display: inline; color: inherit; }
details[open] > summary { margin-bottom: .675rem; }
table { border-collapse: collapse; margin: 1rem 0; width: 100%; }
th, td { border: 1px solid var(--rule); padding: .45rem .65rem; text-align: left; }
th { background: var(--highlight); }
.example { margin: .85rem 0; border: 1px solid var(--rule); border-radius: .375rem; }
.cell { display: grid; grid-template-columns: 5.75rem minmax(0,1fr); align-items: baseline; padding: .65rem .85rem; }
.cell pre { margin: 0; padding: 0; background: none; }
.cell .prompt { color: var(--muted); font: .8rem/1.6 Menlo,Consolas,monospace; }
.input { background: var(--highlight); border-radius: .375rem; }
.input .prompt { color: var(--accent); }
.output { border-top: 1px solid var(--rule); }
.output .prompt { color: var(--symbol); }
.not-executed { font-size: .82rem; color: var(--muted); font-style: italic; padding: .35rem .85rem; border-top: 1px solid var(--rule); }
.related { display: flex; flex-wrap: wrap; list-style: none; padding: 0; gap: .35rem 1rem; }
.related li { padding: 0; margin: 0; }
.related a { display: inline-block; padding: .15rem 0; }
.related a code { background: none; padding: 0; }
.metadata { font-size: .9rem; }
.metadata strong { font-weight: 600; color: var(--muted); }
@media (max-width: 800px) {
  main { padding: 0 1.1rem 3rem; }
  .symbol-layout { display: flex; flex-direction: column; }
  .symbol-nav { display: flex; flex-wrap: wrap; gap: 0 1rem; position: static; margin: .5rem 0 0; border: none; padding: 0; max-height: none; }
  .symbol-nav strong, .symbol-nav .sub { display: none; }
  article { width: 100%; }
  h1 { margin-top: 1.1rem; }
}
@media (max-width: 520px) {
  .cell { grid-template-columns: minmax(0,1fr); gap: .25rem; padding: .55rem .65rem; }
  .cell .prompt { font-size: .75rem; }
  pre { font-size: .84rem; }
}
@media print {
  .symbol-nav { display: none; }
  .symbol-layout { display: block; }
  .example { break-inside: avoid; }
}`;

/**
 * Render a Mathematica-style In[n]:=/Out[n]= example cell.
 * Only a recorded output earns an Out cell. Never execute documentation code in the browser.
 */
export function renderExample(input, output, number = 1, executed = true) {
  const cell = (kind, prompt, value) =>
    `<div class="cell ${kind}"><span class="prompt">${prompt}</span><pre><code>${escapeHtml(value)}</code></pre></div>`;
  const outHtml = output == null
    ? (executed === false ? '<div class="not-executed">Not executed during generation</div>' : '')
    : cell('output', `Out[${number}]=`, output) + (executed === false ? '<div class="not-executed">Expected output (not executed during generation)</div>' : '');
  return `<div class="example">${cell('input', `In[${number}]:=`, input)}${outHtml}</div>`;
}

/**
 * Render a complete self-contained HTML symbol page.
 */
export function renderSymbolPage({
  name,
  nameId,
  title,
  breadcrumb,
  description,
  usage,
  sections,
}) {
  const call = usage ? `<code class="call">${escapeHtml(usage)}</code>` : '';
  const prefix = `<code>${escapeHtml(usage)}</code>`;
  const introduction =
    usage && description.startsWith(prefix)
      ? `<p>${call}${description.slice(prefix.length)}</p>`
      : `${call}<p>${description}</p>`;
  const nav = [];
  const body = sections.map(({ id, title: label, html, collapsible, open }) => {
    const anchor = escapeHtml(id);
    const heading = `<h2 id="${anchor}">${escapeHtml(label)}</h2>`;
    nav.push(`<a href="#${anchor}">${escapeHtml(label)}</a>`);
    for (const [, slug, subtitle] of html.matchAll(/<h3 id="([^"]+)">([^<]+)<\/h3>/g)) {
      nav.push(`<a class="sub" href="#${slug}">${subtitle}</a>`);
    }
    const content = collapsible
      ? `<details${open ? ' open' : ''}><summary>${heading}</summary>${html}</details>`
      : heading + html;
    return `<section>${content}</section>`;
  });
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${escapeHtml(title ?? name + ' — API Reference')}</title>
<style>${css}</style>
</head>
<body>
<main>
<nav class="breadcrumb" aria-label="Breadcrumb">${breadcrumb}</nav>
<div class="symbol-layout">
<nav class="symbol-nav" aria-label="On this page"><strong>On this page</strong>${nav.join('\n')}</nav>
<article>
<h1${nameId ? ` id="${escapeHtml(nameId)}"` : ''}>${escapeHtml(name)}</h1>
<div class="usage">${introduction}</div>
${body.join('\n')}
</article>
</div>
</main>
<script>
function revealSection() {
  const target = document.getElementById(location.hash.slice(1));
  if (!target) return;
  for (let group = target.closest('details'); group; group = group.parentElement.closest('details')) {
    group.open = true;
  }
}
window.addEventListener('hashchange', revealSection);
revealSection();
</script>
</body>
</html>
`;
}
