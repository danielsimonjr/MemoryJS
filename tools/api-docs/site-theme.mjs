/**
 * Shared colors and base styles for generated API reference pages.
 * Ported directly from MathTS (tools/site-theme.mjs).
 *
 * Light by default; switches to dark palette when prefers-color-scheme: dark.
 */

const LIGHT = `--bg: #f2f4f8; --surface: #eff0f1; --surface-active: #d6d8da; --border: #c5c7c9;
  --text: #222; --text-strong: #000; --text2: #5e5e5e; --accent: #1f70c2; --focus: #3584e4;
  --green: #108024; --purple: #572be7; --orange: #a55c0e; --pink: #be3989; --red: #cf222e;
  --code-bg: #eff0f1; color-scheme: light;`;

const DARK = `--bg: #2b2e33; --surface: #1e2024; --surface-active: #5d5d6a; --border: #9096a2;
  --text: #f5f5f5; --text-strong: #fff; --text2: #dddddd; --accent: #00aff4; --focus: #4c97f2;
  --green: #6cff87; --purple: #a280ff; --orange: #e07d13; --pink: #ff4db8; --red: #ff6b6b;
  --code-bg: #1e2024; color-scheme: dark;`;

export const THEME_CSS = `:root { ${LIGHT} }
@media (prefers-color-scheme: dark) { :root { ${DARK} } }
* { margin: 0; padding: 0; box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'; font-size: 16px; background: var(--bg); color: var(--text); line-height: 1.6; }
h1, h2, h3 { line-height: 1.2; color: var(--text-strong); }
a { color: var(--accent); text-decoration: none; }
a:hover { text-decoration: underline; }
*:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
code, pre { font-family: Menlo, Monaco, Consolas, 'Courier New', monospace; }
code { background: var(--code-bg); padding: 0.12em 0.35em; border-radius: 4px; font-size: 0.9em; }
`;
