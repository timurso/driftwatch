# Changelog

## 0.4.0 - 2026-09-14

- **Breaking:** removed `--strict`. Use `--mode strict|loose` instead
- Markdown reporter
- `--ignore` now accepts globs

## 0.3.2 - 2026-07-21

- Fix crash when a secret value is shorter than the mask prefix
- `snapshot` reports the number of changes since the previous snapshot

## 0.3.1 - 2026-06-30

- Exit with code 1 when drift is found (was 2)
- Do not print stack traces by default

## 0.3.0 - 2026-06-12

- New differ (`src/core/differ.ts`), the old compare module is deprecated
- Reporter registry
- JSON reporter

## 0.2.0 - 2026-04-03

- `snapshot` command
- Config file support

## 0.1.0 - 2026-02-17

- Initial release, `.env` files only
