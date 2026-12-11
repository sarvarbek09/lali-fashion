import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('.', import.meta.url)) } },
  // component tests (*.test.tsx) opt into jsdom with a `// @vitest-environment jsdom` comment; the rest stay in node
  test: { include: ['tests/unit/**/*.test.{ts,tsx}'] },
});
