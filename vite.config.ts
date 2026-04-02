import { defineConfig, loadEnv } from 'vite';
import { createHtmlPlugin } from 'vite-plugin-html';
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer';
import tsconfigPaths from 'vite-tsconfig-paths';
import legacy from '@vitejs/plugin-legacy';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());

  return {
    plugins: [
      react(),
      ViteImageOptimizer({ webp: { quality: 90 } }),
      createHtmlPlugin({
        minify: true,
      }),
      legacy(),
      tsconfigPaths(),
    ],
    build: {
      emptyOutDir: true,
      sourcemap: true,
      rollupOptions: {
        output: {
          entryFileNames: 'js/[name]-[hash].js',
          assetFileNames: () => 'assets/[name]-[hash][extname]',
        },
      },
    },
    server: {
      port: Number(env.VITE_SERVER_PORT) || 5000,
    },
  };
});
