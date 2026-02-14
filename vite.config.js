import { resolve } from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        '01-grayscale': resolve(__dirname, 'exercises/01-grayscale/index.html'),
        '02-basic-ascii': resolve(__dirname, 'exercises/02-basic-ascii/index.html'),
        '03-resolution': resolve(__dirname, 'exercises/03-resolution/index.html'),
        '04-custom-ramps': resolve(__dirname, 'exercises/04-custom-ramps/index.html'),
        '05-color-ascii': resolve(__dirname, 'exercises/05-color-ascii/index.html'),
        '06-live-video': resolve(__dirname, 'exercises/06-live-video/index.html'),
      },
    },
  },
})
