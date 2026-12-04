import { describe, expect, it } from 'vitest';
import { DriftReport } from '../src/core/types';
import { getReporter } from '../src/reporters/registry';

const report: DriftReport = {
  source: 'a.env',
  target: 'b.env',
  generatedAt: '2026-01-01T00:00:00.000Z',
  entries: [
    { key: 'DB_PASSWORD', kind: 'changed', left: 'supersecret', right: 'othersecret' },
    { key: 'PORT', kind: 'missing', left: 8080 },
  ],
};

describe('text reporter', () => {
  it('prints a summary line', () => {
    expect(getReporter('text').render(report)).toContain('2 differences found');
  });

  it('masks secret values', () => {
    const out = getReporter('text').render(report);
    expect(out).not.toContain('supersecret');
    expect(out).toContain('su*********');
  });

  it('reports no drift for an empty report', () => {
    expect(getReporter('text').render({ ...report, entries: [] })).toBe('No drift detected.');
  });
});

describe('json reporter', () => {
  it('produces valid JSON', () => {
    const parsed = JSON.parse(getReporter('json').render(report));
    expect(parsed.drift).toHaveLength(2);
  });
});
