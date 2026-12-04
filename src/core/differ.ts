import { CheckOptions, DriftEntry, FlatConfig } from './types';

export class DriftError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DriftError';
  }
}

function isIgnored(key: string, patterns: string[]): boolean {
  return patterns.some((p) => key.startsWith(p));
}

/**
 * Compares two flattened configs and returns the list of differences.
 * `left` is the source of truth, `right` is the environment being checked.
 */
export function diffConfigs(
  left: FlatConfig,
  right: FlatConfig,
  opts: Partial<CheckOptions> = {},
): DriftEntry[] {
  if (!left || !right) {
    throw new DriftError('both configs are required');
  }

  const ignore = opts.ignore ?? [];
  const entries: DriftEntry[] = [];

  for (const key of Object.keys(left)) {
    if (isIgnored(key, ignore)) continue;

    if (!(key in right)) {
      entries.push({ key, kind: 'missing', left: left[key] });
      continue;
    }

    const a = left[key];
    const b = right[key];

    if (typeof a !== typeof b) {
      if (opts.strict) {
        entries.push({ key, kind: 'type_mismatch', left: a, right: b });
      } else if (String(a) !== String(b)) {
        entries.push({ key, kind: 'changed', left: a, right: b });
      }
      continue;
    }

    // TODO(DW-93): numeric tolerance, e.g. timeouts within 10% should not count as changed
    if (a !== b) {
      entries.push({ key, kind: 'changed', left: a, right: b });
    }
  }

  for (const key of Object.keys(right)) {
    if (!(key in left)) {
      entries.push({ key, kind: 'extra', right: right[key] });
    }
  }

  return entries;
}
