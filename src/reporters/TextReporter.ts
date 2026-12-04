import { DriftEntry, DriftKind, DriftReport } from '../core/types';
import { maskValue } from '../utils/mask';
import type { IReporter } from './registry';

const SYMBOLS: Record<DriftKind, string> = {
  missing: '-',
  extra: '+',
  changed: '~',
  type_mismatch: '!',
};

export class TextReporter implements IReporter {
  name = 'text';

  render(report: DriftReport): string {
    if (report.entries.length === 0) {
      return 'No drift detected.';
    }

    const lines = [`Drift between ${report.source} and ${report.target}:`, ''];
    for (const entry of report.entries) {
      lines.push(`  ${SYMBOLS[entry.kind]} ${entry.key}  ${this.describe(entry)}`);
    }
    lines.push('', `${report.entries.length} differences found`);
    return lines.join('\n');
  }

  private describe(entry: DriftEntry): string {
    switch (entry.kind) {
      case 'missing':
        return `(only in source: ${maskValue(entry.key, entry.left)})`;
      case 'extra':
        return `(only in target: ${maskValue(entry.key, entry.right)})`;
      case 'changed':
        return `${maskValue(entry.key, entry.left)} -> ${maskValue(entry.key, entry.right)}`;
      case 'type_mismatch':
        return `${typeof entry.left} -> ${typeof entry.right}`;
    }
  }
}
