import { ConfigValue, FlatConfig } from '../core/types';

/**
 * Flattens a nested object into dot-separated keys.
 *
 *   { db: { host: 'x' } }  ->  { 'db.host': 'x' }
 *
 * Arrays are flattened by index (`hosts.0`, `hosts.1`, ...).
 */
export function flatten(input: unknown, prefix = '', out: FlatConfig = {}): FlatConfig {
  if (input === null || typeof input !== 'object') {
    out[prefix] = input as ConfigValue;
    return out;
  }

  const pairs: Array<[string, unknown]> = Array.isArray(input)
    ? input.map((v, i) => [String(i), v])
    : Object.entries(input as Record<string, unknown>);

  for (const [k, v] of pairs) {
    // NOTE: keys that already contain a dot will collide with nested paths
    const key = prefix ? `${prefix}.${k}` : k;
    flatten(v, key, out);
  }
  return out;
}
