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
        const origin = 'https://arpandutta.vercel.app/';
        for (const path of ['hi', 'hi/arpan']) {
          const url = `${origin}${path}/`;
          mkdirSync(`${dir}/${path}`, { recursive: true });
          let page = html.replace(`property="og:url" content="${origin}"`, `property="og:url" content="${url}"`);
          if (path === 'hi/arpan') {
            page = page.replaceAll(`${origin}arpan-dutta-aaf5fdf6.jpg`, `${url}portrait.jpg`);
            copyFileSync(`${dir}/preview-image.jpg`, `${dir}/${path}/portrait.jpg`);
          }
          writeFileSync(`${dir}/${path}/index.html`, page);
        }
        copyFileSync(`${dir}/preview-image.jpg`, `${dir}/arpan-dutta-aaf5fdf6.jpg`);
      },
    },
  ],
  build: {
    outDir: 'dist', // ✅ MUST be 'dist' for Vercel
  },
});
