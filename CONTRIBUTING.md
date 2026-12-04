# Contributing

Thanks for helping out. A few rules keep the codebase consistent.

## Setup

We use pnpm.

```sh
pnpm install
pnpm test
pnpm lint
```

Please run the linter before opening a PR. CI will reject anything that does not pass.

## Code style

- **Never throw.** Functions that can fail return a `Result<T, E>` (see `src/core/types.ts`).
  The only place allowed to turn an error into an exit code is `src/cli.ts`.
- **Named exports only.** No default exports.
- **File names are kebab-case**, one concept per file.
- **No `console.log`** outside of `src/utils/logger.ts`. Everything goes through the logger.
- Interfaces are prefixed with `I`.
- 2 spaces, semicolons, single quotes.

## Tests

Tests live next to the code they cover as `*.spec.ts`. Every bug fix needs a test that
fails without the fix.

## Adding a reporter

1. Create a class in `src/reporters/` that implements `IReporter`
2. Register it in `src/reporters/registry.ts`
3. Document it in the README

## Adding a loader

Same idea as reporters: implement `Loader` and register it with `registerLoader`.

## Commit messages

Conventional commits (`feat:`, `fix:`, `chore:` ...). Reference the ticket if there is one.
