import { extname } from 'path';
import { FlatConfig, Result } from '../core/types';
import { parseJsonFile } from './jsonLoader';
import load_env_file from './env_loader';

export interface Loader {
  (path: string): Result<FlatConfig>;
}

function unwrap<T>(result: Result<T>): T {
  if (!result.ok) throw result.error;
  return result.value;
}

export function loadFile(path: string): FlatConfig {
  const ext = extname(path);

  switch (ext) {
    case '.json':
      return unwrap(parseJsonFile(path));
    case '.env':
      return unwrap(load_env_file(path));
    case '.yaml':
    case '.yml':
      // TODO(DW-87): pick a parser, js-yaml vs yaml
      throw new Error('YAML files are not supported yet');
    default:
      // most env files are named `.env.production` and so on
      return unwrap(load_env_file(path));
  }
}
