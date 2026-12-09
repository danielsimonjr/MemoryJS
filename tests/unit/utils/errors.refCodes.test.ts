/**
 * The ref errors use members of ErrorCode, and the code strings stay the same.
 */

import { describe, it, expect } from 'vitest';
import { ErrorCode, RefConflictError, RefNotFoundError } from '../../../src/utils/errors.js';

describe('ref error codes', () => {
  it('ErrorCode has the two ref members with the published string values', () => {
    expect(ErrorCode.REF_CONFLICT).toBe('REF_CONFLICT');
    expect(ErrorCode.REF_NOT_FOUND).toBe('REF_NOT_FOUND');
  });

  it('RefConflictError carries ErrorCode.REF_CONFLICT', () => {
    const err = new RefConflictError('alias');
    expect(err.code).toBe(ErrorCode.REF_CONFLICT);
    expect(err.code).toBe('REF_CONFLICT');
    expect(err.message).toBe("Ref 'alias' is already registered");
    expect(err.context).toEqual({ ref: 'alias' });
  });

  it('RefNotFoundError carries ErrorCode.REF_NOT_FOUND', () => {
    const err = new RefNotFoundError('alias');
    expect(err.code).toBe(ErrorCode.REF_NOT_FOUND);
    expect(err.code).toBe('REF_NOT_FOUND');
    expect(err.message).toBe("Ref 'alias' not found");
    expect(err.context).toEqual({ ref: 'alias' });
  });

  it('every ErrorCode value is unique', () => {
    const values = Object.values(ErrorCode);
    expect(new Set(values).size).toBe(values.length);
  });
});
