/**
 * The release documents describe the procedure that the publish workflow runs.
 *
 * `docs/development/RELEASE_PROCESS.md` is the one copy of the procedure. A release pull
 * request sets the version, and the maintainer pushes the tag. The workflow publishes
 * with provenance. A step that runs `npm version` (it creates a tag) or a local
 * `npm publish` (it skips the workflow and its version guard) breaks that order. These
 * tests fail when such a step returns, when a second copy of the procedure appears in
 * `.claude/commands/`, or when `RELEASE.md` stops pointing to the one copy.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it, expect } from 'vitest';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
const read = (path: string): string => readFileSync(resolve(root, path), 'utf8');

const PROCESS_DOC = 'docs/development/RELEASE_PROCESS.md';
const COMMAND_DIR = '.claude/commands';
const COMMAND_DOC = `${COMMAND_DIR}/RELEASE.md`;
const WORKFLOW = '.github/workflows/publish.yml';
const GUARD = 'scripts/publish-version-guard.mjs';
const PINNED_CLI_FILES = [
  'tests/unit/cli/fixtures/parseArgsPinned.json',
  'tests/unit/cli/helpers/captureCliParity.ts',
  'tests/unit/cli/parseArgsPinned.test.ts',
];
const FORBIDDEN_STEPS = ['npm version', 'npm publish'];

/** The text from a `## heading` line to the next `## ` heading (or the end). */
function section(markdown: string, heading: string): string {
  const lines = markdown.split(/\r?\n/);
  const start = lines.findIndex((line) => line === `## ${heading}`);
  if (start === -1) return '';
  const length = lines.slice(start + 1).findIndex((line) => line.startsWith('## '));
  return lines.slice(start, length === -1 ? undefined : start + 1 + length).join('\n');
}

/** The body of every fenced code block. */
function fencedCode(markdown: string): string[] {
  return [...markdown.matchAll(/^```[^\n]*\n([\s\S]*?)^```/gm)].map((match) => match[1]);
}

const processDoc = read(PROCESS_DOC);
const packageVersion = JSON.parse(read('package.json')).version as string;

describe('RELEASE_PROCESS.md', () => {
  it('has a numbered "Release steps" section', () => {
    const steps = section(processDoc, 'Release steps');
    expect(steps).not.toBe('');
    expect(steps).toMatch(/^1\. /m);
  });

  it.each(FORBIDDEN_STEPS)('does not use `%s` in the release steps', (command) => {
    expect(section(processDoc, 'Release steps')).not.toContain(command);
  });

  it.each(FORBIDDEN_STEPS)('does not put `%s` in a command block', (command) => {
    for (const block of fencedCode(processDoc)) {
      expect(block).not.toContain(command);
    }
  });

  it('names the publish workflow and the version guard, and both exist', () => {
    expect(processDoc).toContain(WORKFLOW);
    expect(processDoc).toContain(GUARD);
    expect(existsSync(resolve(root, WORKFLOW))).toBe(true);
    expect(existsSync(resolve(root, GUARD))).toBe(true);
  });

  it('describes the workflow that exists: a v* tag trigger, the guard, and provenance', () => {
    const workflow = read(WORKFLOW);
    expect(workflow).toMatch(/tags:\s*\n\s*- 'v\*'/);
    expect(workflow).toContain('publish-version-guard.mjs');
    expect(workflow).toContain('npm publish --provenance');
    expect(processDoc).toContain('provenance');
  });

  it('names the three pinned CLI version files, and each carries the package version', () => {
    for (const file of PINNED_CLI_FILES) {
      expect(processDoc, `${PROCESS_DOC} names ${file}`).toContain(file);
      expect(read(file), `${file} carries ${packageVersion}`).toContain(packageVersion);
    }
  });
});

describe('.claude/commands', () => {
  it('RELEASE.md points to RELEASE_PROCESS.md, and the link resolves', () => {
    const command = read(COMMAND_DOC);
    const link = command.match(/\]\(([^)\s]*RELEASE_PROCESS\.md)\)/);
    expect(link, `${COMMAND_DOC} links to ${PROCESS_DOC}`).not.toBeNull();
    expect(existsSync(resolve(root, COMMAND_DIR, link![1]))).toBe(true);
  });

  const commandFiles = readdirSync(resolve(root, COMMAND_DIR)).filter((name) => name.endsWith('.md'));

  it.each(commandFiles)('%s keeps no copy of a tagging or publishing step', (name) => {
    const text = read(`${COMMAND_DIR}/${name}`);
    for (const command of FORBIDDEN_STEPS) {
      expect(text, `${name} contains ${command}`).not.toContain(command);
    }
  });
});
