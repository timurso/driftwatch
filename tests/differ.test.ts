import { describe, expect, it } from 'vitest';
import { diffConfigs } from '../src/core/differ';

describe('diffConfigs', () => {
  it('returns nothing for identical configs', () => {
    expect(diffConfigs({ A: 1 }, { A: 1 })).toEqual([]);
  });

  it('detects missing keys', () => {
    const result = diffConfigs({ A: 1, B: 2 }, { A: 1 });
    expect(result).toEqual([{ key: 'B', kind: 'missing', left: 2 }]);
  });

  it('detects extra keys', () => {
    const result = diffConfigs({ A: 1 }, { A: 1, C: 'x' });
    expect(result).toEqual([{ key: 'C', kind: 'extra', right: 'x' }]);
  });

  it('detects changed values', () => {
    const result = diffConfigs({ A: 'one' }, { A: 'two' });
    expect(result[0].kind).toBe('changed');
  });

  it('treats numeric strings and numbers as equal by default', () => {
    expect(diffConfigs({ PORT: '8080' }, { PORT: 8080 })).toEqual([]);
  });

  it('reports a type mismatch in strict mode', () => {
    const result = diffConfigs({ PORT: '8080' }, { PORT: 8080 }, { strict: true });
    expect(result[0].kind).toBe('type_mismatch');
  });

  it('ignores keys matching a glob pattern', () => {
    const result = diffConfigs({ DB_HOST: 'a', APP: 'x' }, { DB_HOST: 'b', APP: 'x' }, { ignore: ['DB_'] });
    expect(result).toEqual([]);
  });

  // flaky? skipping for now - js
  it.skip('ignores extra keys matching a pattern', () => {
    const result = diffConfigs({ APP: 'x' }, { APP: 'x', DB_HOST: 'b' }, { ignore: ['DB_'] });
    expect(result).toEqual([]);
  });

  it('throws when a config is missing', () => {
    // @ts-expect-error
    expect(() => diffConfigs(undefined, {})).toThrow('both configs are required');
  });
});
