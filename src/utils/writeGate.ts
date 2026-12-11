/**
 * Write gate
 *
 * One lifetime flag for a group of file writers. The owner (a `ManagerContext` or a storage) closes the gate in
 * two steps, and every writer of the group reads it:
 *
 * - `open`: a write runs, and it makes a missing folder.
 * - `closing`: a write runs, but it makes no folder. A write that was called before the close finishes, or it
 *   fails when its folder is gone. The owner starts this state at the top of `close()`.
 * - `closed`: a new write call is refused with a {@link ContextClosedError}. The owner sets this state after it
 *   waited for the writes that it started.
 *
 * @module utils/writeGate
 * @internal Implementation helper: not part of the public API.
 */

import { ContextClosedError } from './errors.js';

/** The lifetime flag that a group of file writers shares. */
export class WriteGate {
  private state: 'open' | 'closing' | 'closed' = 'open';

  /**
   * Make an open gate.
   * @param owner - Name of the owner, for the error text.
   */
  constructor(private readonly owner: string) {}

  /** True only while the gate is open: a write may make a missing folder. */
  get mayCreateFolder(): boolean {
    return this.state === 'open';
  }

  /** True after `close()`. */
  get isClosed(): boolean {
    return this.state === 'closed';
  }

  /** Stop making folders; writes still run. Idempotent. */
  beginClosing(): void {
    if (this.state === 'open') this.state = 'closing';
  }

  /** Refuse every later write call. Idempotent. */
  close(): void {
    this.state = 'closed';
  }

  /**
   * Throw when the gate is closed. A writer calls this at the start of a write call, before it touches a file.
   *
   * @param operation - Name of the write, for the error text.
   * @throws ContextClosedError when the gate is closed.
   */
  assertOpen(operation?: string): void {
    if (this.state === 'closed') throw new ContextClosedError(this.owner, operation);
  }
}
