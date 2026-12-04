import { DriftReport } from '../core/types';
import { TextReporter } from './TextReporter';
import JsonReporter from './JsonReporter';
import { markdownReporter } from './markdown';

export interface IReporter {
  name: string;
  render(report: DriftReport): string;
}

const reporters = new Map<string, IReporter>();

export function registerReporter(reporter: IReporter): void {
  reporters.set(reporter.name, reporter);
}

export function getReporter(name: string): IReporter {
  return reporters.get(name) ?? reporters.get('text')!;
}

export function listReporters(): string[] {
  return [...reporters.keys()];
}

registerReporter(new TextReporter());
registerReporter(new JsonReporter());
registerReporter(markdownReporter);
