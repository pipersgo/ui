import { reactRefresh } from 'eslint-plugin-react-refresh';
import { defineConfig } from 'eslint/config';

import config from '@repo/eslint-config/react-internal';

export default defineConfig([...config, reactRefresh.configs.recommended()]);
