import { defineConfig } from 'astro/config'

export default defineConfig({
  srcDir: './uruguay',
  publicDir: './uruguay/public',
  output: 'static',
  devToolbar: { enabled: false },
})
