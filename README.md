# sroy.in

Personal site of Souvik Roy, AI engineer and educator. Built with [Astro](https://astro.build): content lives in plain data and Markdown files, the build produces static HTML, and GitHub Actions deploys it to GitHub Pages at [sroy.in](https://sroy.in).

The only dependencies are Astro and its sitemap and RSS add-ons; there is no CSS framework. Styles are plain CSS with design tokens.

## Editing content

You rarely need to touch a component. Find the thing you want to change here:

| I want to… | Edit |
| :--- | :--- |
| Change my name, links, email, nav, hero text or headline numbers | `src/data/site.ts` |
| Add or edit a job, degree, certification, award or skill | `src/data/experience.ts` |
| Change the Teaching page: formats, stats, timeline | `src/data/teaching.ts` |
| Add a project or case study | new `.md` file in `src/content/projects/` |
| Publish a post | new `.md` file in `src/content/writing/` |
| Replace my résumé | overwrite `public/souvik-roy-resume.pdf` |
| Replace my photo | overwrite `src/assets/headshot.jpg` with a square image (and `public/souvik-roy.jpg` for link previews) |
| Change colours, fonts or spacing | the tokens at the top of `src/styles/global.css` |

Editing a file on github.com and committing to `main` is enough to publish; no local set-up is required.

### Add a project

Create `src/content/projects/my-project.md`. The file name becomes the URL (`/projects/my-project/`).

```md
---
title: My project
summary: One or two sentences for the card and for search results.
kind: Open source        # Case study | Open source | Course | Research
context: Client or team  # optional
period: "2026"
date: 2026-12-01         # used for ordering
stack: [Python, MCP]
metrics:
  - { value: "3×", label: "faster than before" }
repo: https://github.com/souvikr/my-project   # optional
featured: true           # show on the homepage
order: 2                 # lower comes first
---

## The problem

Write the case study in Markdown.
```

The fields are validated on every build (see `src/content.config.ts`). A typo or a missing required field fails the build with a message naming the file and field.

### Publish a post

Copy `src/content/writing/_template.md`, rename it without the leading underscore, and write. Once the first post exists, a "Writing" link appears in the navigation and the post is added to the homepage and the RSS feed at `/rss.xml`. To list a LinkedIn post instead of hosting the text, set `external:` to its URL.

Files starting with `_` are ignored. Set `draft: true` to keep a project or post out of the build.

## Project structure

```
src/
├── data/               Structured content (TypeScript objects)
│   ├── site.ts           name, links, nav, hero, headline numbers
│   ├── experience.ts     roles, education, recognition, skills
│   └── teaching.ts       workshop formats, stats, timeline
├── content/            Markdown collections
│   ├── projects/         one file per project
│   └── writing/          one file per post
├── content.config.ts   Schemas for the collections
├── components/         Header, Footer, Section, ProjectCard, …
├── layouts/Base.astro  <head>, SEO tags, theme, shared scripts
├── pages/              One file per route
├── lib/                Small helpers (sorting, date formatting)
└── styles/global.css   Design tokens and shared styles
public/                 Files copied as-is: favicons, résumé, CNAME
```

To add a new page, add a file to `src/pages/` and wrap it in `<Base>`. To add a new homepage section, use `<Section num="08" label="…" title="…">` in `src/pages/index.astro`.

## Running locally

Requires Node.js 22.23 or newer.

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

`npm run dev` serves the site at http://localhost:4321 with live reload. `npm run build` writes the production site to `dist/`; `npm run preview` serves that build.

## Deployment

`.github/workflows/deploy.yml` builds and deploys on every push to `main`. In the repository settings, Pages must use **GitHub Actions** as its source. The custom domain is set by `public/CNAME`.

## What is built in

- Dark theme by default, with a toggle to a light theme that remembers the choice
- System fonts (San Francisco on Apple devices, self-hosted Inter elsewhere), optimised responsive images, and no JavaScript framework shipped to the browser
- Open Graph and Twitter tags, JSON-LD `Person` data, a sitemap and an RSS feed
- Responsive from 320 px up, with reduced-motion and keyboard-focus support
