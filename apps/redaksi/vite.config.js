import {fileURLToPath, URL} from 'node:url';
import {defineConfig} from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [tailwindcss()],
  resolve: {alias: {'@': fileURLToPath(new URL('./src', import.meta.url))}},
  esbuild: {jsx: 'automatic'},
  optimizeDeps: {include: ['@radix-ui/react-slot'], esbuildOptions: {jsx: 'automatic'}}
});
