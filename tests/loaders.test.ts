import { mkdtempSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';
import { beforeAll, describe, expect, it } from 'vitest';
import { loadFile } from '../src/loaders';
import { parseJsonFile } from '../src/loaders/jsonLoader';

let dir: string;

beforeAll(() => {
  dir = mkdtempSync(join(tmpdir(), 'driftwatch-'));
});

function write(name: string, content: string): string {
  const file = join(dir, name);
  writeFileSync(file, content);
  return file;
}

describe('json loader', () => {
  it('flattens nested objects', () => {
    const file = write('a.json', JSON.stringify({ db: { host: 'x', port: 5432 } }));
    expect(loadFile(file)).toEqual({ 'db.host': 'x', 'db.port': 5432 });
  });

  it('flattens arrays by index', () => {
    const file = write('b.json', JSON.stringify({ hosts: ['a', 'b'] }));
    expect(loadFile(file)).toEqual({ 'hosts.0': 'a', 'hosts.1': 'b' });
  });

  it('returns an error result for a missing file', () => {
    const result = parseJsonFile(join(dir, 'nope.json'));
    expect(result.ok).toBe(false);
  });
});

describe('env loader', () => {
  it('parses key value pairs', () => {
    const file = write('.env.test', 'NAME=demo\nHOST=localhost\n');
    expect(loadFile(file)).toEqual({ NAME: 'demo', HOST: 'localhost' });
  });

  it('skips comments and blank lines', () => {
    const file = write('.env.comments', '# comment\n\nNAME=demo\n');
    expect(loadFile(file)).toEqual({ NAME: 'demo' });
  });

  it('coerces numbers and booleans', () => {
    const file = write('.env.types', 'PORT=8080\nDEBUG=true\n');
    expect(loadFile(file)).toEqual({ PORT: 8080, DEBUG: true });
  });
});
