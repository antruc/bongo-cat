import { defineConfig } from 'vite'

export default defineConfig({
  // Same target as the old esbuild setup: minSdk 27 can run an old WebView.
  build: { target: 'es2015' }
})
