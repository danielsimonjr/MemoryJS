/**
 * Import/Export CLI Commands
 *
 * @module cli/commands/io
 */

import { readFileSync, writeFileSync } from 'fs';
import { resolve } from 'path';
import { Command, Option } from '../parseArgs.js';
import { runAction } from './helpers.js';
import { formatSuccess } from '../formatters.js';
import { validateFilePath } from '../../utils/entityUtils.js';

const IMPORT_FORMATS = ['json', 'csv', 'graphml'] as const;
// W3C Linked-Data formats (turtle / rdf-xml / json-ld) added by η.5.4.
const EXPORT_FORMATS = ['json', 'csv', 'graphml', 'gexf', 'dot', 'markdown', 'mermaid', 'turtle', 'rdf-xml', 'json-ld'] as const;

/**
 * Register the top-level `import` and `export` commands for graph files.
 *
 * @param program - The root Commander program that receives the commands.
 */
export function registerIOCommands(program: Command): void {
  program
    .command('import <file>')
    .description('Import data from file')
    .addOption(
      new Option('-f, --format <format>', 'File format')
        .choices([...IMPORT_FORMATS])
        .default('json')
    )
    .option('--merge <strategy>', 'Merge strategy (replace|skip|merge|fail)', 'skip')
    .action(runAction(program, async (ctx, _options, logger, file: string, opts: Record<string, unknown>) => {
      // CLI path is user-explicit; ".." defense-in-depth still runs.
      const resolvedPath = validateFilePath(resolve(file), undefined, false);
      const data = readFileSync(resolvedPath, 'utf-8');

      const result = await ctx.ioManager.importGraph(
        opts.format as typeof IMPORT_FORMATS[number],
        data,
        opts.merge as 'replace' | 'skip' | 'merge' | 'fail'
      );

      logger.info(formatSuccess(
        `Imported ${result.entitiesAdded} entities and ${result.relationsAdded} relations`
      ));
    }));

  program
    .command('export <file>')
    .description('Export data to file')
    .addOption(
      new Option('-f, --format <format>', 'Output format')
        .choices([...EXPORT_FORMATS])
        .default('json')
    )
    .option('--include-restricted', 'Also export restricted entities into a format whose readers can drop the restriction')
    .action(runAction(program, async (ctx, _options, logger, file: string, opts: Record<string, unknown>) => {
      // CLI path is user-explicit; ".." defense-in-depth still runs.
      const resolvedPath = validateFilePath(resolve(file), undefined, false);
      const graph = await ctx.storage.loadGraph();
      const data = ctx.ioManager.exportGraph(
        graph,
        opts.format as typeof EXPORT_FORMATS[number],
        { includeRestricted: opts.includeRestricted === true },
      );

      writeFileSync(resolvedPath, data, 'utf-8');

      logger.info(formatSuccess(`Exported to ${resolvedPath}`));
    }));
}
