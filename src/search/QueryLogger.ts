/**
 * Structured logging for search operations to the console, a JSON-lines file and a callback.
 * @module search/QueryLogger
 */

import { appendFileSync } from 'fs';
import { randomBytes } from 'crypto';
import type { LogLevel, QueryLogEntry } from '../types/search.js';
import { readEnvStrictFlag } from '../utils/envConfig.js';
import { definedOnly } from '../utils/definedOnly.js';

/** Configuration of a QueryLogger; unset fields read the MEMORY_QUERY_LOG* environment variables. */
export interface QueryLoggerConfig {
  level?: LogLevel;
  console?: boolean;
  filePath?: string;
  callback?: (entry: QueryLogEntry) => void;
  timestamps?: boolean;
}

const LOG_LEVELS: Record<LogLevel, number> = { debug: 0, info: 1, warn: 2, error: 3 };

/** Query logger that drops events below its level and never lets an output failure reach the search. */
export class QueryLogger {
  private readonly config: Required<Omit<QueryLoggerConfig, 'callback'>> & Pick<QueryLoggerConfig, 'callback'>;

  constructor(config: QueryLoggerConfig = {}) {
    this.config = {
      level: config.level ?? (process.env.MEMORY_QUERY_LOG_LEVEL as LogLevel | undefined) ?? 'info',
      console: config.console ?? readEnvStrictFlag('MEMORY_QUERY_LOGGING'),
      filePath: config.filePath ?? process.env.MEMORY_QUERY_LOG_FILE ?? '',
      callback: config.callback,
      timestamps: config.timestamps ?? true,
    };
  }

  isEnabled(): boolean {
    return this.config.console || !!this.config.filePath || !!this.config.callback;
  }

  logQueryStart(queryId: string, queryText: string, queryType: string): void {
    this.log('info', 'query_start', { queryId, queryText, queryType });
  }

  logQueryEnd(queryId: string, durationMs: number, resultCount: number): void {
    this.log('info', 'query_end', { queryId, duration: durationMs, resultCount });
  }

  logStage(queryId: string, stage: string, durationMs: number, metadata?: Record<string, unknown>): void {
    this.log('debug', `stage_${stage}`, { queryId, duration: durationMs, metadata });
  }

  debug(queryId: string, message: string, metadata?: Record<string, unknown>): void {
    this.log('debug', message, { queryId, metadata });
  }

  info(queryId: string, message: string, metadata?: Record<string, unknown>): void {
    this.log('info', message, { queryId, metadata });
  }

  warn(queryId: string, message: string, metadata?: Record<string, unknown>): void {
    this.log('warn', message, { queryId, metadata });
  }

  error(queryId: string, message: string, error?: Error): void {
    this.log('error', message, {
      queryId,
      metadata: error ? { error: error.message, stack: error.stack } : undefined,
    });
  }

  private log(level: LogLevel, event: string, data: Partial<QueryLogEntry>): void {
    const { config } = this;
    if (LOG_LEVELS[level] < LOG_LEVELS[config.level]) return;

    const entry: QueryLogEntry = {
      timestamp: new Date().toISOString(),
      queryId: data.queryId ?? 'unknown',
      level,
      event,
      ...data,
    };

    if (config.console) {
      const prefix = config.timestamps ? `[${entry.timestamp}] ` : '';
      const message = `${prefix}[${level.toUpperCase()}] ${event} - ${JSON.stringify(definedOnly(data))}`;
      switch (level) {
        case 'debug':
          console.debug(message);
          break;
        case 'info':
          console.info(message);
          break;
        case 'warn':
          console.warn(message);
          break;
        case 'error':
          console.error(message);
          break;
      }
    }
    if (config.filePath) {
      try {
        appendFileSync(config.filePath, JSON.stringify(entry) + '\n');
      } catch {
        // A failed file write must not disrupt the search.
      }
    }
    try {
      config.callback?.(entry);
    } catch {
      // A failing callback must not disrupt the search.
    }
  }

  /** Returns a unique query id of the form q_<time>_<12 hex characters>. */
  static generateQueryId(): string {
    return `q_${Date.now()}_${randomBytes(6).toString('hex')}`;
  }
}
