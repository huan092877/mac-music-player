import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const isGitHubPages = process.env.GITHUB_PAGES === 'true';

export default defineConfig({
  plugins: [react()],
  publicDir: false,
  // Electron 用相对路径；GitHub Pages 用仓库子路径
  base: isGitHubPages ? '/mac-music-player/' : './',
  build: {
    outDir: 'dist',
  },
  server: {
    port: 5173,
    strictPort: true,
  },
});
