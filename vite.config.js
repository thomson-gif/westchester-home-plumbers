import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        kitchen: resolve(__dirname, 'kitchen-drain-habits.html'),
        bathroom: resolve(__dirname, 'bathroom-drain-habits.html'),
        roots: resolve(__dirname, 'tree-roots-sewer-lines.html'),
        hoses: resolve(__dirname, 'supply-hoses-connectors.html'),
        valves: resolve(__dirname, 'test-shutoff-valves-sump-pumps.html')
      }
    }
  }
});
