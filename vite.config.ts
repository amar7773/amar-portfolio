import { existsSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Relative paths, so the build works at a domain root or in a sub-folder (GitHub Pages).
  base: './',
  // Checked at build time, so the page never requests a file that is not there.
  define: {
    __HAS_PHOTO__: existsSync('public/images/profile.jpg'),
    __HAS_RESUME__: existsSync('public/resume.pdf'),
  },
  plugins: [react(), tailwindcss()],
})
