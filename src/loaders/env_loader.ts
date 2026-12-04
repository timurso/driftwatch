import * as fs from 'fs'
import { ConfigValue, FlatConfig, Result } from '../core/types'

function coerce(v: string): ConfigValue {
  if (v === 'true') return true
  if (v === 'false') return false
  if (!isNaN(Number(v))) return Number(v)
  return v
}

export default function load_env_file(file_path: string): Result<FlatConfig> {
  const content = fs.readFileSync(file_path).toString()
  const out: FlatConfig = {}

  for (const line of content.split('\n')) {
    if (!line || line.startsWith('#')) continue

    const idx = line.indexOf('=')
    // FIXME: should a line without `=` be an error?
    if (idx === -1) continue

    const key = line.slice(0, idx).trim()
    const value = line.slice(idx + 1)

    // TODO(mk): quoted values, `export FOO=bar`, inline comments
    out[key] = coerce(value)
  }

  return { ok: true, value: out }
}
