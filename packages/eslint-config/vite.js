import { reactRefresh } from 'eslint-plugin-react-refresh';
import { defineConfig, globalIgnores } from 'eslint/config';

import reactInternalConfig from './react-internal.js';

export default defineConfig([
  ...reactInternalConfig,
  reactRefresh.configs.vite(),
]);
