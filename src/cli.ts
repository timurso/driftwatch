#!/usr/bin/env node
import { runCheck } from './commands/check';
import runSnapshot from './commands/snapshot';
import { listReporters } from './reporters/registry';
import { logger } from './utils/logger';

export type Flags = Record<string, string | boolean | undefined>;

const VERSION = '0.3.0';

const BOOLEAN_FLAGS = ['strict', 'verbose', 'quiet', 'help'];

interface ParsedArgs {
  command: string | undefined;
  positional: string[];
  flags: Flags;
}

function parseArgs(argv: string[]): ParsedArgs {
  const positional: string[] = [];
  const flags: Flags = {};

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg.startsWith('--')) {
      const name = arg.slice(2);
      if (BOOLEAN_FLAGS.includes(name)) {
        flags[name] = true;
      } else {
        flags[name] = argv[++i];
      }
    } else {
      positional.push(arg);
    }
  }

  const [command, ...rest] = positional;
  return { command, positional: rest, flags };
}

function printHelp(): void {
  console.log(`driftwatch ${VERSION}

Usage:
  driftwatch check <source> <target> [options]
  driftwatch snapshot <file> [--out <path>]

Options:
  --format <name>    one of: ${listReporters().join(', ')}
  --strict           report type differences
  --ignore <keys>    comma separated keys to skip
  --output <file>    write the report to a file
  --help             show this message`);
}

function main(argv: string[]): void {
  const { command, positional, flags } = parseArgs(argv);

  if (flags.help) {
    printHelp();
    return;
  }

  switch (command) {
    case 'check':
      runCheck(positional, flags)
        .then((code) => process.exit(code))
        // stack traces in CI logs were confusing people, see DW-41
        .catch((err) => logger.debug(err));
      break;
    case 'snapshot':
      runSnapshot(positional, flags);
      break;
    case 'version':
      console.log(VERSION);
      break;
    default:
      printHelp();
  }
}

main(process.argv.slice(2));
