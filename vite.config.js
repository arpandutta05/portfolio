import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'portfolio-share-page',
      writeBundle({ dir }) {
        // Give chat apps a separate URL while keeping the homepage canonical for search.
        const html = readFileSync(`${dir}/index.html`, 'utf8');
        mkdirSync(`${dir}/hi`, { recursive: true });
        writeFileSync(`${dir}/hi/index.html`, html.replace(
          'property="og:url" content="https://arpandutta.vercel.app/"',
          'property="og:url" content="https://arpandutta.vercel.app/hi/"'
        ));
        copyFileSync(`${dir}/preview-image.jpg`, `${dir}/arpan-dutta-aaf5fdf6.jpg`);
      },
    },
  ],
  build: {
    outDir: 'dist', // ✅ MUST be 'dist' for Vercel
  },
});
