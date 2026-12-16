import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'text-summary'],
      include: ['src/lib/**'],
      exclude: ['**/*.test.*', '**/__tests__/**'],
      // Onda 6: medido 93,0/91,8/100/98,5 (suite lib); threshold ratchet, meta >=90/85.
      thresholds: { statements: 90, branches: 88, functions: 95, lines: 95 },
    },
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./vitest.setup.ts'],
    testTimeout: 15000,
    hookTimeout: 15000,
  },
});
