import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import matter from 'gray-matter'

/**
 * Turns every `content/*.md` file into a JS module that exports
 * `{ frontmatter, body }`. Frontmatter is parsed with gray-matter at
 * build/dev time (Node), so no YAML parser or Buffer shim ships to the browser.
 */
function markdownFrontmatter() {
  const asModule = (source) => {
    const { data, content } = matter(source)

    // Normalise YAML dates (js-yaml turns them into Date objects) to ISO strings.
    const frontmatter = Object.fromEntries(
      Object.entries(data).map(([key, value]) => [
        key,
        value instanceof Date ? value.toISOString().slice(0, 10) : value,
      ])
    )

    const payload = JSON.stringify({ frontmatter, body: content })
    return `export default ${payload};\n`
  }

  return {
    name: 'sam-blog:markdown-frontmatter',
    enforce: 'pre',
    transform(code, id) {
      if (!id.endsWith('.md')) return null
      return { code: asModule(code), map: null }
    },
    handleHotUpdate({ file, server }) {
      if (file.endsWith('.md')) {
        server.ws.send({ type: 'full-reload' })
        return []
      }
      return undefined
    },
  }
}

export default defineConfig({
  base: '/sam-blog/',
  plugins: [markdownFrontmatter(), react()],
  build: {
    outDir: 'dist',
  },
})
