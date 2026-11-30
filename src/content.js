/**
 * Loads every Markdown file in `content/` at build time.
 *
 * The Vite plugin in `vite.config.js` (see `markdownFrontmatter`) turns each
 * `.md` file into a module exporting `{ frontmatter, body }`, with the YAML
 * header parsed by gray-matter during `npm run dev` / `npm run build`.
 */
import { normalizeTags, slugFromPath, sortPosts, toIsoDate } from './lib/posts'

const modules = import.meta.glob('/content/*.md', { eager: true })

function toPost(filePath, module) {
  const parsed = module?.default ?? module ?? {}
  const frontmatter = parsed.frontmatter ?? {}
  const slug = slugFromPath(filePath)

  return {
    slug,
    title: frontmatter.title || slug,
    date: toIsoDate(frontmatter.date),
    summary: frontmatter.summary || '',
    tags: normalizeTags(frontmatter.tags),
    body: parsed.body ?? '',
  }
}

export const posts = sortPosts(
  Object.entries(modules).map(([filePath, module]) => toPost(filePath, module))
)

export function getPostBySlug(slug) {
  return posts.find((post) => post.slug === slug)
}
