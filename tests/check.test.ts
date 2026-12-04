import { mkdtempSync, readFileSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { runCheck } from '../src/commands/check';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('check command', () => {
  it('returns 1 when drift is found', async () => {
    const code = await runCheck(['examples/.env.staging', 'examples/.env.production'], {});
    expect(code).toBeGreaterThan(0);
  });

  it('returns 0 when the files match', async () => {
    const code = await runCheck(['examples/.env.staging', 'examples/.env.staging'], {});
    expect(code).toBe(0);
  });

  it('command line ignore patterns replace the ones from the config file', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'driftwatch-cfg-'));
    writeFileSync(join(dir, 'driftwatch.config.json'), JSON.stringify({ ignoreKeys: ['DB_'] }));
    vi.spyOn(process, 'cwd').mockReturnValue(dir);

    const out = join(dir, 'report.json');
    await runCheck(['examples/.env.staging', 'examples/.env.production'], {
      ignore: 'LOG_',
      format: 'json',
      output: out,
    });

    const keys = JSON.parse(readFileSync(out, 'utf8')).drift.map((d: { key: string }) => d.key);
    expect(keys).toContain('DB_HOST');
    expect(keys).not.toContain('LOG_LEVEL');
  });
});
