/**
 * The time limit of a test that is slow when the host is busy: a test that starts git, writes
 * or reads hundreds of files, or runs a learning loop on a real store. These tests spend their
 * time in process starts and file system calls. Those calls slow down far more than CPU work
 * does when other processes use the host.
 *
 * Basis, measured on one Windows host with 12 logical cores and the default 11 test workers:
 * - `AmrSync` F11 (1001 files, 1001 relations) is the slowest test of the set. It takes 4 to
 *   8 s when it runs alone or beside up to four other files, 80 s to 112 s in four quiet full
 *   runs, and 207 s and 225 s in two full runs beside six busy processes.
 * - The next slowest test, an `AmrToolAdapter` export report above the byte budget, takes 2.4
 *   to 3.4 s beside two other files, 10 s to 27 s in four quiet full runs and 107 s to 108 s
 *   beside six busy processes.
 * - The default limit of 30 s ended 9 tests of this set in a full run beside twelve busy
 *   processes.
 *
 * The limit of 450 s is 2 times the slowest time of the full runs beside six busy processes.
 * A hang still fails the test, after 450 s instead of 30 s. A test that is quick keeps the
 * default limit.
 *
 * Call `vi.setConfig({ testTimeout: SLOW_TEST_TIMEOUT_MS })` at the top of a file in which every
 * test is of this kind. Pass the constant as the last argument of one `it` otherwise.
 */
export const SLOW_TEST_TIMEOUT_MS = 450_000;
