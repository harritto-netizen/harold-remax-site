import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import prerenderBlog from './vite-prerender-blog';

export default defineConfig(({ mode }) => ({
  plugins: [react(), prerenderBlog(loadEnv(mode, process.cwd(), 'VITE_'))],
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        manualChunks: {
          'supabase': ['@supabase/supabase-js'],
        },
      },
    },
  },
}));
