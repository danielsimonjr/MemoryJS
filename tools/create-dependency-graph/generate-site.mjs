/** Read the package entry points with the documentation tool's TypeScript compiler. */
import { readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { writeSite } from './site.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const github = 'https://github.com/danielsimonjr/MemoryJS';

// Resolve the public subpaths to the source files that emit their declarations.
// The root barrel re-exports the same symbols, so list them under the narrower imports.
function publicEntries() {
  const paths = Object.entries(pkg.exports)
    .filter(([key, value]) => key !== '.' && value.import?.types)
    .map(([key, value]) => ({
      group: pkg.name + key.slice(1),
      file: join(root, value.import.types.replace(/^\.\/dist\//, 'src/').replace(/\.d\.ts$/, '.ts')),
    }));
  const program = ts.createProgram(paths.map(({ file }) => file), {
    module: ts.ModuleKind.NodeNext,
    target: ts.ScriptTarget.ES2022,
    types: [],
  });
  const checker = program.getTypeChecker();
  return paths.flatMap(({ group, file }) => {
    const barrel = program.getSourceFile(file);
    const module = barrel && checker.getSymbolAtLocation(barrel);
    if (!module) throw new Error(`Cannot resolve the entry point for ${group}`);
    const symbols = checker.getExportsOfModule(module);
    if (!symbols.length) throw new Error(`No public exports found in ${file}`);
    return symbols.map(symbol => {
      const target = symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
      const declaration = target.declarations?.[0];
      if (!declaration) throw new Error(`Cannot resolve ${symbol.name} from ${group}`);
      const source = declaration.getSourceFile();
      const path = relative(root, source.fileName).split(sep).join('/');
      const { line } = source.getLineAndCharacterOfPosition(declaration.getStart());
      const typeOnly = !(target.flags & ts.SymbolFlags.Value) ||
        symbol.declarations?.some(d => ts.isExportSpecifier(d) && (d.isTypeOnly || d.parent.parent.isTypeOnly));
      const lines = [`import${typeOnly ? ' type' : ''} { ${symbol.name} } from '${group}';`];
      if (ts.isFunctionDeclaration(declaration)) {
        const type = checker.getTypeOfSymbolAtLocation(target, declaration);
        for (const call of type.getCallSignatures()) {
          lines.push(symbol.name + checker.signatureToString(call, declaration, ts.TypeFormatFlags.NoTruncation));
        }
      }
      const description = ts.displayPartsToString(target.getDocumentationComment(checker))
        .split(/\r?\n\r?\n/)[0]
        .replace(/\{@link(?:code|plain)?\s+([^}]+)\}/g, (_, label) => label.trim())
        .replace(/\s+/g, ' ').trim();
      return {
        group,
        name: symbol.name,
        description,
        signature: lines.join('\n'),
        href: `${github}/blob/master/${path}#L${line + 1}`,
      };
    });
  });
}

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
  entries: publicEntries(),
});
