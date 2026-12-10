/**
 * Escaping of untrusted text that goes into a fenced block of an LLM prompt.
 *
 * @module utils/promptData
 * @internal
 */

/**
 * Escapes `&`, `<` and `>` in that order, then cuts the result to `maxChars` characters.
 * The escape comes first, so the cap counts the escaped characters and can cut an entity in half.
 *
 * @param value - Untrusted text.
 * @param maxChars - Largest length of the returned text.
 * @returns The escaped text, at most `maxChars` characters long.
 */
export function escapePromptData(value: string, maxChars: number): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .slice(0, maxChars);
}
