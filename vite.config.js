import { readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const root = fileURLToPath(new URL('.', import.meta.url))
const skip = new Set(['node_modules', 'dist', '.git', '.vercel', '.impeccable', '.playwright-mcp'])

function htmlInputs(dir = root, inputs = {}) {
  for (const entry of readdirSync(dir)) {
    if (skip.has(entry)) continue
    const full = join(dir, entry)
    if (statSync(full).isDirectory()) {
      htmlInputs(full, inputs)
    } else if (entry.endsWith('.html')) {
      const key = full.slice(root.length).replace(/^(.*)\/index\.html$/, '$1') || 'main'
      inputs[key] = full
    }
  }
  return inputs
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: { input: htmlInputs() },
  },
})
