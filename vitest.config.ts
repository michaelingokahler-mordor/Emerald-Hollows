import {defineConfig} from 'vitest/config';

// Package/playtest copies under output are artifacts, not a second test suite.
export default defineConfig({test:{include:['tests/**/*.test.ts'],maxWorkers:2}});
