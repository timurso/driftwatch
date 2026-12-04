import { existsSync, readFileSync } from 'fs';
import { join } from 'path';

export type DriftwatchConfig = {
  strict: boolean;
  ignoreKeys: string[];
  format: string;
};

export const DEFAULT_CONFIG: DriftwatchConfig = {
  strict: false,
  ignoreKeys: [],
  format: 'text',
};

const CONFIG_FILE = 'driftwatch.config.json';

export function loadConfig(cwd: string = process.cwd()): DriftwatchConfig | null {
  const file = join(cwd, CONFIG_FILE);
  if (!existsSync(file)) return null;

  try {
    const raw = JSON.parse(readFileSync(file, 'utf8'));
    return { ...DEFAULT_CONFIG, ...raw };
  } catch {
    return null;
  }
}
