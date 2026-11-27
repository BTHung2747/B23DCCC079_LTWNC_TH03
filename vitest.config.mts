import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  test: {
    environment: 'jsdom',
    setupFiles: './src/thiet-lap-kiem-thu.ts',
    coverage: {
      provider: 'v8',
      reporter: [['text', { skipFull: false, maxCols: 160 }], 'html', 'json-summary'],
      include: [
        'src/lib/phan-quyen.ts',
        'src/lib/kiem-tra-tin-dang.ts',
        'src/lib/dinh-dang.ts',
        'src/components/bieu-mau-dang-tin.tsx',
      ],
      thresholds: { perFile: true, lines: 70 },
    },
  },
});
