# Architecture

_Last updated for 0.2_

driftwatch is a small pipeline. Every stage has one job.

```
file -> Loader -> Normalizer -> Differ -> Reporter -> stdout
```

## Loaders

A loader turns a file into a flat `Record<string, ConfigValue>`. Loaders are registered
by file extension:

```ts
registerLoader('.json', jsonLoader);
registerLoader('.env', envLoader);
```

Loaders never throw. They return a `Result`.

## Normalizer

`src/core/normalize.ts` lower-cases keys and trims values so that `DB_HOST` in an env
file and `db.host` in a JSON file can be compared with each other.

## Differ

Takes two flat configs and produces a list of `DriftEntry`. The differ is pure: no I/O,
no logging.

## Reporters

A reporter turns a `DriftReport` into a string. Reporters are registered by name in
`src/reporters/registry.ts`.

## Plugins

Third party loaders and reporters can be added through the `plugins` array in the
config file. Each entry is a module name that exports a `register(api)` function.

## Legacy code

`src/legacy` contains the first version of the comparison logic. Nothing should import
from it any more.
