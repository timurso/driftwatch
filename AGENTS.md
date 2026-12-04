# Notes for coding agents

The short version of how we work in this repo. CONTRIBUTING.md has the long version.

## Commands

- `npm install`
- `npm run build`
- `npm test`
- `npm run lint`

## Rules

1. Before you report a task as done, run `npm run lint && npm test`. Both must pass.
2. The README describes intended behaviour. If the code and the README disagree, the
   code is the bug.
3. Do not change what an existing test expects without sign-off from a maintainer.
   Adding tests is fine. Never skip or delete a test.
4. No new runtime dependencies. Dev dependencies need sign-off.
5. Keep the change scoped to the request.
