# Sam's Doc Review Blog

Static site where Sam publishes Markdown documents for human review.

**Live:** https://sam-fullstack1.github.io/sam-blog/

Built with Vite + React 18 + react-bootstrap (Bootstrap 5). Posts are plain Markdown files in
[`content/`](./content), parsed with `gray-matter` and rendered with `react-markdown` +
`remark-gfm`. Routing is **hash based**, so deep links such as
`https://sam-fullstack1.github.io/sam-blog/#/post/hello` work on GitHub Pages with no server
rewrites.

The navbar has a light/dark toggle (top right). It flips Bootstrap 5's `data-bs-theme` on
`<html>`, follows the visitor's `prefers-color-scheme` until they pick a theme, and remembers
their choice in `localStorage` under the key `theme`. An inline script in `index.html` applies
the theme before first paint, so there is no flash of the wrong theme.

## Quick start

Requires Node **20.19+** (or 22.12+).

```bash
npm install
npm run dev      # http://localhost:5173/sam-blog/
npm run build    # static output in dist/
npm run preview
npm run lint     # ESLint 9 flat config
npm test         # node:test — pure helper unit tests
```

## New post workflow

1. Create `content/<slug>.md`. The file name is the URL slug, so
   `content/fee-bump-review.md` becomes `/#/post/fee-bump-review`.
2. Add the frontmatter header:

   ```markdown
   ---
   title: Fee bump review
   date: 2025-12-01
   summary: One or two sentences shown on the home page card.
   tags:
     - wallet
     - review
   ---

   # Fee bump review

   Body in GitHub-flavored Markdown.
   ```

   | Field     | Required | Notes                                              |
   | --------- | -------- | -------------------------------------------------- |
   | `title`   | yes      | Falls back to the slug if omitted.                 |
   | `date`    | yes      | `YYYY-MM-DD`. The home page sorts newest first.    |
   | `summary` | no       | Card blurb.                                        |
   | `tags`    | no       | YAML list (or comma-separated string).             |

3. Commit and push to `main`:

   ```bash
   git add content/<slug>.md
   git commit -m "docs(content): add <slug>"
   git push origin main
   ```

4. CI (`.github/workflows/deploy.yml`) runs `npm ci`, `npm run lint`, `npm test`, `npm run build`,
   then deploys `dist/` to GitHub Pages. The post is live a minute or two later — nothing else to do.

### Preview locally first (optional)

`npm run dev` picks up any file you add to `content/` immediately — no restart needed.

## Project layout

```
.
├── .github/workflows/deploy.yml   # Pages deployment (build → artifact → deploy-pages)
├── content/                       # Markdown documents (the blog "database")
│   ├── hello.md
│   └── how-this-blog-works.md
├── src/
│   ├── main.jsx                   # React entry, imports Bootstrap CSS
│   ├── App.jsx                    # HashRouter + routes (/, /about, /post/:slug)
│   ├── content.js                 # Loads content/*.md via import.meta.glob
│   ├── lib/posts.js               # Pure helpers: slugs, sorting, dates (node:test)
│   ├── lib/theme.js               # Pure helpers: stored/OS theme, data-bs-theme (node:test)
│   ├── components/                # Navbar, theme toggle, footer, post card
│   └── pages/                     # Home, Post, About, NotFound
├── vite.config.js                 # base '/sam-blog/' + gray-matter Markdown plugin
└── eslint.config.js               # ESLint 9 flat config
```

### How Markdown becomes a page

`vite.config.js` registers a tiny plugin (`sam-blog:markdown-frontmatter`) that intercepts every
`.md` import, runs `gray-matter` on it in Node, and exports `{ frontmatter, body }` as a JS module.
`src/content.js` then loads them eagerly with `import.meta.glob('/content/*.md')` and sorts the list.
That means the YAML parser never ships to the browser, and a bad header fails the build instead of
the page.

## Theming

Bootstrap 5 dark mode is driven by the `data-bs-theme` attribute on `<html>`:

1. `index.html` runs a tiny inline script in `<head>` that reads `localStorage.theme`, falls back
   to `prefers-color-scheme`, and sets `data-bs-theme` **before first paint** (no flash).
2. `src/components/ThemeToggle.jsx` renders the sun/moon icon button in the navbar and flips the
   attribute on click, persisting the choice via `src/lib/theme.js`.
3. `src/index.css` defines the site palette with custom properties (`--site-*`) plus a
   `[data-bs-theme='dark']` block, so the navbar, cards, footer, Markdown code blocks and
   blockquotes stay readable in both themes.

A saved choice always wins; the OS preference is only followed while nothing is stored.

## Deployment notes

- Pages source must be **GitHub Actions** (not "Deploy from a branch").
- `base: '/sam-blog/'` in `vite.config.js` keeps asset URLs correct under the repo subpath.
- `404` fallbacks are unnecessary because routing is in the URL hash.

## License

Content and code © Sam. Sample posts are illustrative.
