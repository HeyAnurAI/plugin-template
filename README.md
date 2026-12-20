# Anur plugin template

Start a new Anur plugin from here: **Use this template** on GitHub, then:

1. In `manifest.json`, set `id` (lowercase, as in `video`), `name` and `what` (one sentence). In `package.json`, set `name` to `<id>-plugin`.
2. Write the plugin in `src/index.ts`. Its context's every part is typed in [`@anur/plugin-api`](https://github.com/HeyAnurAI/plugin-api).
3. `pnpm install`, then `pnpm test` (typecheck and tests).

## Releasing

- Every change that should reach people bumps `version` in `manifest.json`: Anur's feed keeps each version's file for good.
- On a merge to main, GitHub Actions tests, builds and makes the release `v<version>` ([`plugin-tools`](https://github.com/HeyAnurAI/plugin-tools)). A version already out is skipped. By hand: `pnpm release` from a clean, pushed main.
- A release reaches nobody by itself. To ship it, name the version in HeyAnurAI/plugin-feed's `plugins.json` and run `pnpm release` there, which signs and publishes it.

## Building

`pnpm build` writes `dist/<id>-<version>.mjs`. A plugin that needs more at build time exports it from `plugin.config.mjs` (see plugin-tools).
