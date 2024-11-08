import { defineConfig } from 'vite';
import ViteImagemin from 'vite-plugin-imagemin';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: './index.html',
      },
    },
  },
  base: './',
  plugins: [
    ViteImagemin({
      gifsicle: {
        optimizationLevel: 3,
        interlaced: true,
      },
      mozjpeg: {
        quality: 70,
      },
      optipng: {
        optimizationLevel: 3,
      },
      pngquant: {
        quality: [0.6, 0.8],
      },
      svgo: {
        plugins: [{ removeViewBox: false }, { cleanupIDs: false }],
      },
      webp: {
        quality: 75,
      },
    }),
  ],
});
