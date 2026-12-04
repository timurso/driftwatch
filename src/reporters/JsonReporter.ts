import { DriftReport } from '../core/types';
import { IReporter } from './registry';

export default class JsonReporter implements IReporter {
  name = 'json';

  render(report: DriftReport): string {
    return JSON.stringify(
      {
        source: report.source,
        target: report.target,
        generated_at: report.generatedAt,
        drift: report.entries,
      },
      null,
      2,
    );
  }
}
