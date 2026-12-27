import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { fileURLToPath } from 'node:url';

const empty = fileURLToPath(new URL('./src/utils/empty.js', import.meta.url));

// `npm run build` makes a normal static site; `npm run build:single` makes one portable HTML file.
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react(), ...(mode === 'single' ? [viteSingleFile()] : [])],
  // jsPDF's optional HTML/SVG renderers are unused: certificates are drawn with vector calls.
  resolve: { alias: { html2canvas: empty, canvg: empty, dompurify: empty } },
  build: { outDir: mode === 'single' ? 'dist-single' : 'dist', chunkSizeWarningLimit: 2000 },
}));
