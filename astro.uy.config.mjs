import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://brechasuy.com',
  srcDir: './uruguay',
  publicDir: './uruguay/public',
  output: 'static',
  devToolbar: { enabled: false },
})
