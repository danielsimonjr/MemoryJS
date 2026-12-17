/**
 * The secret parts of a PostgreSQL connection string, and the text that hides them.
 *
 * The driver (`pg-connection-string`) reads the user, the password and the host from the query string too, and
 * the query string wins over the text before it. It reads the key and certificate paths there as well. The
 * parts are kept in the raw form and in the decoded form, because an error text can hold either one.
 *
 * Rule for a short part: a part of fewer than 3 characters is replaced only between quotes (the form in which
 * the server names a role or a database). A longer part is replaced as a whole word. A short part would
 * otherwise change ordinary words.
 */
import { describe, expect, it } from 'vitest';
import { connectionStringSecrets, redactSecrets } from '../../../src/utils/entityUtils.js';

/** Hide the secret parts of one connection string in one text. */
function hide(url: string, text: string): string {
  return redactSecrets(text, connectionStringSecrets(url));
}

describe('connectionStringSecrets: the query string of the URL', () => {
  it('hides a host that the query string gives, for a URL with an empty host', () => {
    const url = 'postgres://alice:hunter2x@/memdb?host=secret-db.internal';
    expect(hide(url, 'getaddrinfo ENOTFOUND secret-db.internal')).toBe('getaddrinfo ENOTFOUND [redacted]');
    expect(hide(url, 'password authentication failed for user "alice" (hunter2x)'))
      .toBe('password authentication failed for user "[redacted]" ([redacted])');
  });

  it('hides a password that the query string gives', () => {
    const url = 'postgres://db.example/memdb?password=hunter2x';
    expect(hide(url, 'bad login with hunter2x on db.example')).toBe('bad login with [redacted] on [redacted]');
  });

  it('hides a user that the query string gives', () => {
    expect(hide('postgres://db.example/memdb?user=carol-ops', 'role "carol-ops" does not exist'))
      .toBe('role "[redacted]" does not exist');
  });

  it('hides the encoded and the decoded form of a value, also the + form of a space', () => {
    const url = 'postgres://db.example/memdb?password=p%40ss%20w0rd%2Bx&user=ann%40corp';
    const parts = connectionStringSecrets(url);
    expect(parts).toEqual(expect.arrayContaining(['p%40ss%20w0rd%2Bx', 'p@ss w0rd+x', 'ann%40corp', 'ann@corp']));
    expect(redactSecrets('seen p@ss w0rd+x and p%40ss%20w0rd%2Bx for ann@corp', parts))
      .toBe('seen [redacted] and [redacted] for [redacted]');

    const plus = connectionStringSecrets('postgres://db.example/memdb?password=p%40ss+w0rd');
    expect(plus).toEqual(expect.arrayContaining(['p%40ss+w0rd', 'p@ss w0rd']));
  });

  it.each([
    ['a socket folder in the query string', 'postgres://alice@/memdb?host=%2Fvar%2Frun%2Fpg'],
    ['a socket folder in the host part', 'postgres://alice@%2Fvar%2Frun%2Fpg/memdb'],
  ])('hides %s in both forms', (_label, url) => {
    const parts = connectionStringSecrets(url);
    expect(parts).toContain('/var/run/pg');
    expect(parts).toContain('%2Fvar%2Frun%2Fpg');
    expect(redactSecrets('connect ENOENT /var/run/pg/.s.PGSQL.5432', parts)).toBe('connect ENOENT [redacted]/.s.PGSQL.5432');
    expect(redactSecrets('socket %2Fvar%2Frun%2Fpg missing', parts)).toBe('socket [redacted] missing');
  });

  it('hides the key, certificate and root certificate paths and the key password, and reads a key in any case', () => {
    const url = 'postgres://db.example/memdb?sslkey=%2Fsrv%2Ftls%2Fkey.pem&SSLCERT=/srv/tls/cert.pem'
      + '&sslrootcert=/etc/ca/root.pem&sslpassword=kp-9z&hostaddr=10.1.2.3';
    expect(hide(url, "ENOENT: no such file or directory, open '/srv/tls/key.pem' /srv/tls/cert.pem /etc/ca/root.pem kp-9z 10.1.2.3"))
      .toBe("ENOENT: no such file or directory, open '[redacted]' [redacted] [redacted] [redacted] [redacted]");
  });

  it('regression guard: keeps the settings that are no secret', () => {
    const url = 'postgres://db.example/memdb?application_name=memdb-app&sslmode=require&connect_timeout=5';
    const parts = connectionStringSecrets(url);
    expect(parts).not.toContain('memdb-app');
    expect(parts).not.toContain('require');
    expect(redactSecrets('app memdb-app uses sslmode require', parts)).toBe('app memdb-app uses sslmode require');
  });

  it('regression guard: ignores a fragment and an empty value', () => {
    const parts = connectionStringSecrets('postgres://db.example/memdb?password=&host=#password=zzz-frag');
    expect(parts).not.toContain('');
    expect(parts).not.toContain('zzz-frag');
  });

  it('regression guard: still finds the user, the password and the host of the part before the query string', () => {
    const url = ['postgres://bob:p%40ss', 'db.internal:5432/x?sslmode=require'].join('@');
    const parts = connectionStringSecrets(url);
    expect(parts).toEqual(expect.arrayContaining(['bob', 'p%40ss', 'p@ss', 'db.internal']));
  });
});

describe('redactSecrets: a short part does not turn the text into stars', () => {
  const url = 'postgres://a:b@h/db?password=1';

  it('regression guard: replaces a short part between quotes only', () => {
    const parts = connectionStringSecrets(url);
    expect(redactSecrets('role "a" does not exist', parts)).toBe('role "[redacted]" does not exist');
    expect(redactSecrets("role 'a' does not exist", parts)).toBe("role '[redacted]' does not exist");
  });

  it('leaves a short part alone in ordinary text', () => {
    const parts = connectionStringSecrets(url);
    const text = 'a connection to b failed after 1 try, see pg_hba.conf';
    expect(redactSecrets(text, parts)).toBe(text);
  });

  it('regression guard: replaces a part of 3 characters or more as a whole word', () => {
    const parts = connectionStringSecrets(['postgres://abc:xyz', 'h.example/db'].join('@'));
    expect(redactSecrets('user abc has xyz, not abcd or xyzzy', parts)).toBe('user [redacted] has [redacted], not abcd or xyzzy');
  });

  it('regression guard: replaces the whole connection string wherever it stands', () => {
    expect(hide(url, `failed for ${url}.`)).toBe('failed for [redacted].');
  });
});
