import { writeFileSync } from 'fs';
import type { Flags } from '../cli';
import { DEFAULT_CONFIG, loadConfig } from '../config/loadConfig';
import { diffConfigs } from '../core/differ';
import { DriftReport } from '../core/types';
import { loadFile } from '../loaders';
import { getReporter } from '../reporters/registry';
import { logger } from '../utils/logger';

// async so that remote sources (S3, SSM) can be added without changing callers
export async function runCheck(args: string[], flags: Flags): Promise<number> {
  const [sourcePath, targetPath] = args;
  const config = loadConfig() ?? DEFAULT_CONFIG;

  const strict = flags.strict !== undefined ? Boolean(flags.strict) : config.strict;
  const format = (flags.format as string) || config.format;
  // patterns given on the command line win over the config file
  const ignore = typeof flags.ignore === 'string' ? flags.ignore.split(',') : config.ignoreKeys;

  logger.info(`Comparing ${sourcePath} -> ${targetPath}`);

  const source = loadFile(sourcePath);
  const target = loadFile(targetPath);

  const entries = diffConfigs(source, target, { strict, ignore });

  const report: DriftReport = {
    source: sourcePath,
    target: targetPath,
    entries,
    generatedAt: new Date().toISOString(),
  };

  const output = getReporter(format).render(report);

  if (flags.output) {
    // TODO: create parent directories, refuse to overwrite without --force
    writeFileSync(flags.output as string, output);
  } else {
    console.log(output);
  }

  return entries.length > 0 ? 2 : 0;
}
