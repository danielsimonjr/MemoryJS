#!/usr/bin/env node
/**
 * Render the committed Markdown API reference (docs/reference/**) into self-contained HTML.
 *
 *   node tools/api-docs/render.mjs [--repo=<dir>] [--out=<dir>] [--check]
 *
 * Defaults: --repo is the repository that contains this folder (two levels up from
 * tools/api-docs), --out is <repo>/site/reference. --out is the reference root. Uses only Node built-ins: no npm install and no
 * dependency on the private api-docs-gen repository.
 *
 * Output (relative to --out):
 *   index.html                                   reference home page with search, from docs/reference/exports/index.md
 *   api/index.html                               searchable API index, from docs/reference/API.md
 *   exports/<entry>/<category>/index.html   category pages
 *   exports/<entry>/<category>/<name>.html  one page per export
 *
 * --check renders in memory and reports missing, stale or extra HTML files without writing.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, posix, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { escapeHtml, renderExample, renderSymbolPage } from './site-symbol-page.mjs';
import { THEME_CSS } from './site-theme.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const m = a.match(/^--([^=]+)(?:=(.*))?$/);
    return m ? [m[1], m[2] ?? true] : [a, true];
  })
);
if (args.help) {
  console.log('Usage: node tools/api-docs/render.mjs [--repo=<dir>] [--out=<dir>] [--check]');
  process.exit(0);
}
const REPO = resolve(args.repo ? String(args.repo) : join(HERE, '..', '..'));
const OUT = resolve(args.out ? String(args.out) : join(REPO, 'site', 'reference'));
const CHECK = args.check === true;
const REF_DIR = join(REPO, 'docs', 'reference');
const EXPORTS_DIR = join(REF_DIR, 'exports');

const toPosix = (p) => p.replaceAll('\\', '/');

function walk(dir, base = dir, acc = []) {
  if (!existsSync(dir)) return acc;
  for (const ent of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, ent.name);
    if (ent.isDirectory()) walk(full, base, acc);
    else if (ent.name.endsWith('.md')) acc.push(toPosix(relative(base, full)));
  }
  return acc;
}

/** Output path (relative to OUT) for a Markdown file (relative to docs/reference). */
function outFor(mdRel) {
  if (mdRel === 'exports/index.md') return 'index.html';
  if (mdRel === 'API.md') return 'api/index.html';
  if (mdRel.startsWith('exports/')) return mdRel.replace(/\.md$/, '.html');
  return null;
}

