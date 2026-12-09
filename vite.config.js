import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// No GitHub Pages a app fica em /festa-natal-vermilion/; na Netlify fica na raiz.
export default defineConfig({
  base: process.env.GITHUB_PAGES ? '/festa-natal-vermilion/' : '/',
  plugins: [react()],
})
