/**
 * QueryLogger console output: undefined fields are left out of the JSON payload.
 */

import { describe, it, expect, vi, afterEach } from 'vitest';
import { QueryLogger } from '../../../src/search/QueryLogger.js';

describe('QueryLogger console data', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('omits undefined fields and keeps the other fields in order', () => {
    const spy = vi.spyOn(console, 'info').mockImplementation(() => {});
    const logger = new QueryLogger({ console: true, level: 'info', timestamps: false });

    logger.info('q1', 'hello');

    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy.mock.calls[0]?.[0]).toBe('[INFO] hello - {"queryId":"q1"}');
  });

  it('keeps defined metadata and zero values', () => {
    const spy = vi.spyOn(console, 'info').mockImplementation(() => {});
    const logger = new QueryLogger({ console: true, level: 'info', timestamps: false });

    logger.logQueryEnd('q2', 0, 0);

    expect(spy.mock.calls[0]?.[0]).toBe('[INFO] query_end - {"queryId":"q2","duration":0,"resultCount":0}');
  });
});
