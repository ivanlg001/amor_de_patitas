import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: [
      'src/**/*.spec.ts',
      'src/**/*.test.ts',
      'amplify/functions/**/*.spec.ts',
      'amplify/functions/**/*.test.ts',
      'tests/backend/**/*.spec.ts',
      'tests/backend/**/*.test.ts',
    ],
    environment: 'node',
  },
});
