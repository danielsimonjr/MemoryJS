/** A strict reader for the XML that the IOManager exporters write; it throws on text that is not well-formed XML 1.0. */
export interface El { name: string; attrs: Record<string, string>; children: El[]; text: string }

/** Whether `code` is a character of the XML 1.0 `Char` production. */
const isXmlChar = (code: number): boolean =>
  code === 0x9 || code === 0xA || code === 0xD || (code >= 0x20 && code <= 0xD7FF) ||
  (code >= 0xE000 && code <= 0xFFFD) || (code >= 0x10000 && code <= 0x10FFFF);

/**
 * Read an attribute value (`attr`) or a run of element text as an XML 1.0 parser does. A line break becomes one
 * line feed (section 2.11). A raw tab or line feed in an attribute value becomes a space (section 3.3.3). The five
 * named entities and the numeric character references are replaced in one pass, so `&amp;#10;` reads as the text
 * `&#10;`, and a character reference keeps the character that it names.
 */
function decodeEntities(s: string, attr: boolean): string {
  // eslint-disable-next-line no-control-regex -- the XML 1.0 Char production is the point
  const illegal = /[\x00-\x08\x0B\x0C\x0E-\x1F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/.exec(s);
  if (illegal) throw new Error(`character U+${illegal[0].charCodeAt(0).toString(16).toUpperCase().padStart(4, '0')} is not allowed in XML 1.0`);
  if (/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/.test(s)) throw new Error(`bad entity in: ${s}`);
  // Section 2.4: character data must not hold the literal `]]>`.
  if (!attr && s.includes(']]>')) throw new Error(`']]>' in character data: ${s}`);
  const lineFeeds = s.replace(/\r\n?/g, '\n');
  const normalised = attr ? lineFeeds.replace(/[\t\n]/g, ' ') : lineFeeds;
  return normalised.replace(/&(?:(amp|lt|gt|quot|apos)|#(\d+)|#x([0-9a-fA-F]+));/g, (_m, name?: string, dec?: string, hex?: string) => {
    if (name !== undefined) return ({ amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" } as Record<string, string>)[name];
    const code = dec !== undefined ? Number(dec) : parseInt(hex!, 16);
    if (!isXmlChar(code)) throw new Error(`character reference &#${code}; is not a character of XML 1.0`);
    return String.fromCodePoint(code);
  });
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
      for (const a of m[3].matchAll(/([A-Za-z_][\w:.-]*)="([^"]*)"/g)) attrs[a[1]] = decodeEntities(a[2], true);
      const el: El = { name: m[2], attrs, children: [], text: '' };
      if (stack.length > 0) stack[stack.length - 1].children.push(el);
      else if (root) throw new Error(`second root element <${m[2]}> at offset ${at}`);
      else root = el;
      if (m[4] !== '/') stack.push(el);
    } else if (m[5] !== undefined && stack.length > 0) {
      stack[stack.length - 1].text += decodeEntities(m[5], false);
    } else if (m[5] !== undefined && m[5].trim() !== '') {
      throw new Error(`text outside the root at offset ${at}`);
    }
  }
  if (stack.length > 0 || !root) throw new Error('unclosed element or no root');
  return root;
}

export const all = (el: El, name: string): El[] => el.children.filter(c => c.name === name);
