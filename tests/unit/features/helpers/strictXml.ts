/** A strict reader for the XML that the IOManager exporters write; it throws on text that is not well-formed XML 1.0. */
export interface El { name: string; attrs: Record<string, string>; children: El[]; text: string }

function decodeEntities(s: string): string {
  // eslint-disable-next-line no-control-regex -- the XML 1.0 Char production is the point
  const illegal = /[\x00-\x08\x0B\x0C\x0E-\x1F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/.exec(s);
  if (illegal) throw new Error(`character U+${illegal[0].charCodeAt(0).toString(16).toUpperCase().padStart(4, '0')} is not allowed in XML 1.0`);
  if (/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/.test(s)) throw new Error(`bad entity in: ${s}`);
  return s.replace(/&(amp|lt|gt|quot|apos);/g, (_m, n: string) => ({ amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" })[n]!);
}

/** A strict reader for the XML constructs the exporters write. It throws on anything that is not well-formed. */
export function parseXml(xml: string): El {
  const token = /<\?xml[^?]*\?>|<\/([A-Za-z_][\w:.-]*)\s*>|<([A-Za-z_][\w:.-]*)((?:\s+[A-Za-z_][\w:.-]*="[^"<]*")*)\s*(\/?)>|([^<]+)/y;
  const stack: El[] = [];
  let root: El | undefined;
  while (token.lastIndex < xml.length) {
    const at = token.lastIndex;
    const m = token.exec(xml);
    if (!m) throw new Error(`not well-formed at offset ${at}: ${JSON.stringify(xml.slice(at, at + 60))}`);
    if (m[1] !== undefined) {
      const open = stack.pop();
      if (!open || open.name !== m[1]) throw new Error(`mismatched </${m[1]}> at offset ${at}`);
    } else if (m[2] !== undefined) {
      const attrs: Record<string, string> = {};
      for (const a of m[3].matchAll(/([A-Za-z_][\w:.-]*)="([^"]*)"/g)) attrs[a[1]] = decodeEntities(a[2]);
      const el: El = { name: m[2], attrs, children: [], text: '' };
      if (stack.length > 0) stack[stack.length - 1].children.push(el);
      else if (root) throw new Error(`second root element <${m[2]}> at offset ${at}`);
      else root = el;
      if (m[4] !== '/') stack.push(el);
    } else if (m[5] !== undefined && stack.length > 0) {
      stack[stack.length - 1].text += decodeEntities(m[5]);
    } else if (m[5] !== undefined && m[5].trim() !== '') {
      throw new Error(`text outside the root at offset ${at}`);
    }
  }
  if (stack.length > 0 || !root) throw new Error('unclosed element or no root');
  return root;
}

export const all = (el: El, name: string): El[] => el.children.filter(c => c.name === name);
