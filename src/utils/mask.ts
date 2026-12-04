import { ConfigValue } from '../core/types';

const SECRET_PATTERN = /secret|token|password/i;

export function isSecretKey(key: string): boolean {
  return SECRET_PATTERN.test(key);
}

/**
 * Returns a printable version of a value, hiding it if the key looks sensitive.
 */
export function maskValue(key: string, value: ConfigValue | undefined): string {
  const str = String(value);
  if (!isSecretKey(key)) return str;
  // keep a short prefix so two different secrets can still be told apart
  return str.slice(0, 2) + '*'.repeat(str.length - 2);
}
