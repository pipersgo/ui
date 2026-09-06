import storybook from 'eslint-plugin-storybook';
import { defineConfig } from 'eslint/config';

import config from '@repo/eslint-config/vite-js';

export default defineConfig([
  ...config,
  ...storybook.configs['flat/recommended'],
]);
