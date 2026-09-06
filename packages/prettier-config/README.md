# `@repo/prettier-config`

Shared Prettier config:

- Single quotes
- Sorted imports (builtins → third-party → `@repo/*` → `@/*` → relative)
- Tailwind class sorting

## Get started

**Inside this monorepo:** already wired up — root `prettier.config.mjs` imports `@repo/prettier-config`.

**In another project:**

Copy the `packages/prettier-config` folder into the target project, then point your `prettier.config.mjs` at it:

```js
import prettierConfig from './packages/prettier-config/index.js';

export default { ...prettierConfig };
```

Update `tailwindStylesheet` in `packages/prettier-config/index.js` to point at your own Tailwind entry file (or remove it and the Tailwind plugin if you don't use Tailwind).

## How to update

1. Edit `index.js`.
2. Run `pnpm format` from the repo root to reformat everything.
3. Commit the changes.

To pull a newer version into another project, re-copy the folder and re-apply any local overrides.

[Prettier options](https://prettier.io/docs/en/options.html)
