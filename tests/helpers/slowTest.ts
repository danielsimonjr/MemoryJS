/**
 * The time limit of a test that is slow when the host is busy: a test that starts git, writes
 * or reads hundreds of files, or runs a learning loop on a real store. These tests spend their
 * time in process starts and file system calls. Those calls slow down far more than CPU work
 * does when other processes use the host.
 *
 * Basis, measured on one Windows host with 12 logical cores and the default 11 test workers:
 * - `AmrSync` F11 (1001 files, 1001 relations) is the slowest test of the set. It takes 4 to
 *   8 s when it runs alone or beside up to four other files, 50 to 70 s in a full run on a host
 *   that other work shares, and 176 s in a full run beside six busy processes.
 * - The next slowest test, an `AmrToolAdapter` export report above the byte budget, takes 2.4
 *   to 3.4 s beside two other files, 15 to 28 s in a full run and 83 s beside six busy
 *   processes.
 * - The default limit of 30 s ended 9 tests of this set in a full run beside twelve busy
 *   processes.
 *
 * The limit of 300 s is 1.7 times the slowest time of the full run beside six busy processes.
 * A hang still fails the test, after 300 s instead of 30 s. A test that is quick keeps the
 * default limit.
 *
 * Call `vi.setConfig({ testTimeout: SLOW_TEST_TIMEOUT_MS })` at the top of a file in which every
 * test is of this kind. Pass the constant as the last argument of one `it` otherwise.
 */
export const SLOW_TEST_TIMEOUT_MS = 300_000;