/** Resolve a relative Markdown link to the HTML file that renders its target. */
function linkResolver(mdRel, outRel) {
  return (href) => {
    if (/^(?:[a-z][a-z0-9+.-]*:|\/|#)/i.test(href)) return href;
    const [pathPart, hash] = href.split('#');
    if (!pathPart.endsWith('.md')) return href;
    const targetMd = posix.normalize(posix.join(posix.dirname(mdRel), pathPart));
    const targetOut = outFor(targetMd);
    if (!targetOut) return href;
    let rel = posix.relative(posix.dirname(outRel), targetOut);
    if (!rel.startsWith('.')) rel = './' + rel;
    return rel + (hash ? '#' + hash : '');
  };
}

/** Inline Markdown: code spans, links, bold, italics; everything else escaped. */
function inline(text, resolveLink) {
  let out = '';
  const re = /(`+)([\s\S]*?)\1|\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|(?<![\w*])\*([^*\n]+)\*(?![\w*])/g;
  let last = 0;
  for (const m of text.matchAll(re)) {
    out += escapeHtml(text.slice(last, m.index));
    if (m[1]) out += '<code>' + escapeHtml(m[2]) + '</code>';
    else if (m[3] !== undefined) {
      const href = resolveLink(m[4]);
      out += '<a href="' + escapeHtml(href) + '">' + inline(m[3], resolveLink) + '</a>';
    } else if (m[5] !== undefined) out += '<strong>' + inline(m[5], resolveLink) + '</strong>';
    else if (m[6] !== undefined) out += '<em>' + escapeHtml(m[6]) + '</em>';
    last = m.index + m[0].length;
  }
  out += escapeHtml(text.slice(last));
  return out;
}

/** Split Markdown into block tokens. */
function blocks(src) {
  const lines = src.replaceAll('\r\n', '\n').split('\n');
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) continue;
    if (/^<!--/.test(line.trim())) continue;
    const fence = line.match(/^```(\w*)\s*$/);
    if (fence) {
      const body = [];
      i++;
      while (i < lines.length && !/^```\s*$/.test(lines[i])) body.push(lines[i++]);
      out.push({ type: 'code', lang: fence[1], text: body.join('\n') });
      continue;
    }
    const h = line.match(/^(#{1,6})\s+(.*)$/);
    if (h) { out.push({ type: 'h', level: h[1].length, text: h[2].trim() }); continue; }
    if (/^>/.test(line)) {
      const body = [];
      while (i < lines.length && /^>/.test(lines[i])) body.push(lines[i++].replace(/^>\s?/, ''));
      i--;
      out.push({ type: 'quote', lines: body });
      continue;
    }
    if (/^\|/.test(line)) {
      const rows = [];
      while (i < lines.length && /^\|/.test(lines[i])) rows.push(lines[i++]);
      i--;
      out.push({ type: 'table', rows });
      continue;
    }
    if (/^[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i])) items.push(lines[i++].replace(/^[-*]\s+/, ''));
      i--;
      out.push({ type: 'list', items });
      continue;
    }
    const anchor = line.match(/^<a id="([^"]+)"><\/a>$/);
    if (anchor) { out.push({ type: 'anchor', id: anchor[1] }); continue; }
    const para = [line];
    while (i + 1 < lines.length && lines[i + 1].trim() && !/^(```|#{1,6}\s|>|\||[-*]\s|<a id=|<!--)/.test(lines[i + 1])) para.push(lines[++i]);
    out.push({ type: 'p', text: para.join(' ') });
  }
  return out;
}

function slug(text) {
  return text.toLowerCase().replace(/`/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function splitRow(r) {
  return r.replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => c.trim().replaceAll('\\|', '|'));
}

function renderTable(rows, resolveLink) {
  const head = splitRow(rows[0]);
  const body = rows.slice(2).map(splitRow);
  return '<div class="table-wrap"><table><thead><tr>' + head.map((c) => '<th>' + inline(c, resolveLink) + '</th>').join('') +
    '</tr></thead><tbody>' + body.map((r) => '<tr>' + r.map((c) => '<td>' + inline(c, resolveLink) + '</td>').join('') + '</tr>').join('\n') +
    '</tbody></table></div>';
}

function markSearchable(html) {
  return html.replace(/<tr>([\s\S]*?)<\/tr>/g, (row) => '<tr data-search="' + escapeHtml(row.replace(/<[^>]+>/g, ' ').toLowerCase()) + '">' + row.slice(4));
}

/** Generic block rendering for index, category and API pages. */
function renderBlocks(toks, resolveLink) {
  return toks.map((t) => {
    switch (t.type) {
      case 'h': return '<h' + t.level + ' id="' + slug(t.text) + '">' + inline(t.text, resolveLink) + '</h' + t.level + '>';
      case 'p': return '<p>' + inline(t.text, resolveLink) + '</p>';
      case 'code': return '<pre><code>' + escapeHtml(t.text) + '</code></pre>';
      case 'list': return '<ul>' + t.items.map((it) => '<li>' + inline(it, resolveLink) + '</li>').join('\n') + '</ul>';
      case 'table': return renderTable(t.rows, resolveLink);
      case 'quote': return '<blockquote>' + t.lines.filter(Boolean).map((l) => '<p>' + inline(l, resolveLink) + '</p>').join('') + '</blockquote>';
      default: return '';
    }
  }).join('\n');
}

const INDEX_CSS = THEME_CSS + [
'',
'main { max-width: 1120px; margin: auto; padding: 0 24px 4rem; overflow-wrap: anywhere; }',
'.topbar { display: flex; flex-wrap: wrap; align-items: center; gap: .75rem 1.4rem; padding: 1.1rem 0; border-bottom: 1px solid var(--border); }',
'.topbar a:first-child { font-weight: 700; font-size: 1.05rem; color: var(--text-strong); margin-right: auto; }',
'.hero { padding: 2rem 0 .5rem; }',
'.hero h1 { font-size: clamp(2rem, 5vw, 3rem); letter-spacing: -.03em; margin-bottom: .5rem; }',
'.hero p { font-size: 1.1rem; color: var(--text2); max-width: 70ch; }',
'h2 { font-size: 1.3rem; margin: 2rem 0 .85rem; padding-bottom: .35rem; border-bottom: 1px solid var(--border); }',
'p { margin: .5rem 0; }',
'pre { white-space: pre-wrap; overflow-wrap: anywhere; margin: .3rem 0; }',
'.crumb { font-size: .875rem; color: var(--text2); padding-top: 1rem; }',
'.install { background: var(--surface); border: 1px solid var(--border); border-radius: .65rem; padding: 1rem 1.25rem; margin: 1.25rem 0; }',
'.install h2 { margin: 0 0 .6rem; border: none; padding: 0; font-size: 1rem; text-transform: uppercase; letter-spacing: .06em; color: var(--text2); }',
'.install pre { background: var(--bg); border: 1px solid var(--border); border-radius: .45rem; padding: .6rem .85rem; }',
'.version-note { font-size: .92rem; color: var(--text2); }',
'label { display: block; font-weight: 600; margin-top: .75rem; }',
'.search-box { width: 100%; padding: .7rem .95rem; color: var(--text); background: var(--surface); border: 1px solid var(--border); border-radius: .5rem; font-size: 1rem; margin: .5rem 0; }',
'.status { font-size: .9rem; color: var(--text2); }',
'.table-wrap { overflow-x: auto; }',
'table { border-collapse: collapse; margin: .75rem 0; width: 100%; }',
'th, td { border: 1px solid var(--border); padding: .4rem .65rem; text-align: left; vertical-align: top; }',
'th { background: var(--surface); }',
'ul { padding-left: 1.25rem; }',
'li { margin: .3rem 0; }',
'footer { margin-top: 3rem; padding-top: 1.25rem; border-top: 1px solid var(--border); display: flex; flex-wrap: wrap; justify-content: space-between; gap: 1rem; font-size: .9rem; color: var(--text2); }',
'@media (max-width: 520px) { main { padding: 0 1rem 3rem; } th, td { padding: .35rem .45rem; font-size: .9rem; } }',
''].join('\n');

function indexShell({ title, toRoot, body, siteName, script = '' }) {
  return '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n<title>' +
    escapeHtml(title) + '</title>\n<style>' + INDEX_CSS + '</style>\n</head>\n<body>\n<main>\n<nav class="topbar" aria-label="Main">\n  <a href="' + toRoot + 'index.html">' +
    escapeHtml(siteName) + '</a>\n  <a href="' + toRoot + 'index.html">Reference home</a>\n  <a href="' + toRoot + 'api/index.html">API index</a>\n</nav>\n' +
    body + '\n<footer>\n  <span>' + escapeHtml(siteName) + ' API reference</span>\n  <a href="https://buymeacoffee.com/danielsimonjr" target="_blank" rel="noopener">Buy me a coffee</a>\n</footer>\n</main>\n' +
    script + '\n</body>\n</html>\n';
}

const SEARCH_SCRIPT = [
'<script>',
'(function () {',
'  const input = document.getElementById("ref-search");',
'  if (!input) return;',
'  const status = document.getElementById("ref-status");',
'  const items = [...document.querySelectorAll("[data-search]")];',
'  const groups = [...document.querySelectorAll("[data-group]")];',
'  input.addEventListener("input", () => {',
'    const q = input.value.trim().toLowerCase();',
'    let n = 0;',
'    for (const el of items) {',
'      const show = !q || el.dataset.search.includes(q);',
'      el.hidden = !show;',
'      if (show) n++;',
'    }',
'    for (const g of groups) g.hidden = !g.querySelector("[data-search]:not([hidden])");',
'    status.textContent = q ? (n ? n + " matches" : "No matches") : "";',
'  });',
'})();',
'<\/script>'].join('\n');

function splitTitle(toks) {
  const idx = toks.findIndex((t) => t.type === 'h' && t.level === 1);
  return { title: idx >= 0 ? toks[idx].text : 'API Reference', rest: toks.filter((_, i) => i !== idx) };
}

/** Landing page: hero, install, search over categories, category table. */
function renderLanding(md, mdRel, outRel, siteName) {
  const resolveLink = linkResolver(mdRel, outRel);
  const { title, rest } = splitTitle(blocks(md));
  const parts = [];
  let inInstall = false;
  let hero = '';
  for (const t of rest) {
    if (t.type === 'h' && t.level === 2) {
      if (inInstall) { parts.push('</section>'); inInstall = false; }
      if (t.text === 'Install') { parts.push('<section class="install" aria-label="Install"><h2>Install</h2>'); inInstall = true; continue; }
      parts.push('<h2 id="' + slug(t.text) + '">' + escapeHtml(t.text) + '</h2>');
      if (t.text === 'Categories') {
        parts.push('<label for="ref-search">Filter categories</label><input id="ref-search" class="search-box" type="search" placeholder="Filter categories..."><p id="ref-status" class="status" role="status"></p>');
      }
      continue;
    }
    if (!hero && t.type === 'p') { hero = '<section class="hero"><h1>' + escapeHtml(title) + '</h1><p>' + inline(t.text, resolveLink) + '</p></section>'; continue; }
    if (t.type === 'p' && /^This reference documents/.test(t.text)) { parts.push('<p class="version-note">' + inline(t.text, resolveLink) + '</p>'); continue; }
    if (t.type === 'table') { parts.push(markSearchable(renderTable(t.rows, resolveLink))); continue; }
    parts.push(renderBlocks([t], resolveLink));
  }
  if (inInstall) parts.push('</section>');
  if (!hero) hero = '<section class="hero"><h1>' + escapeHtml(title) + '</h1></section>';
  return indexShell({ title: title, toRoot: './', body: hero + '\n' + parts.join('\n'), siteName, script: SEARCH_SCRIPT });
}

/** Anchor of the category that holds the page mdRel (exports/<entry>/<category>/...). */
function categoryAnchorFor(mdRel, name) {
  const seg = mdRel.split('/');
  if (seg[0] === 'exports' && seg.length >= 4) {
    const id = anchors().byKey.get(slug(seg[1]) + '-' + slug(seg[2]));
    if (id) return id;
  }
  return 'cat-' + slug(name);
}

/**
 * Category anchors on the API index. A category name alone is not unique: two
 * package entries can both have a category with the same name (UPT has two
 * "numerical" categories). Each anchor is cat-<entry>-<category directory>,
 * taken from the exports/<entry>/<category>/ links in that section, so it is
 * unique and stable. A section with no such link falls back to cat-<name>,
 * made unique with a numeric suffix in document order.
 */
function categoryAnchors(md) {
  const sections = [];
  let current = null;
  for (const line of md.split(/\r?\n/)) {
    const h = line.match(/^## (.+?)\s*$/);
    if (h) { current = { name: h[1], key: null }; sections.push(current); continue; }
    if (!current || current.key) continue;
    const m = line.match(/\]\(exports\/([^/)#]+)\/([^/)#]+)\//);
    if (m) current.key = slug(m[1]) + '-' + slug(m[2]);
  }
  const used = new Set();
  const byName = new Map();
  for (const s of sections) {
    if (s.name === 'Install') continue;
    let id = 'cat-' + (s.key ?? slug(s.name));
    if (used.has(id)) {
      let n = 2;
      while (used.has(id + '-' + n)) n++;
      id = id + '-' + n;
    }
    used.add(id);
    s.id = id;
    if (!byName.has(s.name)) byName.set(s.name, []);
    byName.get(s.name).push(id);
  }
  const byKey = new Map();
  for (const s of sections) if (s.key && !byKey.has(s.key)) byKey.set(s.key, s.id);
  return { sections: sections.filter((s) => s.name !== 'Install'), byKey };
}

let ANCHORS = null;
function anchors() {
  if (!ANCHORS) ANCHORS = categoryAnchors(readFileSync(join(REF_DIR, 'API.md'), 'utf8'));
  return ANCHORS;
}

/** API index: install, search, one section per category listing every export. */
function renderApiIndex(md, mdRel, outRel, siteName, toRoot) {
  const catIds = anchors().sections.map((s) => s.id);
  let catSeen = 0;
  const resolveLink = linkResolver(mdRel, outRel);
  const { title, rest } = splitTitle(blocks(md));
  const parts = ['<section class="hero"><h1>' + escapeHtml(title) + '</h1></section>'];
  let inInstall = false;
  let openGroup = false;
  let firstCat = true;
  for (const t of rest) {
    if (t.type === 'h' && t.level === 2) {
      if (inInstall) { parts.push('</section>'); inInstall = false; }
      if (t.text === 'Install') { parts.push('<section class="install" aria-label="Install"><h2>Install</h2>'); inInstall = true; continue; }
      if (openGroup) { parts.push('</section>'); openGroup = false; }
      if (firstCat) {
        parts.push('<label for="ref-search">Search the API reference</label><input id="ref-search" class="search-box" type="search" placeholder="Search exports by name, kind or description..."><p id="ref-status" class="status" role="status"></p>');
        firstCat = false;
      }
      parts.push('<section data-group><h2 id="' + (catIds[catSeen++] ?? ('cat-' + slug(t.text))) + '">' + escapeHtml(t.text) + '</h2>');
      openGroup = true;
      continue;
    }
    if (t.type === 'p' && /^This reference documents/.test(t.text)) { parts.push('<p class="version-note">' + inline(t.text, resolveLink) + '</p>'); continue; }
    if (t.type === 'list') {
      parts.push('<ul>' + t.items.map((it) => '<li data-search="' + escapeHtml(it.replace(/`|\*/g, '').toLowerCase()) + '">' + inline(it, resolveLink) + '</li>').join('\n') + '</ul>');
      continue;
    }
    parts.push(renderBlocks([t], resolveLink));
  }
  if (inInstall) parts.push('</section>');
  if (openGroup) parts.push('</section>');
  return indexShell({ title: title, toRoot, body: parts.join('\n'), siteName, script: SEARCH_SCRIPT });
}

