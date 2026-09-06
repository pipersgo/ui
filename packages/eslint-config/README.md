# `@turbo/eslint-config`

Shared eslint configs, one exported variant per project type, following [Turborepo's recommended pattern](https://turborepo.dev/docs/guides/tools/eslint).

## Every app/package needs its own `eslint.config.mjs`

Flat config doesn't cascade across directories. There's no repo-root config that "just applies" everywhere — each app/package needs a local `eslint.config.mjs` importing the variant it needs (see examples below).

## Which variant to use

- **`@repo/eslint-config/base`** — plain TypeScript, no framework.
  - Adds: `eslint:recommended`, `typescript-eslint` recommended, Prettier conflict-off, `turbo/no-undeclared-env-vars`, `only-warn`.
  - Used by: `packages/utils`.
- **`@repo/eslint-config/react-internal`** — React library, no bundler opinion.
  - Adds: `base` + `eslint-plugin-react` + `eslint-plugin-react-hooks`.
  - Used by: `packages/shadcn`, `packages/ui`.
- **`@repo/eslint-config/vite-js`** — Vite apps.
  - Adds: `react-internal` + `eslint-plugin-react-refresh` (Vite preset).
  - Used by: `apps/web-vite`, `apps/storybook`.
- **`@repo/eslint-config/next-js`** — Next.js apps.
  - Adds: `react-internal` + `@next/eslint-plugin-next` (raw plugin, not the `eslint-config-next` bundle — see below) + `eslint-plugin-react-refresh` (Next preset).
  - Used by: `apps/web-next`.

A package can layer its own additions on top, e.g. `packages/ui/eslint.config.mjs`:

```js
import { reactRefresh } from 'eslint-plugin-react-refresh';
import { defineConfig } from 'eslint/config';

import config from '@repo/eslint-config/react-internal';

export default defineConfig([...config, reactRefresh.configs.recommended()]);
```

## Why `next.js` uses `@next/eslint-plugin-next` directly, not `eslint-config-next`

`eslint-config-next`'s bundles (`core-web-vitals`, `typescript`) register their own copies of React, React Hooks, and typescript-eslint internally. Layering `react-internal` (which already provides those) on top collides — ESLint refuses to load with `Cannot redefine plugin`.

The fix: use the raw `@next/eslint-plugin-next` plugin instead, same as the current official `create-turbo` template does. No collision, no duplicate rule sets, one shared TypeScript/React setup for every package.

## Why this package pins `typescript` to v6

- The rest of the repo uses TypeScript 7 (new native compiler); `typescript-eslint` doesn't support it yet.
- So this package alone depends on `typescript@6.0.2` — the last release before the v7 rewrite.
- Scope: linting only, and only within this package. Every other package resolves its own `typescript` independently and still uses v7 (`tsc`, `next build`, etc. are unaffected).
