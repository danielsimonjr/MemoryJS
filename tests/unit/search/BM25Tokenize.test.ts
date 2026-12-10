/**
 * BM25Search.tokenize keeps the output of the shared `tokenize` (src/utils/searchAlgorithms.ts)
 * and removes stopwords on top of it. The cases pin the output for every input class.
 */

import { describe, it, expect } from 'vitest';
import { BM25Search, STOPWORDS } from '../../../src/search/BM25Search.js';
import { tokenize } from '../../../src/utils/searchAlgorithms.js';
import type { IGraphStorage } from '../../../src/types/index.js';

const bm25 = new BM25Search({} as IGraphStorage);

// [label, input, tokens without stopword filtering, tokens with stopword filtering]
const CASES: Array<[string, string, string[], string[]]> = [
  ['empty string', '', [], []],
  ['only whitespace', ' \t\r\n ', [], []],
  ['only punctuation', '!?.,;:()[]{}"\'-+*/\\|@#$%^&=~`<>', [], []],
  ['punctuation between words', 'Hello, World! (test)', ['hello', 'world', 'test'], ['hello', 'world', 'test']],
  ['underscore is a word character', 'foo_bar foo-bar', ['foo_bar', 'foo', 'bar'], ['foo_bar', 'foo', 'bar']],
  ['digits', 'abc123 4.5 x2 007', ['abc123', '4', '5', 'x2', '007'], ['abc123', '4', '5', 'x2', '007']],
  ['mixed case', 'MiXeD CaSe TEXT', ['mixed', 'case', 'text'], ['mixed', 'case', 'text']],
  ['stopwords', 'The quick fox is on the mat', ['the', 'quick', 'fox', 'is', 'on', 'the', 'mat'], ['quick', 'fox', 'mat']],
  ['stopwords in upper case', 'THE AND Of', ['the', 'and', 'of'], []],
  ['only stopwords', 'it is what it is', ['it', 'is', 'what', 'it', 'is'], []],
  ['accented letters split a word', 'Café naïve', ['caf', 'na', 've'], ['caf', 'na', 've']],
  ['non-latin scripts vanish', '日本語 текст ελληνικά', [], []],
  ['emoji and symbols vanish', 'a 😀 b ✓ c', ['a', 'b', 'c'], ['b', 'c']],
  ['dotted capital I', 'İstanbul', ['i', 'stanbul'], ['i', 'stanbul']],
  ['tab, CR, LF', 'one\ttwo\r\nthree\nfour', ['one', 'two', 'three', 'four'], ['one', 'two', 'three', 'four']],
  ['unicode spaces', 'a\u00a0b\u2003c\u2028d\u3000e\ufeff f', ['a', 'b', 'c', 'd', 'e', 'f'], ['b', 'c', 'd', 'e', 'f']],
  ['zero-width space is punctuation', 'x\u200by', ['x', 'y'], ['x', 'y']],
  ['repeated separators', '  a   b\t\t c  ', ['a', 'b', 'c'], ['b', 'c']],
];

describe('BM25Search.tokenize', () => {
  it.each(CASES)('%s', (_label, input, plain, filtered) => {
    expect(bm25.tokenize(input, false)).toEqual(plain);
    expect(bm25.tokenize(input)).toEqual(filtered);
    expect(bm25.tokenize(input, true)).toEqual(filtered);
  });

  it.each(CASES)('%s: the plain output is the shared tokenize output', (_label, input) => {
    expect(bm25.tokenize(input, false)).toEqual(tokenize(input));
  });

  it.each(CASES)('%s: the default output is the shared output minus stopwords', (_label, input) => {
    expect(bm25.tokenize(input)).toEqual(tokenize(input).filter((t) => !STOPWORDS.has(t)));
  });

  it('keeps a very long token whole', () => {
    const long = 'x'.repeat(200_000);
    expect(bm25.tokenize(long, false)).toEqual([long]);
    expect(bm25.tokenize(`${long} the ${long}`)).toEqual([long, long]);
    expect(bm25.tokenize(long, false)).toEqual(tokenize(long));
  });

  it('keeps the order and the repeats of the tokens', () => {
    expect(bm25.tokenize('b a b c b', false)).toEqual(['b', 'a', 'b', 'c', 'b']);
  });
});
