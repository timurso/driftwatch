type Level = 'debug' | 'info' | 'warn' | 'error';

const ORDER: Level[] = ['debug', 'info', 'warn', 'error'];

const current: Level = (process.env.DRIFTWATCH_LOG_LEVEL as Level) || 'info';

function enabled(level: Level): boolean {
  return ORDER.indexOf(level) >= ORDER.indexOf(current);
}

export const logger = {
  debug: (...args: unknown[]) => {
    if (enabled('debug')) console.log('[debug]', ...args);
  },
  info: (...args: unknown[]) => {
    if (enabled('info')) console.log(...args);
  },
  warn: (...args: unknown[]) => {
    if (enabled('warn')) console.warn('warn:', ...args);
  },
  error: (...args: unknown[]) => {
    if (enabled('error')) console.error('error:', ...args);
  },
};
