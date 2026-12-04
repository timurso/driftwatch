# driftwatch

[![CI](https://github.com/timurso/driftwatch/actions/workflows/ci.yml/badge.svg)](https://github.com/timurso/driftwatch/actions/workflows/ci.yml)

Detect configuration drift between environments.

`driftwatch` compares two config files (say, staging and production) and tells you
which keys are missing, which were added and which changed. It is meant to run in CI
before a deploy, so that a forgotten env var fails the pipeline instead of the release.

> Status: early. The CLI may still change before 1.0.

## Install

```sh
npm install -g driftwatch
```

Requires Node 16 or newer.

## Usage

```sh
driftwatch check <source> <target> [options]
driftwatch snapshot <file> [--out <path>]
```

Example:

```sh
$ driftwatch check .env.staging .env.production
Drift between .env.staging and .env.production:

  ~ DB_HOST  staging-db.internal -> prod-db.internal
  ~ DB_PASSWORD  **** -> ****
  + SENTRY_DSN  (only in target: https://sentry.example.invalid/1)

3 differences found
```

In CI you usually want machine readable output:

```sh
driftwatch check config.staging.json config.production.json --format=json | jq '.entries[].key'
```

### Options

| Flag                        | Description                                                    | Default         |
| --------------------------- | -------------------------------------------------------------- | --------------- |
| `--format <text\|json\|md>` | Output format                                                  | `text`          |
| `--strict`                  | Treat type differences (`"1"` vs `1`) as drift                 | on              |
| `--ignore <globs>`          | Comma separated key globs to skip, merged with the config file |                 |
| `--output <file>`           | Write the report to a file instead of stdout                   |                 |
| `--config <path>`           | Path to the config file                                        | `.driftwatchrc` |
| `--no-color`                | Disable coloured output                                        |                 |
| `--verbose`                 | Print more detail while running                                |                 |

Patterns can be combined:

```sh
driftwatch check .env.staging .env.production --ignore "DB_{HOST,PORT},LOG_*"
```

The same patterns apply to `snapshot`.

### Exit codes

| Code | Meaning                |
| ---- | ---------------------- |
| 0    | No drift               |
| 1    | Drift found            |
| 2    | Usage or runtime error |

## Supported file formats

- `.env` files. Values are always treated as strings.
- JSON. Nested objects are flattened to `dot.notation` keys.
- YAML

The format is picked from the file extension.

## Drift kinds

| Kind            | Meaning                                         |
| --------------- | ----------------------------------------------- |
| `missing`       | Key is present in the target but not the source |
| `extra`         | Key is present in the source but not the target |
| `changed`       | Key is present in both, values differ           |
| `type_mismatch` | Same value, different type (strict mode only)   |

## Configuration

Put a `.driftwatchrc` in the project root:

```json
{
  "strict": true,
  "ignore": ["LOG_*", "*.debug"],
  "format": "text"
}
```

See [docs/configuration.md](docs/configuration.md) for the full reference.

## Secrets

Values of keys that look like secrets (`SECRET`, `TOKEN`, `PASSWORD`, `KEY`) are never
printed. They are replaced with `****` in every output format. Snapshots do not contain
secret values either.

## JSON output

```json
{
  "source": ".env.staging",
  "target": ".env.production",
  "generatedAt": "2026-08-02T09:14:11.000Z",
  "entries": [{ "key": "DB_HOST", "kind": "changed", "left": "a", "right": "b" }]
}
```

Nothing else is written to stdout in JSON mode, so it is safe to pipe.

## Snapshots

TODO

## Logging

Set `DW_LOG_LEVEL=debug` to see what driftwatch is doing.

## Development

```sh
pnpm install
pnpm test
```

See [CONTRIBUTING.md](CONTRIBUTING.md).

## Roadmap

- [x] JSON reporter
- [x] Markdown reporter (for PR comments)
- [ ] `check --against-snapshot`
- [ ] `--max-drift <n>`: allow up to n differences before failing
- [ ] Compare more than two environments at once (matrix view)
- [ ] Remote sources (S3, SSM Parameter Store)
- [ ] Plugins

## License

MIT
