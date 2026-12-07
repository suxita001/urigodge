import { defineConfig } from 'vite'

// GitHub Pages serves the site from /urigodge/; Vercel (urigod.ge) serves it from the root.
export default defineConfig({
  base: process.env.GITHUB_PAGES ? '/urigodge/' : '/',
})
