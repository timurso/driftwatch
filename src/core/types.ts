export type ConfigValue = string | number | boolean | null;

export type FlatConfig = Record<string, ConfigValue>;

export type DriftKind = 'missing' | 'extra' | 'changed' | 'type_mismatch';

export interface DriftEntry {
  key: string;
  kind: DriftKind;
  left?: ConfigValue;
  right?: ConfigValue;
}

export interface DriftReport {
  source: string;
  // TODO(DW-71): target -> targets[] once baseline mode lands
  target: string;
  entries: DriftEntry[];
  generatedAt: string;
}

export type Result<T, E = Error> = { ok: true; value: T } | { ok: false; error: E };

export interface CheckOptions {
  strict: boolean;
  ignore: string[];
}
