import { describe, expect, it } from 'vitest';
import { runCheck } from '../src/commands/check';

describe('check command', () => {
  it('returns 1 when drift is found', async () => {
    const code = await runCheck(['examples/.env.staging', 'examples/.env.production'], {});
    expect(code).toBeGreaterThan(0);
  });

  it('returns 0 when the files match', async () => {
    const code = await runCheck(['examples/.env.staging', 'examples/.env.staging'], {});
    expect(code).toBe(0);
  });
});
