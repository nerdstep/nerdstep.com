import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The first browsers with `light-dark()`, which every color in Medina's theme is written
// with. Named for CSS too, or the minifier rewrites each one for older browsers.
const targets = ['chrome123', 'firefox120', 'safari17.5']

export default defineConfig({
  server: {
    port: 3101,
    strictPort: true,
  },
  build: {
    emptyOutDir: true,
    target: targets,
    cssTarget: targets,
  },
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [
    cloudflare({ viteEnvironment: { name: 'ssr' } }),
    tailwindcss(),
    tanstackStart({ srcDirectory: 'src', router: { routesDirectory: 'routes' } }),
    viteReact(),
  ],
})
