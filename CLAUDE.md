# CLAUDE.md — Paramore.Design Portfolio

## What This Is
Personal portfolio and blog for Hunter Paramore / Paramore.Design. Static HTML/CSS site hosted on GitHub Pages with custom domain `paramore.design`.

## Tech Stack
- **Astro** (static output), CSS custom properties, vanilla JavaScript
- No UI framework — pages are plain HTML inside Astro components
- Custom domain: `paramore.design`
- Fonts: Google Fonts (Bebas Neue, Space Grotesk)

Run `npm run dev` (not a bare file server — content collections need the Astro dev
server). If you add or change `src/content.config.ts`, **restart** the dev server;
its HMR cannot pick up a new collection config and pages will render empty.

## Structure
```
├── src/
│   ├── layouts/Base.astro        # THE shared nav + footer + head. Edit chrome here, once.
│   ├── components/ProjectCard.astro
│   ├── content.config.ts         # Collection schemas
│   ├── content/projects/*.yaml   # One file per project card
│   └── pages/                    # Routes (index, work, about, blog/, projects/)
├── public/                       # Copied verbatim to the site root
│   ├── css/styles.css            # Full design system
│   ├── js/main.js                # Nav scroll, mobile menu
│   ├── assets/                   # All images, incl. assets/projects/<name>/
│   └── *.html                    # PASSTHROUGH pages — see below
├── scripts/port-to-astro.mjs     # Spent one-shot migration tool; documents path rewrites
└── astro.config.mjs              # Redirects keeping old .html URLs alive
```

## Passthrough pages — do not restructure
These are standalone one-off artifacts, not portfolio pages. They live in `public/`
and are served byte-identical. They have no shared nav, use different fonts, and
must NOT be converted to components or content collections:
`projects/mutual-design-system.html`, `clozd.html`, `veras.html`,
`Venture-Generator.html`, `resume.html`.

## Live theme
Since 2026-12-23 the live site is built with the **streaming (Netflix-style) theme**
(`npm run build:streaming`, set in `.github/workflows/deploy.yml`). Preview it with `npm run dev:streaming`.
`npm run dev` / `npm run build` still give the classic theme. Rollback: switch that line back to `npm run build` (last classic deploy: main at 5cbe08f).

## Design System
All in `css/styles.css`. Uses CSS custom properties (tokens):
- Colors: `--color-bg`, `--color-accent`, `--color-text-*`, etc.
- Typography: `--font-display` (Bebas Neue), `--font-body` (Space Grotesk)
- Spacing: `--space-xs` through `--space-5xl`
- Components: `.btn--primary`, `.project-card`, `.blog-post-link`, etc.

## Adding Content

### New project
Add one file: `src/content/projects/<slug>.yaml`. It drives the card on BOTH the
work grid and the homepage — there is no second place to edit.

```yaml
title: Project Name
label: "Client Work // iOS & Android"     # the // separator convention
description: One or two sentences.
href: /projects/<slug>                    # or https://... for work hosted elsewhere
order: 3                                  # ascending, controls grid position
onHome: true                              # also show in homepage selected work
featured: false                           # renders large/wide
image: /assets/projects/<slug>/hero.jpg
imageAlt: Describe the image
aspect: "16 / 9"                          # optional CSS aspect-ratio
tileImage: /assets/projects/<slug>/cover.jpg  # optional 16:10 art for streaming tiles, if `image` crops badly
draft: false
```

`href` starting with `http` is treated as external automatically and gets
`target="_blank" rel="noopener"`. Linking straight out to a live app, Figma, or a
GitHub repo is a deliberate, supported convention — not every project needs a
local case study page.

**Optimise images before committing them.** Run `node scripts/optimize-images.mjs`
(add `--dry` to preview). It resizes to display size and re-encodes: opaque images
become `.jpg`, images with real transparency become `.webp` (not PNG-256, which
bands the photographic content inside UI screenshots). It rewrites references in
`src/` automatically, but **verify covers afterwards** — several projects share the
generic filename `cover.png`, so a bare-filename rewrite can cross-contaminate.
`public/assets/venture-generator-og.png` is deliberately excluded: a passthrough
page references it as an absolute `og:image` URL.

Project images go in `public/assets/projects/<slug>/`. **Never** put them under
`public/projects/` — that is the route namespace, and on case-insensitive macOS a
folder there silently merges with the page route of the same name, producing a
local build that differs from Linux.

For a full case study page, also add `src/pages/projects/<slug>.astro` using
`Base.astro` and point `href` at it.

