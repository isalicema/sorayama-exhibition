import { defineConfig } from 'vite'

export default defineConfig({
  // Relative paths work under GitHub project sites, forks and custom domains.
  base: './',
  server: {
    fs: {
      deny: [
        '.env',
        '.env.*',
        '*.{crt,pem}',
        '**/.git/**',
        '**/.local/**',
        '**/project.md',
        '**/scripts/**',
      ],
    },
    watch: { ignored: ['**/.local/**', '**/project.md'] },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/three/build/three.core')) return 'three-core'
        },
      },
    },
  },
})
