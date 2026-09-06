# `@repo/tailwind-config`

Shared Tailwind CSS v4 setup:

- shadcn/ui base styles & CSS variables
- Dark mode support
- Animations via `tw-animate-css`
- Shared utility styles

## Get started

**Inside this monorepo:** already wired up — apps import `@repo/tailwind-config` in their global CSS.

**In another project:**

Copy the `packages/tailwind-config` folder into the target project, then add it as a workspace dependency in your app's `package.json` and `pnpm install`:

```json
{ "dependencies": { "@repo/tailwind-config": "workspace:*" } }
```

Import in your global CSS:

```css
@import '@repo/tailwind-config';
@source '../../../packages/ui/src/**/*.{ts,tsx}';
@source './**/*.{ts,tsx}';
```

(Optional) point PostCSS at it:

```js
import postcssConfig from '@repo/tailwind-config/postcss';

export default postcssConfig;
```

## How to update

- Edit `base.css` / `shared-styles.css` / `shadcn.css` for local config, theme tokens, or color changes.
- `shadcn-tailwind.css` is an unmodified copy of shadcn/ui's upstream `tailwind.css` (see the file header for source and license). Do not edit it directly — future consumers may diff it against upstream, so any customization belongs in `shadcn.css` instead. Update it only by re-pulling the upstream file when shadcn/ui releases a new version.
- Commit the changes.

To pull a newer version into another project, re-copy the folder and re-apply any local overrides.

[Tailwind CSS docs](https://tailwindcss.com/docs)
