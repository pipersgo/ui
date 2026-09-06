import { fileURLToPath } from 'node:url';

import sortImportsPlugin from '@trivago/prettier-plugin-sort-imports';
import * as tailwindPlugin from 'prettier-plugin-tailwindcss';

// Resolved via Node module resolution (not a relative path) so it keeps
// working no matter where this config ends up being imported from.
const tailwindStylesheet = fileURLToPath(
  import.meta.resolve('@repo/tailwind-config'),
);

/** @type {import('prettier').Config} */
const config = {
  singleQuote: true,
  plugins: [sortImportsPlugin, tailwindPlugin],
  tailwindStylesheet,
  tailwindFunctions: ['clsx', 'cn', 'cva'],
  importOrder: [
    '<BUILTIN_MODULES>',
    '<THIRD_PARTY_MODULES>',
    '^@repo/(.*)$',
    '^@/(.*)$',
    '^[./]',
  ],
  importOrderSeparation: true,
  importOrderSortSpecifiers: true,
};

export default config;
