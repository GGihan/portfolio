import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';
import { imagetools } from 'vite-imagetools';
import { defineConfig } from 'vite';
import path from 'node:path';

const PRESETS: Record<string, Record<string, string>> = {
  responsive: { w: '400;800;1200;1600;2048' },
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    imagetools({
      defaultDirectives: (url) => {
        for (const [preset, directives] of Object.entries(PRESETS)) {
          if (url.searchParams.has(preset)) {
            return new URLSearchParams({
              format: 'webp',
              quality: '80',
              as: 'picture',
              ...directives,
            });
          }
        }
        return new URLSearchParams();
      },
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
      '@backend/api': path.resolve(
        import.meta.dirname,
        '../backend/src/types/api.types.ts',
      ),
    },
  },
});