/** Category index page. */
function renderCategory(md, mdRel, outRel, siteName) {
  const resolveLink = linkResolver(mdRel, outRel);
  const toks = blocks(md);
  const crumb = toks[0]?.type === 'p' ? toks.shift() : null;
  const { title, rest } = splitTitle(toks);
  const body = [];
  for (const t of rest) {
    if (t.type === 'table') {
      body.push('<label for="ref-search">Filter this category</label><input id="ref-search" class="search-box" type="search" placeholder="Filter exports..."><p id="ref-status" class="status" role="status"></p>');
      body.push(markSearchable(renderTable(t.rows, resolveLink)));
      continue;
    }
    body.push(renderBlocks([t], resolveLink));
  }
  const crumbHtml = crumb ? '<p class="crumb">' + inline(crumb.text, resolveLink) + '</p>' : '';
  return indexShell({ title: title + ' — ' + siteName + ' Reference', toRoot: '../../../', body: crumbHtml + '<section class="hero"><h1>' + escapeHtml(title) + '</h1></section>' + body.join('\n'), siteName, script: SEARCH_SCRIPT });
}

/** One export page, laid out like a MathTS symbol page. */
function renderSymbol(md, mdRel, outRel, siteName) {
  const resolveLink = linkResolver(mdRel, outRel);
  const toks = blocks(md);
  const crumbTok = toks[0]?.type === 'p' ? toks.shift() : null;
  const titleIdx = toks.findIndex((t) => t.type === 'h' && t.level === 1);
  const name = titleIdx >= 0 ? toks[titleIdx].text : posix.basename(mdRel, '.md');
  const body = toks.slice(titleIdx + 1);

  let breadcrumb = '';
  if (crumbTok) {
    const parts = crumbTok.text.split(' / ');
    breadcrumb = parts.map((p, i) => {
      const m = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (!m) return '<span>' + escapeHtml(p) + '</span>';
      if (i === 1) {
        const apiHref = posix.relative(posix.dirname(outRel), 'api/index.html');
        return '<a href="' + escapeHtml(apiHref + '#' + categoryAnchorFor(mdRel, m[1])) + '">' + escapeHtml(m[1]) + '</a>';
      }
      return '<a href="' + escapeHtml(resolveLink(m[2])) + '">' + escapeHtml(m[1]) + '</a>';
    }).join(' / ');
  }

  const firstSection = body.findIndex((t) => t.type === 'h' && t.level === 2);
  const head = firstSection >= 0 ? body.slice(0, firstSection) : body;
  const tail = firstSection >= 0 ? body.slice(firstSection) : [];

  let usage = '';
  let description = '';
  const metaLines = [];
  for (let i = 0; i < head.length; i++) {
    const t = head[i];
    if (t.type === 'p' && t.text === '**Usage**') {
      const next = head[i + 1];
      if (next?.type === 'code') { usage = next.text; i++; }
      continue;
    }
    if (t.type === 'p' && /^\*\*(Package|Kind):\*\*/.test(t.text)) { metaLines.push(t); continue; }
    if (t.type === 'quote') {
      description = '<span class="unverified-note" style="display:inline-block">' + t.lines.filter(Boolean).map((l) => inline(l, resolveLink)).join(' ') + '</span>';
      continue;
    }
    if (t.type === 'p') description = inline(t.text, resolveLink);
  }

  const sections = [];
  let cur = null;
  for (const t of tail) {
    if (t.type === 'h' && t.level === 2) {
      cur = { id: slug(t.text), title: t.text, toks: [] };
      sections.push(cur);
      continue;
    }
    cur?.toks.push(t);
  }

  const rendered = sections.map((s) => {
    let html = '';
    if (s.title === 'Public Members') {
      const items = [];
      let anchor = null;
      for (const t of s.toks) {
        if (t.type === 'anchor') { anchor = t.id; continue; }
        if (t.type === 'list') {
          for (const it of t.items) {
            const m = it.match(/^(`+)([\s\S]*?)\1(?:\s+—\s+([\s\S]*))?$/);
            const sig = m ? m[2] : it;
            const doc = m ? (m[3] ?? '') : '';
            items.push('<div class="member-item"' + (anchor ? ' id="' + escapeHtml(anchor) + '"' : '') + '>\n<div class="member-sig"><code>' + escapeHtml(sig) + '</code></div>\n' +
              (doc ? '<p class="member-doc">' + inline(doc, resolveLink) + '</p>\n' : '') + '</div>');
            anchor = null;
          }
        }
      }
      html = items.join('\n');
    } else if (s.title === 'Examples') {
      const out = [];
      for (let i = 0; i < s.toks.length; i++) {
        const t = s.toks[i];
        if (t.type === 'h' && t.level === 3) { out.push('<h3 id="example-' + slug(t.text) + '">' + inline(t.text, resolveLink) + '</h3>'); continue; }
        const inM = t.type === 'p' && t.text.match(/^\*\*In\[(\d+)\]:=\*\*$/);
        if (inM) {
          const n = Number(inM[1]);
          const code = s.toks[i + 1];
          const input = code?.type === 'code' ? code.text : '';
          if (code?.type === 'code') i++;
          let output = null;
          let executed = true;
          const label = s.toks[i + 1];
          const outM = label?.type === 'p' && label.text.match(/^\*\*Out\[(\d+)\]=\*\*(.*)$/);
          if (outM) {
            i++;
            executed = !/not executed/.test(outM[2]);
            const oc = s.toks[i + 1];
            if (oc?.type === 'code') { output = oc.text; i++; }
          } else if (label?.type === 'p' && /Not executed/.test(label.text)) {
            i++;
            executed = false;
          }
          out.push(renderExample(input, output, n, executed));
          continue;
        }
        out.push(renderBlocks([t], resolveLink));
      }
      html = out.join('\n');
    } else if (s.title === 'See Also') {
      const list = s.toks.find((t) => t.type === 'p');
      const links = list ? list.text.split(' · ') : [];
      html = '<ul class="related">' + links.map((l) => '<li>' + inline(l, resolveLink) + '</li>').join('\n') + '</ul>';
    } else if (s.title === 'Reference') {
      html = renderBlocks(s.toks, resolveLink).replace('<ul>', '<ul class="metadata">');
    } else {
      html = renderBlocks(s.toks, resolveLink);
    }
    return { id: s.id, title: s.title, html, collapsible: s.title === 'TypeScript Signatures', open: true };
  });

  if (metaLines.length) {
    rendered.push({
      id: 'page-info',
      title: 'Page Info',
      html: metaLines.map((t) => '<p class="metadata">' + inline(t.text, resolveLink) + '</p>').join('\n'),
    });
  }

  return renderSymbolPage({
    name,
    nameId: name,
    title: name + ' — ' + siteName + ' Reference',
    breadcrumb,
    description: description || '',
    usage,
    sections: rendered,
  });
}

export function renderAll() {
  if (!existsSync(EXPORTS_DIR)) throw new Error('Missing ' + EXPORTS_DIR);
  const mdFiles = walk(REF_DIR).filter((f) => outFor(f));
  const rootIndex = readFileSync(join(EXPORTS_DIR, 'index.md'), 'utf8');
  const siteName = (rootIndex.match(/^# (.+?) API Reference/m) ?? [])[1] ?? 'API';
  const files = new Map();
  for (const mdRel of mdFiles) {
    const md = readFileSync(join(REF_DIR, mdRel), 'utf8');
    const outRel = outFor(mdRel);
    const base = posix.basename(mdRel);
    if (mdRel === 'exports/index.md') files.set(outRel, renderLanding(md, mdRel, outRel, siteName));
    else if (mdRel === 'API.md') {
      files.set('api/index.html', renderApiIndex(md, mdRel, 'api/index.html', siteName, '../'));
    } else if (base === 'index.md') files.set(outRel, renderCategory(md, mdRel, outRel, siteName));
    else files.set(outRel, renderSymbol(md, mdRel, outRel, siteName));
  }
  return files;
}

function main() {
  const files = renderAll();
  const managed = ['index.html', 'api/index.html'];
  const existing = [];
  const collect = (dir) => {
    if (!existsSync(dir)) return;
    for (const ent of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, ent.name);
      if (ent.isDirectory()) collect(full);
      else existing.push(toPosix(relative(OUT, full)));
    }
  };
  for (const f of managed) if (existsSync(join(OUT, f))) existing.push(f);
  collect(join(OUT, 'exports'));

  const missing = [], stale = [], extra = [];
  for (const [rel, content] of files) {
    const p = join(OUT, rel);
    if (!existsSync(p)) missing.push(rel);
    else if (readFileSync(p, 'utf8') !== content) stale.push(rel);
  }
  for (const rel of existing) if (!files.has(rel)) extra.push(rel);

  if (CHECK) {
    if (!missing.length && !stale.length && !extra.length) {
      console.log('render --check PASSED: ' + files.size + ' HTML files are up to date in ' + OUT);
      return;
    }
    console.error('render --check FAILED: ' + missing.length + ' missing, ' + stale.length + ' stale, ' + extra.length + ' extra.');
    for (const f of missing.slice(0, 20)) console.error('  MISSING:', f);
    for (const f of stale.slice(0, 20)) console.error('  STALE:  ', f);
    for (const f of extra.slice(0, 20)) console.error('  EXTRA:  ', f);
    process.exitCode = 1;
    return;
  }
  for (const rel of extra) rmSync(join(OUT, rel), { force: true });
  for (const [rel, content] of files) {
    const p = join(OUT, rel);
    mkdirSync(dirname(p), { recursive: true });
    writeFileSync(p, content, 'utf8');
  }
  console.log('Rendered ' + files.size + ' HTML files from docs/reference into ' + OUT);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
