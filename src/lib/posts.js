/**
 * Pure helpers for turning parsed Markdown modules into post objects.
 * Kept free of Vite/React imports so they can be unit tested in Node.
 */

/** `/content/hello-world.md` -> `hello-world` */
export function slugFromPath(filePath) {
  const fileName = String(filePath).split('/').pop() || ''
  return fileName.replace(/\.mdx?$/i, '')
}

/** Accepts `['a', 'b']`, `'a, b'` or undefined and always returns a clean array. */
export function normalizeTags(tags) {
  if (Array.isArray(tags)) {
    return tags.map((tag) => String(tag).trim()).filter(Boolean)
  }
  if (typeof tags === 'string') {
    return tags
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean)
  }
  return []
}

/** YAML dates can arrive as ISO strings or Date objects; normalise to `YYYY-MM-DD`. */
export function toIsoDate(value) {
  if (!value) return ''
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10)
  }
  return String(value).slice(0, 10)
}

/** Newest first; posts without a date sort last, ties broken alphabetically by title. */
export function sortPosts(posts) {
  return [...posts].sort((a, b) => {
    const dateA = toIsoDate(a.date)
    const dateB = toIsoDate(b.date)
    if (dateA !== dateB) {
      if (!dateA) return 1
      if (!dateB) return -1
      return dateA < dateB ? 1 : -1
    }
    return String(a.title || a.slug).localeCompare(String(b.title || b.slug))
  })
}

/** `2025-11-29` -> `Nov 29, 2025` (UTC, so builds are deterministic). */
export function formatDate(value) {
  const iso = toIsoDate(value)
  if (!iso) return ''
  const date = new Date(`${iso}T00:00:00Z`)
  if (Number.isNaN(date.getTime())) return iso
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date)
}

/** Builds the linkable hash URL for a post slug (works on GitHub Pages). */
export function postPath(slug) {
  return `/post/${encodeURIComponent(slug)}`
}
