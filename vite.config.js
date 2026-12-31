import { defineConfig } from 'vitest/config'
import react   from '@vitejs/plugin-react'
import svgr    from 'vite-plugin-svgr'
import define  from './vite.defs.js'
import aliases from './aliases.js'

export default defineConfig({
  root: 'website',
  base: '/badger-color/',
  resolve: {
    alias: aliases
  },
  plugins: [
    react(),
    svgr(),
  ],
  define,
  build: {
    emptyOutDir: true,
    outDir: '../docs',
    chunkSizeWarningLimit: 1800
  },
  test: {
    root: '.',
    environment: 'jsdom',
    include: ['test/**/*.test.{ts,tsx}'],
    setupFiles: './test/setup.ts',
    coverage: {
      provider: 'v8',
      reporter: ['html'],
      include: ['lib/**', 'website/**'],
    }
  }
})
