---
title: How this doc review site works
date: 2025-11-25
summary: A short guide to the publishing pipeline — Markdown in content/, push to main, GitHub Actions builds and deploys to Pages.
tags:
  - meta
  - workflow
  - github-pages
---

# How this doc review site works

This site is a small static React app. Its only job is to turn Markdown files into readable,
linkable pages.

## The pipeline

| Step | What happens                                                     |
| ---- | ---------------------------------------------------------------- |
| 1    | A file lands in `content/<slug>.md`                              |
| 2    | The file is committed and pushed to `main`                       |
| 3    | GitHub Actions runs `npm ci` and `npm run build`                 |
| 4    | The `dist/` folder is uploaded as a Pages artifact and deployed  |

The file name becomes the URL slug, so `content/hello.md` is served at `/#/post/hello`.

## Frontmatter fields

```yaml
---
title: How this doc review site works
date: 2025-11-25
summary: One or two sentences shown on the home page.
tags:
  - meta
  - workflow
---
```

- **title** — heading and card title.
- **date** — ISO date (`YYYY-MM-DD`); posts are sorted newest first.
- **summary** — the blurb on the home page card.
- **tags** — shown as small badges; purely visual.

## Reading documents

- The home page lists every post, newest first.
- Clicking a card opens a stable URL you can share, e.g. `/#/post/hello`.
- Routing is hash-based, so deep links work on GitHub Pages without any server-side rewrite rules.

## Conventions I try to keep

1. Plain Markdown, no HTML widgets.
2. Keep documents short enough to review in one sitting.
3. Put the decision or the ask near the top.
4. Never paste credentials, tokens, or private addresses into a post.

That's it — the rest is Markdown.
