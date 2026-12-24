import tseslint from 'typescript-eslint';
export default tseslint.config(...tseslint.configs.recommended, {
  ignores: ['dist/**', '.angular/**', 'node_modules/**', 'coverage/**', 'playwright-report/**', 'test-results/**'],
});
