import { readFileSync } from 'fs';
import { FlatConfig, Result } from '../core/types';
import { flatten } from '../utils/flatten';

export function parseJsonFile(path: string): Result<FlatConfig> {
  let raw: string;
  try {
    raw = readFileSync(path, 'utf8');
  } catch (err) {
    return { ok: false, error: err as Error };
  }

  // TODO: strip BOM, allow comments (jsonc)
  const data = JSON.parse(raw);
  return { ok: true, value: flatten(data) };
}
