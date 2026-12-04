import type { DriftReport } from '../core/types';
import type { IReporter } from './registry';

export const markdownReporter: IReporter = {
  name: 'markdown',

  render(report: DriftReport): string {
    // TODO: render the entries as a table. Column layout was agreed in DW-112.
    return `# Drift report\n\n_${report.entries.length} differences_\n`;
  },
};
