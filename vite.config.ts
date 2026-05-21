import react from '@vitejs/plugin-react';
/// <reference types="vitest/config" />
import { defineConfig } from 'vitest/config';

// base: './' makes the built dist/index.html work when opened directly via file://
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2020',
    // Disable <link rel="modulepreload"> emission: Vite otherwise preloads the
    // manualChunks (three/katex/plotly/d3) into index.html, which would pull
    // those heavy chunks on the Dashboard cold-start. With this off the lazy
    // chunks load strictly on demand when a viz/route mounts (PLAN.md perf).
    modulePreload: false,
    rollupOptions: {
      output: {
        // Only the always-loaded vendors get an explicit chunk. The heavy viz
        // libs (three / d3 / plotly) are intentionally NOT manual-chunked:
        // they are reachable solely through `lazy()` dynamic imports, so
        // Vite's automatic code-splitting already isolates them into async
        // chunks that load strictly on demand. Forcing them into named
        // manual chunks made Rollup hoist the shared `__vitePreload` helper
        // into the `three` chunk, dragging it onto the Dashboard cold-start.
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          if (/[\\/]node_modules[\\/](react|react-dom|react-router|scheduler)[\\/]/.test(id))
            return 'react';
          if (id.includes('framer-motion')) return 'motion';
          if (/[\\/]node_modules[\\/](katex|react-katex)[\\/]/.test(id)) return 'katex';
          return undefined;
        },
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
  },
});