**The streaming homepage is separate:** its shelves and their order are `shelvesByProfile` in
`public/streaming/catalog-data.js` (bump its `?v=` in `streaming.astro`). `order` drives /work and "More to Watch".
Tava Health leads both (Hunter, 2026-12-25: recruiters browse without picking a "Who's watching?" type).
The billboard art is `HeroScene.astro` + `public/streaming/scenes.css` (bump its `?v=` in `streaming.astro`), one moving scene per id in `heroIds` (the billboard's order per profile); keep lettering out of it.
The Mutual and Hex Quest pages load `scenes.css` too: bump its `?v=` there as well.

### New blog post
1. Duplicate an existing post in `src/pages/blog/posts/`
2. Update title, date, meta, and body content
3. Add a card entry in `src/pages/blog/index.astro`
(Blog posts are not yet a content collection — that is the next migration step.)

## Known issues — fix these when you touch the area

**~~The Tree Service false claim~~ — FIXED 2026-09-22.** The "I rode along for two days"
claim is gone; the paragraph was rewritten rather than having the clause cut out, and the
FIXME went with it. Nothing was invented to replace it — if there was a real method by
which Hunter learned the crew's workflow, the paragraph would be stronger for saying so.

**~~The Tree Service timeline~~ — RESOLVED 2026-09-23.** Hunter confirmed **four weeks**.
The yaml and the Build page card were corrected; the hero meta and page description already
said four. `src/pages/build.astro` also says "abandoned three weeks in" — that is an idiom,
not a claim about this project, and was left alone.

**`public/resume.html` mirrors the PDF.** As of 2026-12-21 (Hunter's December 2026 résumé) the HTML resume matches `public/assets/Hunter-Paramore-Resume.pdf` — same headline, summary, bullets,
section structure, and facts. **If one changes, change the other**, or the "Download PDF"
button on that page hands the reader a different document.

## Conventions
- **Contact email is `hparamore@gmail.com` everywhere** (every mailto button and link). Hunter doesn't check hunter@ / hello@paramore.design.
- **Bump the `styles.css?v=` number in `Base.astro` whenever `public/css/styles.css` changes.** Otherwise browsers keep the old cached copy on the live site.
- Dark theme only (#0A0A0A bg, #FF6B00 accent)
- Headings use Bebas Neue, uppercase, display sizes
- Body text uses Space Grotesk
- `//` separator pattern in labels (e.g., "Mobile App // iOS & Android")
- Case study pages stay bespoke — customize layout per project
- Page-scoped CSS uses `<style is:global>` with a page prefix (`home-`, `pf-`, `sc-`, `ts-`)
  - **Exception for large or frequently-edited page CSS:** put it in `src/styles/<area>/<page>.css` and
    `import` it in the page's frontmatter (still global, still prefixed). Reason: `astro dev` kept serving a
    stale copy of big in-page `<style is:global>` blocks after edits, so pages looked broken until the dev
    server restarted; an imported `.css` file hot-reloads reliably. First used by
    `src/pages/lehichiropractic/pricing.astro` → `src/styles/proposals/lehi-chiropractic.css` (`lcp-`).
- **Client pitches** live at short root URLs: `/<client>` is the spec/concept site and `/<client>/pricing` is
  the proposal (e.g. `/lehichiropractic`, `/lehichiropractic/pricing`). Both are unlisted (not in nav or the
  work grid) and `noindex`.
  - The concept is a standalone HTML page rendered raw by `src/pages/<client>/index.astro`
    (`<Fragment set:html>` of `src/pitches/<client>/concept.html?raw`, no Base layout). Its source of truth
    lives outside this repo and is copied in by a sync script. Don't hand-edit `concept.html`.
  - Concept images go in `public/assets/projects/<slug>/site/` (never a `public/<client>/` folder, which
    would collide with the route).
  - The proposal (`src/pages/<client>/pricing.astro`) uses Base, the shared section-header classes, and
    page CSS in `src/styles/...` (see the exception above).
- Section headers: see DESIGN.md → "Section headers" (one big display line, scales down on phones).
- **No viewport-height units (`vh`/`svh`/`dvh`) in phone heroes.** The URL bar hiding resizes them mid-scroll. Use `vw` (see the end of `public/streaming/site.css`).
- **Streaming theme motion and keys:** styles in `public/streaming/motion.css`, behaviour in `public/streaming/remote.js` (TV-remote
  arrows/Space/Enter/Escape, toast, reading progress, tab underline). Bump their `?v=` in `Base.astro` AND `src/pages/streaming.astro`
  when they change. A page opts out of the remote keys with `data-remote="off"` on `<body>` or the `OFF` path in `remote.js`.
- Images use placeholder divs until real content is added
- Nav, footer, and head live ONLY in `Base.astro` — never copy them into a page
- Old `.html` URLs are kept alive by redirects in `astro.config.mjs`; they exist in the wild
