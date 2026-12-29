## 2026-12-29 — Shelf glow no longer cropped, real chevron icons

Hunter: the hover glow and the shadow under tiles were cut off at the top and bottom of the shelves, and the text arrows didn't look right.
- **Cause:** a sideways scroller (`.row__scroller`) also clips top and bottom, and it only had 12px / 16px of room.
- **Fix:** `--spill-top` (44px) and `--spill-bottom` (64px) on `.row__scroller` in `streaming.css`, cancelled by equal negative margins, so
  nothing on the page moved. Keep them larger than the biggest tile shadow. `.row__head` sits above that room so arrows stay clickable.
- **Softer hover shadow** on project tiles (24px 52px at 85% is now 14px 40px at 70%). The logo glow itself is unchanged.
- **Arrows:** the `‹` `›` characters are now one inline SVG chevron, mirrored for the back arrow (`StreamRow.astro`, `streaming.astro`). Same button, no new component.
- **Brand pages:** the last shelf touched the footer; it now sits in `.rows` like other pages.
- Checked in Chromium: home, Work, Journal, About, a brand page, phone-size home. Not tested in Safari or on a real phone.

## 2026-12-27 — Brands & Logos: new art, order and hover from Figma

Hunter redrew the logo tiles in Figma ("Website Tiles" page of "Paramore.Design Site") and asked for them on the site now. Project tiles are
still being edited there, so they are not part of this.
- **Order** follows the artboards: Mutual, Ark, Airsoft Allstars, Paramore Real Estate, Checkin, Tain, The Tree Service, Fresh Start Sourdough,
  Harney County, Paramore Art Works, Golden Tavern (new), Paramore Design.
- **Hover is now per logo**, replacing the one shared 1.06 zoom. Logo and background grow together on Airsoft Allstars, The Tree Service and
  Checkin; only the logo grows on the rest. Tain, The Tree Service, Fresh Start, Harney County and Golden Tavern also brighten. Ring and glow unchanged.
- **How it works:** each brand in `src/lib/brands.ts` has a `tile`: layers with a Rest and a Hover box, copied from the 280 x 172 artboards.
  `StreamRow.astro` draws them; `.nf-tile__logo` in `site.css` animates them. To change a tile, copy its new x, y, width and height from Figma.
- **Colors:** the Figma file is Display P3, so tile colors go out as hex plus P3. New files are named `tile*` in `public/assets/brands/<slug>/`.
- **Brand pages** keep their own artwork (`cover`). Golden Tavern got a new page, `/brands/golden-tavern`, with a short description of the logo only;
  Hunter may want to add the story behind it.
- Checked in Chrome: all 12 tiles at rest and hover against Figma, the homepage, Work, the Golden Tavern page, and a phone-size screen.

## 2026-12-27 — Ideas taken from the Jellyfin theme "Nebula"

Hunter shared github.com/nemesbak/jellyfin-nebula: leave what is already similar, show what would be an improvement. On a PR for review.
Ideas only; no code or styling was copied.

**Taken**
- **Billboard moves through the featured projects** (homepage). It starts on the project for the chosen "Who's watching?" type, then shows the
  others, 10s each. Before, someone who never picked a type only saw Mutual. Order: `heroIds` in `catalog-data.js` (replaces `heroId`).
  - **New component:** `.hero-dashes` / `.hero-dash` in `scenes.css`, one dash per project; the current one fills as its time runs out. The CSS
    fill is the timer: `streaming.astro` moves on at `animationend`, so anything that pauses the fill holds the billboard.
  - It waits while someone points at or focuses the words, opens a preview or scrolls away. The existing pause button stops it too. Picking a
    dash or swiping stays on that project (Play starts it again). Reduced motion: it never moves by itself.
- **Title art never repeats the title** (Mutual and Hex Quest pages). Nebula hides the written title when the art has a logo; here the lettered
  covers were swapped for the homepage's moving scenes: `<HeroScene only="mutual" />` plus `.title-hero--scene`. Same pause button and choice.
- **Shelf arrows** are always visible on desktop, dim when there is nothing further that way, move by most of a screenful, and are
  gone when the shelf fits. One implementation, `shelfArrows()` in `remote.js` (was two copies).

**Already the same, left alone:** glass top bar, dark rounded tiles, hover growth, progress bars on tiles, episode lists, keyboard focus, reduced motion.
**Left out:** violet to cyan gradient and glow (DESIGN.md: one orange accent), diagonal shine on tiles, rating and genre chips on the billboard
(Hunter just decluttered it), title text under tiles, a play button on episodes (most episodes don't open anything).

Checked in Chromium at desktop and phone sizes, both themes build. Not tested in Safari or on a real phone.

## 2026-12-26 — Moving homepage billboard, shorter headlines

Hunter: the headline art at the top no longer fits, especially on phones; animate it "like the old hex quest one we had"; declutter
headlines and section titles.
- **Why it didn't fit:** the billboard used project covers with their own lettering, so two titles ran over each other.
- **New component:** `src/components/streaming/HeroScene.astro` + `public/streaming/scenes.css`. One scene per profile, no headline in the art:
  Mutual (screens drifting past), Mutual Design System (a board of its real components, see below),
  The Tree Service (slow push in on the photo), Hex Quest (glowing hexes behind three gameplay clips). The hexes come from the
  Antigravity concept, `docs/streaming-concept/concept-appletv.html`, the only animated Hex Quest header in the repo.
- **Design system board** (Hunter, same day: "a better mock-up of a lot of the components in a nice grid", changing theme or scale):
  `src/components/streaming/ComponentBoard.astro`. Controls, icons, fonts and tokens copied from `mutual-design-system.html`. Every 2.2s it
  either walks through Mutual light, Mutual dark, Ark dark, Ark light, or stretches the promo banner between phone and tablet width
  (a container query reflows it). Phones show the top two rows only. Replaced a first version made of color swatches.
  A critique pass fixed: a side fade muddying the tiles, uneven tile bottoms, dark tiles vanishing on black, title overlap on small screens.
- **Adding a scene:** add a `.scene` with `data-scene="<catalog id>"`. A `heroId` without one falls back to its cover image.
- **Motion rules:** pause button (kept for the visit), clips stop off screen, still frame with reduced motion, hidden scenes load nothing.
- **Billboard text:** the badge line is gone; `heroLine` in `catalog-data.js` (`?v=5`) is the short line. Shorter pills and second buttons.
- **Shelf titles** are one to three words, on the homepage and `/work`. The Brands row looks for "journal" in a shelf title to place itself.
- **About band:** shorter headline and bio per profile; kicker, three skill columns, photo caption and Résumé button removed (Résumé is in
  the top bar). Two columns of stats on phones. "I design it. Then I build it." matches /about.
- **Not changed:** the Mutual and Hex Quest pages still put a title over lettered covers; the scenes could be reused there.

## 2026-12-25 — Tava case study leads the work lists

Hunter: recruiters look at About plus one or two projects, probably case studies, and usually don't pick a "Who's watching?" type.
- **Homepage, All Work (the default) and Hiring:** Tava Health is the first tile of the first shelf. It left the Design Systems shelf
  in All Work, so it isn't listed twice. Business and Maker Lab are unchanged. Order lives in `public/streaming/catalog-data.js` (`?v=4`).
- **/work:** Tava is `order: 0` (Hex Quest 1, Mutual 2), so it leads Paramore Originals, the billboard ("Start with Tava Health") and
  "More to Watch" on other pages. In Client & Founder Work it goes last, because it is a design exercise, not client work.
- **Homepage billboard is still Mutual** (`heroId`), the strongest shipped result.
- **Artwork:** the square `hero.jpg` lost its lettering in 16:10 tiles, so streaming uses the existing `cover.jpg` through a new optional
  project field, `tileImage`. The /work billboard crops that cover's lettering off with `.stage-hero__img--lettered` (`site.css?v=8`).
  Drop the class from `work.astro` if a project without top lettering leads.
- **Classic theme (not live):** `.project-grid` uses `grid-auto-flow: dense` so the new order leaves no hole. `styles.css` is `?v=10`.
- No new components.

## 2026-12-26: Brand logos fit their tiles

Hunter: many logos sat in squares, cropped too tightly with white around them.

**Cause.** Square logos were taller than the tile's padded area and got cut off (The Tree Service, Tain, Checkin), and
logos with a background showed as a box inside a box (Airsoft Allstars, Paramore Design, Tain, Paramore Real Estate).

**Changed**
- `site.css` (now `?v=9`): the home/work tile, the brand page hero and the brand page grid share one logo box, so a logo is always
  whole and centered. The grid is squares, 2-wide and 2-tall cells, so rows line up. Mockups show uncropped.
- `src/lib/brands.ts`: a logo (`LogoArt`) can set `fill` (art runs to the edges) and `size` (1 is normal; evens out
  heavy or light logos). Shots can be `wide`, `tall` or `icon` (rounded app icon). How to add one is in the file's header.
- Logo files are cropped to their visible edges, so the tile sets the margin. Harney County icons went from CMYK to sRGB.
- New cover art from the existing logos: `airsoft-allstars/cover.jpg` (banner, zoomed in), `tree-service/scene.svg` (same
  trees and hill, wider), `paramore-design/wordmark.png` (no outline box), `tain/wordmark.png`.
- Removed the Paramore Real Estate social shot (the same mark on white is already there) and the second Tain icon.

**Self-critique before publishing** (design-critique and accessibility-review skills)
- Hunter: the Paramore Real Estate tile is on black, with the orange mark and white text.
- Logo boxes have a hairline edge, because black tiles disappeared into the black page.
- No holes in the brand page grids: shots can be `full`, and on phones a leftover square fills its row. Mutual gained the black heart.

**Added** Fresh Start Sourdough (vector files) and Paramore Art Works (traced from a 499px stamp file; swap in the
original vector if it turns up). Both came from logo files Hunter had emailed. Descriptions are Claude's draft.

**Still missing** Golden Tavern. The Figma connection can't search by file name, so it needs a link to the file.

No new components: `StreamRow` and the brand page were extended.

---

## 2026-12-23 (night) — Interaction polish and TV-remote controls (streaming theme)

Hunter approved all seven suggestions below, "especially preview window", and asked for the site to work "as if I was
using a TV remote": arrows, Space or Enter to go in, Escape to go back out. This branch also contains the phone hero fix (PR 4).

**New files**
- `public/streaming/remote.js`: remote keys, toast, email copy, reading progress, artwork fade, section-tab underline.
  Exposes `window.PD` for the homepage script. Loaded by `Base.astro` (streaming only) and `streaming.astro`.
- `public/streaming/motion.css`: all the styles for the above, loaded last. Bump its `?v=` in both files when it changes.
- `src/pages/404.astro`: 404 page (billboard plus two rows; a plain version in the classic build).

**New components:** toast (`.toast`), reading bar (`.tile-progress`), tab underline (`.title-tabs__bar`). Everything else reuses
existing components.

**What changed**
- **Preview window:** grows from the clicked tile's artwork (500ms) and shrinks back into it (240ms); fades when opened from a
  button or with reduced motion. Focus goes to its main button, Tab stays inside, and closing returns to the tile.
  "Read Full Story" now opens the site's own pages in the same tab so Escape can come back; other sites and the standalone
  `.html` pages still get a new tab.
- **Remote keys:** browse pages (home, Work, Journal, 404) answer arrows straight away. Reading pages keep normal arrow
  scrolling unless the visitor is already steering with keys; then arrows move between on-screen controls and scroll in
  between. Escape closes what is open, otherwise goes back; the tile you left from is focused again. A click or tap turns
  remote mode off. In the Mutual picture viewer, left/right go to the previous/next picture. Off for `/lehichiropractic`.
- **"Who's watching?":** 260ms crossfade once the new hero art is loaded; pills update in place; the choice lasts for the visit.
- **Press states** on buttons, pills and tiles. **Email links** still open the mail app and also offer "Copy email".
- **Section tabs** mark the current section with a sliding underline.
- **Continue reading:** a bar on tiles for case studies and posts read between 5% and 95%, saved in the visitor's browser only
  (`localStorage` key `pd-progress`). Opening one resumes the spot and offers "Start over".
- **Artwork** fades in over the dark tile while it loads.

**"Coming Soon" tiles hidden (Hunter: "yes, and hide those").** The live homepage no longer shows the idea slates or their planning
notes. They remain in `public/streaming/catalog-data.js` (`isGap: true`) and on the `/streaming` preview page. When a project becomes
real, set `isGap: false` and give it an image, a `url` and visitor-facing copy.

## 2026-12-23 — Interaction polish review (recommendations only, nothing built)

Hunter shared a list of 11 motion patterns ("same design · only motion changes") and asked which suit the site. Checked
against the streaming theme. Hunter then approved all seven (built, see the entry above).

Found while checking (streaming homepage):
- The preview window (`.modal-bg`) opens and closes with no transition, Tab can leave it while it is open, and closing it
  doesn't return focus to the tile. The Mutual lightbox doesn't move focus in, and its close label isn't a button.
- "Who's watching?" swaps the hero and rows instantly, and the pill loses keyboard focus because the pills are rebuilt.
- No `:active` press state on buttons, tiles or pills. The sticky `.title-tabs` never mark the current section.
- There is no 404 page, so visitors get GitHub's default one.

Suggested, in order (house curve `--ease-out`, no bounce; reduced motion = fade only):
1. Preview window grows from the clicked tile, about 300ms in and 200ms out, plus the focus fixes. Existing component.
2. Theme switching → "Who's watching?" crossfades hero and rows, about 250ms; pills update in place. Existing component.
3. Empty-state transition → a 404 page in the streaming look. **New page.**
4. Input feedback → press state on buttons, pills and tiles (scale 0.98, 150ms); Contact offers "Copy email" with a
   "Copied" confirmation. **New component** (the confirmation).
5. Floating toolbar → the existing sticky title tabs get an underline that slides to the current section, 200ms.
6. Progress indicators → "Continue reading" bar on tiles, saved only in the visitor's browser. **New component.**
7. Skeleton transition → tile artwork fades in over the existing dark slate, 200ms.

Not suggested: elastic overscroll (DESIGN.md says no elastic, and PR 4 is fixing phone hero movement), swipe actions,
hold to confirm and multi-selection (nothing on the site to act on), particle feedback (off-brand).

## 2026-12-23 (evening) — Phone heroes no longer resize with the URL bar

Hunter: on mobile the homepage jumps and the hero photo grows/shrinks as the URL bar hides and shows.
- **Cause:** streaming heroes were sized in `vh` (home 76vh), which some phone browsers recalculate as the URL bar moves.
- **Fix:** at phone widths (820px and under) hero heights come from `vw` instead, in one block at the end of
  `public/streaming/site.css`; sideways phones get fixed heights. Covers home, Work, Journal, title pages and project
  heroes. The About/Résumé portrait changed the same way in `about-streaming.css`. `site.css` bumped to `?v=7`.
- **Rule:** no viewport-height unit (`vh`, `svh`, `dvh`, `lvh`) in a phone hero.
- Desktop heights unchanged. No new components.

## 2026-12-23 (later still) — Site-wide rewording + the streaming theme goes live

**Rewording (Hunter: "yes to rewording things across my site").** "Mine / owned / my own / every pixel" lines now say
what Hunter did and what it led to:
- Streaming About ("Proven at Scale"), the "9 apps" stat (About both themes, classic home), classic home "You'll work
  with me" ("I design and build the work, so the person you talk to is the person doing it"), streaming Mutual title
  page (episode 1 and synopsis), `src/lib/brands.ts` (Mutual, Checkin, Paramore Design blurbs), classic Mutual case
  study (paragraph and stat), Build page Mutual card, and `public/streaming/catalog-data.js` (Mutual tagline and
  caption, Checkin tagline and synopsis, Hex Quest synopsis; bumped to `?v=3`).
- Left alone: "Solo designer / Solo, Design & Build" role labels (facts, not ownership claims), first-person
  narrative in blog posts, and the passthrough job pitches `public/clozd.html` ("I've owned every step of the loop")
  and `public/veras.html` ("I own outcomes"), which are one-off application artifacts.

**Going live (Hunter: "yes to pushing the Netflix version of my site to production").**
- `.github/workflows/deploy.yml` now runs `npm run build:streaming`. To go back: change it to `npm run build`. The
  last classic deploy was main at commit 5cbe08f.
- In the streaming build `/` now renders the streaming browse page itself (`index.astro` imports
  `streaming.astro` with `live`), instead of redirecting to `/streaming`. With `live` it gets a real title,
  description and canonical, no noindex, and the prototype dock is hidden. The nav's Home tab and logo point to `/`.
- Known gap (from the Mac thread): Golden Tavern, Fresh Start Sourdough and Paramore Art Works aren't in Brands &
  Logos yet, because there are no logo files.

## 2026-12-23 (later) — Résumé wording: "I designed…" instead of "mine"

Hunter doesn't like the "mine mine mine" framing; lines should say what he did and what it led to. Changed in
`src/lib/resume.ts` (streaming /resume + PDF) and mirrored in `public/resume.html`; PDF rebuilt:
- Summary: "so every screen people spent their time in was mine: …" → "I designed the screens people spent their time
  in: …"; "design and build my own consumer apps" → "design and build consumer apps".
- Sign-up: "I sat with members…, drew two competing flows and tested them" → "I researched it by sitting with members…,
  then prototyped two competing flows and tested them head to head" (outcome kept: 97% / ~80%).
- Ark: "I owned the research, the brand and the end-to-end product design" → "I researched the audience, designed the
  brand and the product end to end". No outcome beyond "top 5 Christian dating app" exists in his material.
- Checkin: "Designed, written… and shipped to both stores on my own" → "I designed it, wrote it… and shipped it to both
  stores". No usage numbers in his material.
- Paramore.Design role: "own consumer apps" → "consumer apps".
- Not changed (About page, flagged to Hunter): AboutTitle "Proven at Scale" still says "every screen … was mine"; the
  "9 apps of my own" stat on both About versions.

## 2026-12-23 — Résumé as a streaming page + plain printable PDF

Hunter: see the Netflix look on the résumé, and make the printable version "tasteful yet boring": nice type and
spacing, very accessible, easy for AI readers.
- **One source for the wording:** `src/lib/resume.ts` (the December 2026 résumé, wording unchanged).
  `public/resume.html` (passthrough, dark) still carries its own copy of the same text; change both.
- **Streaming `/resume`:** `src/components/streaming/titles/ResumeTitle.astro` + `src/styles/resume/resume-streaming.css`
  (`rs-`, reuses the About hero from `about-streaming.css`): headshot billboard, headline, summary, Download PDF /
  Email / Call, ratings bar, Experience as episodes, "Things I Made Because I Wanted To", Skills, Education, Up Next.
- **Route:** the `/resume` redirect moved from `astro.config.mjs` to `src/pages/resume/index.astro`, which emits the
  same redirect page in the classic build and the title page in the streaming build.
- **Printable PDF:** `src/pages/resume/print.astro` (unlisted, noindex): one column, black on white, Space Grotesk,
  real h1/h2/h3/lists in reading order, dates as text, orange only as a rule. `public/assets/Hunter-Paramore-Resume.pdf`
  is now printed from it as a **tagged** PDF with an outline and title/author set (2 pages). `build-resume.sh` now
  builds the site and prints this page with Chrome's `--export-tagged-pdf --generate-pdf-document-outline`.
  Adds a "Summary" heading the original didn't have; no wording changed.
- **Hunter's original PDF** is in git history (commit 45fc1d6) and in project files at
  `resume/Hunter-Paramore-Resume-original-Dec-2026.pdf`.

## 2026-12-21 (later still) — New December 2026 résumé on /resume, reused on About

Hunter uploaded a new résumé ("Founding Product Designer · Consumer Mobile & Social · AI-Native Prototyping").
- `public/assets/Hunter-Paramore-Resume.pdf` replaced with his PDF as-is (light layout, 2 pages).
- `public/resume.html` (passthrough, same dark styling and structure) now carries the same text: new headline,
  summary, Mutual & Ark / Paramore.Design / Earlier, "Things I Made Because I Wanted To", four skill groups,
  Education & Teaching, links (LinkedIn dropped to match the PDF). Added `.job__bullets strong`. Footer: December 2026.
  **Dropped because the new résumé drops them:** Tree Service, Utah Valley Bride, GolfSheds, brand work, Angel
  Studios, Tech 9, Paramore Platform, the separate Ark/Nu Skin/Stotion entries.
- About (streaming `AboutTitle.astro`): "Why Me" is now five episodes. Added the sign-up stats (97% / ~80%), a
  "Design That Earns Trust" episode (Boost story), Checkin and Hex Quest (1,500+ playtests) in the AI episode,
  "Lehi, Utah", and Details rebuilt from the résumé's skill groups plus Education and Teaching. Classic About's
  last story paragraph now names the BFA and teaching.
- CLAUDE.md's résumé note updated to the new date.

## 2026-12-21 (later) — About page in the streaming (Netflix-style) theme

Hunter: the About page "goes back to the original" look; match the Netflix-style pages. Branch
`claude/project-thread-kam0nl` now builds on `theme/streaming` (the earlier classic rewrite is carried over).
- New `src/components/streaming/titles/AboutTitle.astro`, rendered by `src/pages/about.astro` when `STREAMING`,
  built like the Mutual/Hex Quest title pages: billboard with the headshot (left edge feathered with a mask;
  portrait on top on phones), badge "About the Creator", name, title-meta ("Available now · 13 years · Design +
  Code · Utah"), orange tagline "I design it. Then I build it.", the pitch, Email Me / Call buttons (number on
  desktop, "Call Me" on phones), one `//` line each for business owners and hiring teams; tabs; ratings bar;
  "Why Me" as four episodes; Details (skills); "Watch the Work" row; an "Up Next" closing card.
- New `src/styles/about/about-streaming.css` (prefix `ab-`/`abs-`). Reuses site.css classes; no new shared component.
- Classic `/about` keeps the earlier rewrite and now shows the headshot instead of the empty placeholder.
- Preview: `npm run dev:streaming`, then /about.

## 2026-12-21 — About page: five-second pitch (proposal on branch, not merged)

Hunter: people glance at About, so within ~5 seconds they should know why to reach out and click contact.
- `src/pages/about.astro`: the first screen is now the label, the headline "I design it. Then I build it.", a
  three-sentence lede, **Email me** (primary, mailto with subject) and **Call 541.589.0294** (tel, the number already
  on `/resume`), one `//` line per audience (business owners / hiring teams, with the résumé link), and a 4-number
  proof strip (13 yrs, 40k+, 300k+ Figma views, 9 apps). Then "What you get when you call." (3 reasons), the old
  story paragraphs as "How I got here." (lightly tightened, no facts changed; photo placeholder moved here), skills
  unchanged, closing with a Call Me button.
- Fixed: the closing LinkedIn button pointed at bare linkedin.com; now Hunter's profile URL (from the résumé).
- New `src/styles/about/about.css` (prefix `ab-`), imported in the page. `styles.css` untouched, so no `?v=` bump.
  The stat strip copies the homepage `.home-stat` look; it could become a shared class/component if Hunter wants.
- Decision: the page speaks to both audiences (small-business clients and hiring teams) instead of only hiring.
## 2026-12-21 (round 8): logo cards behave like art

- Hunter: logo cards shouldn't act like the poster tiles (widen, move the title up, show text, zoom the art off-center). The logo is the art and should stay centered.
- `StreamRow.astro`: tiles with `logo` get `.nf-tile--logo`, no gradient, no text overlay; the brand name is the link's `aria-label`.
- `site.css` (now `?v=6`): logo tiles keep their size and place on hover/focus. The logo eases up 6% inside the frame (420ms) and the frame gets the same white ring as other tiles plus a soft white glow. Logo padding is now even (18%) since there's no title. Reduced motion turns the zoom off.

---

## 2026-12-19 (round 7): Brands & Logos, Hunter's full list

- Hunter's list, in order: Mutual, Ark, Airsoft Allstars, Paramore Real Estate, Golden Tavern, The Tree Service (confirmed his), Harney County, Paramore Design, Fresh Start Sourdough, Paramore Art Works, Tain, Checkin. `ORDER` in `src/lib/brands.ts` follows it.
- Added: Airsoft Allstars (`Documents/Hunter/Work/Airsoft Allstars/4x`), Paramore Real Estate (`Claude/Projects/Paramore Real Estate/Logos`), Harney County (Google Drive `2. Work/Freelance (Admire GD)/Harney County/…Final Copies`, its business-card template is the first "In the Wild" mockup), Tain (`Paramore Design/Website/TainIconSq.png`).
- Not found anywhere on the Mac or Drive: Golden Tavern (only a someday note in ~/Brain), Fresh Start Sourdough, Paramore Art Works. Asked Hunter where they are.

---

## 2026-12-19 (round 6): home spacing, footer, phone buttons, mockup slots

- **Home row order and spacing.** Brands & Logos was rendered after the client-built rows, so it had the rows' big bottom padding above it. It now sits inside the row stack (the rows script in `src/pages/streaming.astro` moves the build-time row in after each render), so its gap matches the others, and it goes just above the last journal row so the journal sits at the bottom.
- **Footer.** `/streaming` doesn't use Base, so it had no footer. It now has the same footer as every other page. Footers get bottom room for the preview dock.
- **Even tiles.** Tile titles stop at two lines (three on poster tiles) so a long title can't spill over the art.
- **Phone buttons.** At ≤820px any group of `.btn`s fills its container: one runs full width, two split evenly, three or more put the first full width and pair the rest. Ghost text links are left alone (`site.css`, now `?v=5`).
- **Brand mockups.** Brand pages read `public/assets/brands/<slug>/mockups/` at build time and show any images there in an "In the Wild" grid, sorted by file name (`02-hat.jpg` → "Hat"). Empty folders show nothing. Hunter is making the mockups himself.

---

## 2026-12-19 (round 5): Brands & Logos section

**Summary.** Hunter asked for a section showing the logos he's made, each with a preview card and a page of images plus a couple of sentences. Streaming theme only; the classic build is unchanged apart from the new image files under `public/assets/brands/`.

**Added**
- `src/lib/brands.ts`: one entry per brand (Mutual, Ark, Checkin, Paramore Design, The Tree Service) with meta, blurb, short copy, cover logo + tile color, and the logo set. Add or edit brands here.
- `src/pages/brands/[slug].astro`: the logo page (logo hero, copy, optional link, logo grid, "More Brands & Logos" row). `getStaticPaths` returns nothing in the classic build.
- `public/assets/brands/<slug>/`: logo files copied from Hunter's folders (Mutual/Brand & Logos/Brand Update 2024, Mutual/Ark/Ark Logos, Documents/ParamoreDesign*Logo*.png, Checkin/Art Assets, Brandon Tree Project/TreeServiceLogo.svg). SVGs checked for scripts.
- `StreamRow` items take an optional `logo: {src, bg}` so a tile can show a whole logo on a solid color instead of cover art.
- "Brands & Logos" row on the streaming home page (built at build time, under the client-rendered rows) and on /work (`/work#brands`).

**Decisions / open**
- Copy uses only facts already on the site. Asked Hunter whether there are more logos (e.g. a "Sports Transport" logo in the Jim Charter folder) and whether The Tree Service logo is his.
- Hunter asked whether Checkin is on the site: it's a card in Work, For Business and four home rows, all linking to checkinapp.app, with no case-study page. Offered to build one.

---

## 2026-12-19 (round 4): "finish carpentry" as an analogy + phone fix for Who's watching

- **Copy.** Hunter isn't a carpenter; "finish carpentry" is his analogy for the final polish step of app and site design, especially making AI-generated work feel unique and human. Every place it read like a job title now says "final polish", and the two places that keep the word frame it as an analogy (the About modal and the Fable post synopsis). Files: `src/pages/streaming.astro`, `public/streaming/catalog-data.js` (now `?v=2`). Internal ids like `gap-ai-finish-carpentry` were left as is.
- **Phone layout.** On the home page the four "Who's watching?" pills were clipped and the byline wrapped around "About me". At ≤820px the pills are now an even two-column grid whose labels can wrap, and the byline stacks with About me under it (`public/streaming/site.css`, now `?v=3`). Checked at 393px: everything fits.
- **Coming Soon badges.** When a tile opens on hover or a press, its title moves up into the badge's corner, so the badge covered it. The badge now fades out while a tile is hovered, pressed, focused or held (`site.css`, now `?v=4`).
- **Rule for future copy:** never describe Hunter as a finish carpenter; use the carpentry idea only as an explicit comparison.

---

## 2026-12-18 (round 3): streaming theme, one type system + Mutual and Hex Quest title pages

**Summary.** Hunter said the sub pages still had the old Bebas section headings and orange section text, and asked to move everything to the new style and rewrite the Mutual and Hex Quest copy. Everything is still behind the build-time switch (`PUBLIC_SITE_THEME=streaming`); the classic build was rebuilt and diffed against `origin/main` and matches (same known differences as round 2: `/streaming`, `headshot.jpg`, comments in `/work` and `/blog/`).

**Changed**
- `public/streaming/site.css` (now `?v=2`): a "one type system" layer.
  - Bebas only for title art: billboard and page titles (h1), tile titles, modal title, logo.
  - Every section heading (h2/h3/h4, `.section-title`, row titles, page-specific heading classes on Tree Service, Super Com, UVU, Build, Game UI, Hex Quest) is Space Grotesk 600, sentence case, white.
  - Orange is kept for actions and signals only (buttons, P badge, active tab, progress, inline links). Labels, kickers, `.accent` words in headings, stat numbers and numbered lists are white or muted white.
  - Uses `!important` on purpose: each classic page sets its own heading font in a page-scoped style, and this file only loads in the streaming build.
  - New title-page styles: `.title-hero`, `.title-tabs`, `.title-stats`, `.episodes`, `.wall`, `.details`, `.title-strip`.
- `src/pages/projects/mutual.astro` and `hex-quest.astro`: `{STREAMING ? <XTitle/> : (<Base>classic</Base>)}`. Classic markup untouched.

**New components / files**
- `src/components/streaming/titles/MutualTitle.astro`: billboard, Episodes / The Wall / Details tabs, ratings bar, four episodes (The Only Designer, Giving People an Exit, One System Two Apps, Concept to Ship), the 68-image wall as a captioned grid with the lightbox, details panel.
- `src/components/streaming/titles/HexQuestTitle.astro`: billboard with App Store CTA, Modes (the six gameplay loops as episodes), Every World screenshot shelf, Soundtrack (the live mixer), Behind the Scenes (the five rotation attempts), App Store shelf, Credits.
- `src/components/HexQuestMixer.astro`: the mixer markup, pulled out of the classic page so both versions share it. The page script still drives it through `data-mixer`.
- `src/lib/mutual-gallery.ts`: the wall's file list (was inline in the classic page's script) plus a title helper. Both versions import it; edit the list there.

**Decisions**
- Copy was rewritten only from facts already on the classic pages and /about (nothing new claimed). Mutual's design-system and Ark lines come from /about.
- The dot-grid stays hidden in the streaming theme (pinboard question closed; Hunter asked to move everything to the new style).
- On phones the in-page tabs scroll with the page instead of sticking, because the phone top bar is two rows tall.

**Checked**
- A script sweep of 19 streaming pages for any visible Bebas text or orange text outside links/buttons. What remains is intentional title art (h1 page titles, tile titles, logo).
- Mutual and Hex Quest at desktop and 375px; wall lightbox opens and closes; Hex Quest loops and mixer still run (no console errors).

**Open**
- Hunter to review on the phone preview. Other case studies (Tree Service, Keeper, etc.) still use the shared case layout with the new type; they could get title pages too if he likes these.

---

## 2026-12-18 (round 2) — Streaming theme across the whole site + mobile title fix

**Hunter's feedback after viewing on his phone:** liked it; one shelf title wrapped to two lines on
mobile on one of the personas; asked for the aesthetic on the sub pages, blog, etc.

**Mobile title fix.** On phones the hidden-until-hover arrow pair still took 72px beside each shelf
title, and the long persona titles (e.g. "Custom AI & Software That Pays for Itself", 335px at 24px)
didn't fit. Under 820px the arrows are now gone (rows swipe) and titles drop to `--text-lg`.
Verified at 375px: no title wraps on any of the four personas.

**How the theme now works: a build-time switch, not a fork.**
- `src/lib/theme.ts` exports `STREAMING`, true only when `PUBLIC_SITE_THEME=streaming`.
- `npm run dev` / `npm run build` = classic theme (unchanged). `npm run dev:streaming` /
  `npm run build:streaming` = streaming theme everywhere. So even if this branch were merged, the
  live site would stay classic until the deploy build opts in.
- Verified: the classic build of this branch matches the `main` build page for page. The only
  differences are the new `/streaming` page, the headshot file, and some invisible HTML comments
  that now render in `/work` and `/blog/` source.

**New (streaming-only) components** — the same tile/row/nav from the approved home, extracted so sub
pages share them:
- `src/components/streaming/StreamNav.astro` — top bar on every page: Home (`/streaming`), Work,
  Journal, About, For Business tabs + Résumé/Contact pills. On phones the tabs become a swipeable
  second line. The home page's old persona tabs were dropped: they duplicated the "Who's watching?"
  pills, and one nav across all pages matters more.
- `src/components/streaming/StreamRow.astro` — a shelf of `.nf-tile` links, rendered at build time
  (no JS needed). `poster` variant for 4:5 journal covers.
- `src/lib/streaming-content.ts` — projects straight from the `projects` collection (new YAMLs show
  up automatically) + a hand-kept list of journal posts (keep it in step with `blog/index.astro`).

**Per page in the streaming theme**
- `/` redirects to `/streaming`.
- `/work`: Hex Quest billboard + four shelves (Paramore Originals, Client & Founder Work, Games &
  Game UI, Personal Builds & Tools), grouped by each project's `label`.
- `/blog/`: latest-post billboard (cover blurred, because its own typography fought the title) +
  poster shelf.
- Every project page (CaseLayout ones and the bespoke Mutual / Tree Service / Hex Quest / Game UI /
  UVU / Super.com pages): the project's card art becomes a faded cinematic backdrop behind the hero
  (Base.astro sets `--stream-backdrop` from the collection image), bigger Bebas title, "P" badge
  label, pill back-link, borderless gallery with white hover ring, and a "More to Watch" shelf.
- Journal posts: bigger title, "More From the Journal" + "Browse the Work" shelves at the end.
- `/about`: the real headshot (theme-only) and soft surface cards for skills.
- All of that styling is `public/streaming/site.css`, scoped under `body.stream-site`. The orange
  dot-grid canvas is hidden in this theme (flat black lets the artwork lead). Inline links in body
  copy keep the accent orange.

**Edited shared files (all changes are no-ops unless STREAMING):** `src/layouts/Base.astro`,
`src/pages/index.astro`, `work.astro`, `blog/index.astro`, `about.astro`, `package.json` (scripts).

**Not themed:** `lehichiropractic/*` (standalone client mock) and the passthrough HTML pages
(`resume.html`, `mutual-design-system.html`, etc.), which CLAUDE.md says must stay byte-identical.

**Preview:** `npm run dev:streaming -- --host --port 4330`, then the Mac or a phone on the same Wi-Fi.

**Open questions**
- Should the dot grid come back in some form?
- Rows repeat flagship projects (Hex Quest/Mutual appear in two shelves), which is Netflix-like;
  say if it reads as padding.

## 2026-12-18 — Streaming (Netflix-style) theme, preview build on `theme/streaming`

**What this is.** Antigravity (Google's agent IDE) spent 2026-12-16 designing a streaming-platform
version of the portfolio: a Netflix-style browse page with a "Who's watching?" audience switcher.
Hunter picked its round-3 concept, `concept-netflix-tv.html`. This session moved that work into the
repo and rebuilt it as a separate preview page on the site's own design system. **Nothing on the live
site changed.** All of it is on branch `theme/streaming`; `main` and the deployed site are untouched
(deploy.yml only runs on pushes to `main`).

**Where the Antigravity files came from.** `~/.gemini/antigravity/scratch/paramore-streaming-wireframes/`.
Copied verbatim to `docs/streaming-concept/` (Antigravity's own log is renamed
`ANTIGRAVITY_WORK_STATUS.md` there so it is not confused with this file) and to
`~/Documents/Claude/Projects/Paramore Design/Antigravity Streaming Concept/`.

**Added**
- `src/pages/streaming.astro` → `/streaming`. Standalone page: no `Base.astro`, because the streaming
  chrome (top tabs, billboard, rows) replaces the shared nav and footer. `noindex, nofollow`, linked
  from nowhere.
- `public/streaming/streaming.css` — the concept's CSS, ported. Loads after `/css/styles.css`.
- `public/streaming/catalog-data.js` — Antigravity's content file (14 real projects/posts plus 8
  "Coming soon" idea slates), with every `https://paramore.design/...` URL rewritten to a local path.
  All 14 images already exist in `public/assets/`.

**Design-system decisions (the main change from Antigravity's version)**
- Antigravity used Outfit + Inter and its own palette. Swapped to the site's tokens: Bebas Neue for
  display (weight 400, `letter-spacing: 0`, per DESIGN.md), Space Grotesk for body, `--color-*`
  surfaces and accent, `--radius-*`, `--ease-out`. Display sizes were bumped because Bebas is condensed.
- Antigravity's `.nf-btn` buttons were dropped. CTAs use the site's `.btn--primary` (orange) and
  `.btn--secondary`. The one adaptation is a theme-scoped override that gives `.btn--secondary` a
  translucent dark fill so it reads on top of artwork.
- Small meta text uses 56% white instead of `--color-text-tertiary` (#666), which fails AA here.
- Added `prefers-reduced-motion` handling. No shared component or token was created or changed; every
  new class is stream-only (`nf-*`, `row*`, `creator-*`, `modal-*`, `who-*`) or scoped under
  `body.stream`. Checked for collisions with `styles.css`: none.
- The bottom-right dock keeps an "Idea slates" toggle so the Coming Soon cards can be hidden, and a
  link back to the live site.

**Connections.** The page reads `catalog-data.js`, not the `projects` content collection, so a new
project YAML will NOT show up here yet. If this theme goes forward, wiring the rows to the collection
is the first refactor.

**How to preview**
```
cd ~/Documents/ParamoreDesign-streaming   # the branch's worktree
npm run dev                                # then open http://localhost:4321/streaming
```

**Open questions / next steps**
- Hunter's review of the preview, then a list of changes.
- Headshot added (same day): `~/Desktop/HunterAvatar.png` resized to 800px JPEG at `public/assets/images/headshot.jpg`, the path `about.astro`'s placeholder comment already names, so the live About page can use it later too.
- The 8 idea slates (GolfSheds, Utah Valley Bride, Ark Dating, etc.) are Antigravity's content
  suggestions, not real pages. Decide which to write and which to drop before anything ships.
- Decide whether this becomes the homepage, an alternate route, or stays a concept.

## 2026-11-24 — Hex Quest buttons link straight to the App Store

Hunter tapped "Get it on the App Store" and landed on TestFlight. The buttons went through
`https://hexquest.app/get`, HexGame's redirect worker (`site-worker/get.js`). It sends iPhones to TestFlight
until it sees the App Store listing as live. Apple's lookup already says the listing is live (app ID
`6828168685`), but `/get` still answered with TestFlight.

Both buttons on `/projects/hex-quest` now link to
`https://apps.apple.com/app/id6828168685?pt=128269715&ct=paramore-design&mt=8`. `pt`/`ct` are Apple campaign
parameters (the same provider token hexquest.app uses), so these taps show as `paramore-design` in App Store
Connect. The `/get` lag is a HexGame issue, flagged to Hunter.

## 2026-11-24 — Hex Quest page: humanizer pass, mixer line removed

- **Removed** "Nothing loads early…" from the mixer notes. Hunter found it odd to present lazy loading as a
  feature.
- **Humanizer pass** over all copy in `src/pages/projects/hex-quest.astro`, including the data arrays. No facts
  changed. Edits:
  - Hero lede: the opening fragment folded into one sentence. The bold "I designed and built all of it." stays
    as the page's one emphasis.
  - Story lede: tighter. The beta testing is its own sentence.
  - "Worlds & tiles": the list of fragments ("…currents, lava.") is now a sentence.
  - Focus 01: the intro no longer repeats the "Music direction" line word for word, and it ends with what to do
    in the mixer.
  - Mixer notes: the bold labels ("Locked together.", "One-second crossfade.") are dropped and the notes are
    plain sentences. The now-unused `.hq-how strong` rule is gone from `src/styles/projects/hex-quest.css`.
  - Rotation 01 and 04 lost the fragment and the "The fix:" run-up. The closing note lost "One more catch along
    the way:".
- Loop captions (from the game's own copy), stats, the "Every screen", "Engine", "Servers" and "Website" items,
  the store section and the closing were already plain and were left alone.

## 2026-11-24 — Hex Quest: live on the App Store, Android soon

Hunter: drop the pre-order wording, say it's live on the App Store and Android is coming soon.
- `src/pages/projects/hex-quest.astro`: both buttons now say "Get it on the App Store" (still linking to
  `https://hexquest.app/get`). The hero meta "Launch: App Store, Nov 25, 2026" is now "Status: Live on the App
  Store · Android soon". The lede, the store section ("Live on the App Store.") and the closing ("Play Hex
  Quest.") were rewritten to match.
- `src/content/projects/hex-quest.yaml`: the card now ends "Out now on the App Store, with Android coming soon."
- No pre-order or Nov 25 mention is left on the page, the card or the homepage.

## 2026-11-24 — Homepage: client work moved down, short intro on top

- **Card order (`src/pages/index.astro`):** Paramore Real Estate and The Tree Service no longer lead the grid
  (the `clientFirst` override from 2026-10-22 is gone). They're now their own row right after Mutual Design
  System. The order is now Hex Quest (wide), Mutual (wide), Tava / Mutual Design System, Paramore Real Estate /
  The Tree Service, then the rest by `order`. This is homepage only; `/work` is unchanged.
- **Intro (`.home-intro`):** a short line above the stats: "I'm Hunter. I design and build apps, games and tools,
  and I help Utah small businesses with websites, custom software and AI that takes the busywork off their plate."
  (Wording from Hunter's follow-up, adding games and tools.) The first card
  now starts at 658 px on a 1440x900 window, still above the fold.
- **Gotcha seen again:** `astro dev` kept serving the old `<style is:global>` block, so the intro looked unstyled
  until the dev server restarted. The production build was fine. Moving the homepage CSS into
  `src/styles/home/` (the CLAUDE.md exception) would stop this.

## 2026-11-24 — Homepage reordered: work first, compact help band, humanized copy

**Hunter's ask:** move the hero below the work, keep the stats ("13 yrs" …) and the availability line at the
top, make "How I can help" much smaller and more tasteful and put it between the work and the hero, run the
humanizer over all homepage text, and get "Things I've built" showing above the fold.

**New order (`src/pages/index.astro`):** proof strip with the availability line inside it → Selected Work →
How I can help → hero (headline + HeroFlow) → About → Worked With → closing.
- The first project card now starts 505 px down a 1440x900 window, and 595 px down a 390x844 phone.
- The h1 is now visually hidden at the top ("Hunter Paramore, AI and tech help for Utah small businesses").
  The hero headline became an h2 with the same classes, so heading order stays right for screen readers and
  search.
- The hero's "See what I've built" button was removed, because the work is now above it.
- **How I can help** is now one band (`home-help`, replacing the old `home-cap` broken grid): the same hairlines
  as the proof strip, a small display heading on the left, and four items in body type with a small orange `//`.
  It goes to 2 columns at ≤1000px and 1 column at ≤560px.
- Fixed the missing space before "Get in touch →" (it was already missing before this change).

**Copy (humanizer pass):**
- Stat labels, the availability line, the help items, the hero subtitle, the About paragraph (bold removed),
  and the closing ("That part is free.").
- HeroFlow's last caption is now "All of it from one listing, with one OK from him."
- Card descriptions in `src/content/projects/` for checkin, mutual-design-system, mutual, screenshot-maker,
  spnkr and tava. These also show on `/work`.
- The Hex Quest card now says pre-orders open Nov 25, instead of "launching".
- The Worked With heading lost "12+ years" (now "Brands I've worked with."), because it clashed with the
  "13 yrs" stat directly above.

## 2026-11-24 — Hex Quest on the homepage, four mixer songs

**Hunter's answers:** put the card on the homepage too, and feature Bramble, Night Drive, Hive and Showdown, in
that order.

**Changed:**
- `src/content/projects/hex-quest.yaml`: `onHome: true`. On the homepage it sits third, full-width (it's
  `featured`), after Paramore Real Estate and The Tree Service, which come first because of their `order` values.
- `src/pages/projects/hex-quest.astro`: `SONGS` is now Bramble, Night Drive, Hive, Showdown. The mixer starts on
  Bramble (the title in the markup and `state.song`).
- `public/assets/projects/hex-quest/audio/showdown-*.mp4`: eight new files. Same source and settings as the
  others: `HexGame/App/Resources/Audio/music_showdown[_<world>]_loop.m4a` →
  `afconvert -f mp4f -d aac@32000 -b 48000`. That's 3.0 MB more in the repo (12 MB of audio in total), still
  fetched only for the song being played. In the browser each file decodes to exactly 64.000 s, so the loop is
  seamless.

## 2026-11-24 — Hex Quest page shipped

Hunter approved the page ("Looks good, ship it"). Branch `hparamoreclaude/hexquest-case-study-0ccd36` was
fast-forwarded onto `main` (`2c229a3..81948bd`) and the Pages deploy succeeded. It's live at
https://paramore.design/projects/hex-quest/ and its card is first on `/work`.

**Still open:** whether the card also goes on the homepage (`onHome` is false in
`src/content/projects/hex-quest.yaml`); whether to keep the three mixer songs (Hive, Night Drive, Bramble).
HexGame `417ef52` (the Boost edge fix the step 05 clip shows) still needs merging into the game.

## 2026-11-24 (later still) — Step 05 re-recorded with the Boost edge fix

**Hunter spotted:** in the step 05 loop, the blue Boost tile lost its 3D drop edge during every turn.

**Cause:** this was a game bug, not a clip problem. `PieceTurnFrame` in HexGame's `App/Game/TrayView.swift` only
drew per-tile edges in their own colour (Boost, hazards, Chroma) when the piece was at rest. A separate session
fixed it: **HexGame `417ef52`** on branch `hparamoreclaude/turn-special-edges`. It is **not merged or shipped
yet**.

**Changed here:** `public/assets/projects/hex-quest/loops/turn-5-final.mp4` / `.jpg` were re-recorded from a
scratchpad build of HexGame `7aaf7a2` with `417ef52`'s `TrayView.swift` dropped in, plus the same local
`turn-loop` scene. The blue edge now holds through every frame of the turn. The clip is still exactly six turns:
4.7 s, 60 fps, 52 KB, no seam.

**Note:** until `417ef52` is merged and in a build, the clip shows behaviour that's on a branch, not yet in
TestFlight.

## 2026-11-24 (later) — Hex Quest rotation step 05 re-shot as a nonstop loop

**Hunter's ask:** step 05 ("Shipped") should keep turning round and round, loop where it gets back to the start,
and show a blue Boost tile.

**Changed:**
- `public/assets/projects/hex-quest/loops/turn-5-final.mp4` / `.jpg`: an arc piece with a blue x2 Boost on one
  end, turning in the tray every ~0.78 s. The clip is exactly six turns (4.7 s, 60 fps, 54 KB), so the last frame
  is the first frame again and it loops with no crossfade. I checked: the frame before turn 1 and the frame
  before turn 7 differ by 0.14/255 (noise).
- `src/pages/projects/hex-quest.astro`: step 05's body now says a Boost stays on its own tile all the way round
  (true: the engine's `boostCellFollowsRotation` test), and its alt text describes the arc and the Boost.

**How it was recorded (no HexGame changes):** a throwaway `git archive` copy of HexGame `7aaf7a2` in the
session scratchpad, with one extra Debug-only Level Details scene (`turn-loop`: `arc` piece,
`setSpecial(.multiplier(2), atCellIndex: 0)`, `rotate(slot: 1)` on repeat, no drawn finger). It was built to
its own DerivedData, run on the stock iPhone 17 Pro with `-mute`, and the simulator was shut down afterwards.
The HexGame repo and its checkouts were not touched.

## 2026-11-24 — Hex Quest case study page (shipped to paramore.design the same day, after Hunter approved)

**What:** a client-facing case study for Hex Quest at `/projects/hex-quest`, plus a featured card at the top of
`/work`. Built and previewed locally on branch `hparamoreclaude/hexquest-case-study-0ccd36`. **Not pushed or
deployed** — Hunter reviews first.

**Added:**
- `src/pages/projects/hex-quest.astro` — hero (App Store pre-order + hexquest.app links), stats strip, "Every
  piece, one person" list, six gameplay loops + a sideways screenshot strip, **Focus 01** (the music mixer),
  **Focus 02** (piece rotation in five stages), the App Store screenshot set, closing CTA.
- `src/styles/projects/hex-quest.css` — page CSS, prefix `hq-` (imported, per the large-page-CSS exception).
  New page-scoped pieces: `hq-mixer`/`hq-world`/`hq-round` (mixer), `hq-loop` + `hq-loop__toggle` (video loops
  with a per-loop pause button), `hq-turns` (rotation steps), `hq-strip` (scrolling screenshots). Built from site
  tokens only; nothing added to `styles.css`, so no `?v=` bump.
- `src/content/projects/hex-quest.yaml` — `order: 0`, `featured: true`, **`onHome: false`** (homepage is pitched at
  small businesses; Hunter to decide).
- `public/assets/projects/hex-quest/` — `hero.jpg` (store header art), `screens/` (12 raw screenshots, 480w),
  `store/` (the 10 App Store screenshots, 420w), `tiles/` (mixer icons from hexquest.app), `loops/`, `audio/`.

**Media and where it came from:**
- Gameplay loops: `~/Movies/Hex Quest Clips/*.mov`, cropped to board + tray, 400w H.264, 24 fps, seamless
  crossfade loops (58–124 KB each). Posters are the loop's first frame.
- Rotation stages: 02 and 03 are Hunter's slowed-down simulator recording
  `~/Desktop/Screenshots/ParamoreScreenshot 2026-10-28 at 11.40.45.mp4` (x3 label flips, ghost tiles; the 7-tile
  flower spins with its shine). 04 is `… at 12.12.10.mp4` (turn + crossfade, slowed). 05 is a fresh recording of
  the current build on the iPhone 17 Pro simulator (97F29B8D, launched `-honey -mute`, one tray tap; simulator shut
  down after). 01 "Instant" is **recreated** from 05's before/after frames — labeled as such on the page.
  The story follows `HexGame/docs/work-status/2026-10.md` (Oct 28 rounds 3–8). Git history starts Oct 29, after
  the turn was already fixed, so there were no older builds to record.
- Music: 3 songs (Hive, Night Drive, Bramble) × 8 worlds from `HexGame/App/Resources/Audio/music_*_loop.m4a`,
  `afconvert -f mp4f -d aac@32000 -b 48000` → ~390 KB a file, 9.4 MB total in the repo, ~3.1 MB fetched per song
  and only on Play. Verified in the browser: decoded length = 68.571 s, same as the source, so loops are seamless.
- Encoding script: kept in the session scratchpad only (`encode.sh`); the commands are summarised here.

**Decisions:**
- Mixer re-skinned in the portfolio's own system (Bebas/Space Grotesk, orange accent) rather than hexquest.app's
  honey styling, with the game's tile icons as world buttons. Logic is a port of `site/home.js`.
- Copy uses only facts from the HexGame repo or the brief: 9 modes + Present Rush, 8 songs, 60 hand-built Treasure
  Hunt puzzles (from the store listing), one shared engine, iPhone/iPad/Duo. **No download or tester counts** and
  no mention of AI. Mode captions reuse Hunter's Level Details copy.
- Loops never autoplay from HTML: JS plays them only while on screen and never under reduced motion (posters stay);
  each has a pause/play button (WCAG 2.2.2). A tap on a loop's button overrides reduced motion for that loop only.

**Checked:** `astro build` passes; page previewed at 1440 and 390 px; no horizontal scroll on phones; mixer plays,
crossfades, steps songs and pauses; loop pause buttons toggle.

**Open questions for Hunter:**
- Go-ahead to merge/deploy, and whether the card should also appear on the homepage (`onHome`).
- Which 3 songs to feature (or more — each extra song adds ~3.1 MB to the repo).
- Any real numbers he wants on the page (beta tester count, pre-orders); none are shown now.
- "Hex Quest started as Honey Hive" — the TestFlight build 1 name; confirm he's happy to say it publicly.
- The rotation clips show the Mac cursor from his recordings; fine as process footage, or should they be cleaned?

---

## 2026-10-22 — Homepage repositioned for small businesses + animated hero

**What:** the homepage now speaks to small-business owners ("Your business's AI & tech guy") instead of
hiring managers, and the hero shows one real automation as an animated line-art flowchart. Local only until pushed.

**Changed / added:**
- `src/pages/index.astro`: new title/meta; hero is text + animation (`home-hero__grid`); one intro paragraph
  ending "Now I help small businesses get past dabbling in AI and put it to work..."; CTA "Tell me what's slowing
  you down" (mailto); availability strip now "Taking on new local clients"; "How I can help" (4 services) moved
  above Selected Work; client work (Real Estate, Tree Service) sorts first; About and closing rewritten for owners.
  **Removed** the employer-facing "How I lead" and "Toolkit" sections (still in git history).
- `src/components/HeroFlow.astro` + `src/styles/home/hero-flow.css` (prefix `hflow-`): the animation. Listing →
  social graphics, reels + voiceover, flyer, email, MLS → approval → schedule → Instagram/Facebook/YouTube, then the
  whole picture holds and loops (~12.6s). Pauses offscreen; shows the finished still under reduced motion; full
  text description in a figcaption for screen readers.
- `public/js/vendor/hairline-kernel.js` (+ `.LICENSE.txt`, MIT): the Hairline kernel, used only for isometric
  projection and rounded-solid drawing. Unmodified. Also installed the `hairline-create` skill in ~/.claude/skills.

**Decisions:** Hairline's own rules reject flowcharts and labels, so the animation uses its drawing engine but
not its figure format. Real estate example is labeled "A recent example // A real estate office" (no names).
Job-search messaging moved off the homepage; a hiring-manager page is planned later.

**Open:** the dad real-estate claims are Hunter's (MLS step drawn as built per his request). Lehi Chiropractic
stays off the homepage until the clinic agrees.

---

## 2026-10-21 — /uvu handout page updated to match the final talk deck

- **New PDF:** `public/assets/handouts/uvu/business-setup.pdf` (source `scripts/handouts/business-setup.html`,
  added to `build.sh`). One page: file direct with the state and IRS.gov, business account first, receipts,
  mileage, tax set-aside, questions for a tax pro, and the floor-rate formula. Content is from Hunter's
  Oct 21 conversation with his tax preparer (Granola note "Suzette Carter - taxes and business").
- **Pricing worksheet:** "Your floor" and "Time check" now give the method
  ((keep + costs) ÷ 0.7 ÷ ~1,000 billable hours; hours × floor × 1.25–1.5) instead of just naming the idea.
- **Page (`src/pages/uvu.astro`):** title now matches the UVU flyer ("Making your first $1,000 as a new
  designer"); third download tile; "making an argument for something" line under the big idea; floor-rate
  callout; "Set it up right from day one" + tax-pro questions; "Upsell without the sleaze".
- **Deliberately left off the live page:** the tax preparer's name and contact (no contact details yet), the
  exact mileage rate (unverified), and anything about Hunter's own LLC or income.
- **Still open:** the deck's case-study offer slide shows the old Lehi numbers; the live proposal changed on
  Oct 21 (website $500, hosting $45/mo, $1,500/mo care plan).

---

## 2026-10-21 (later still) — Lehi proposal: two-option pricing draft

**Why:** Hunter wants to sell an ongoing monthly relationship (heavy build months, then a lower rate,
like his Brandon/Carys clients), but worried that adding plan tiers on top of 13 priced upgrades would
mean too many decisions. The fix was to make the plan *replace* decisions: one choice instead of ~15.

**Changed** (`src/pages/lehichiropractic/pricing.astro`, `src/styles/proposals/lehi-chiropractic.css`):
- **Pricing section is now "Two ways to start"**: two cards from the `plans` array.
  - *Just the website*: $500 one time; hosting optional at $45/mo; list items quoted on request.
  - *Practice care plan* (Recommended, accent card): **$1,500/mo for three months, then $299/mo on its own**.
    First drafted as "Me on call" with feature bullets; Hunter felt it didn't sell to this audience, so it
    was rewritten around Dr. Miles's outcomes:
    - Headline (Hunter's line): "A website you never have to think about, that reassures patients and
      tells them exactly when they can walk in."
    - Framed as a chiropractic care plan (focused months, then maintenance), the structure he sells daily.
    - A dated roadmap instead of "we work through the list": Month 1 site + review texts, Month 2 Google/
      ChatGPT search + phone intake, Month 3 fliers/signage, then $299/mo. Every item is from `groups`.
    - Reassurance: "Text me a change and it's done. No logins, no tech calls."
    - Anchor line: the website plus every one-time item, bought separately, is about **$4,600–6,700**
      (counts logo refresh, not the overlapping brand overhaul; recompute if list prices change).
    - Dropped from the card: "busy months are agreed before the month starts." Still how Hunter should run
      it; it's a terms conversation, not a selling point. "Stop anytime after three months" was suggested
      but left out until Hunter decides he'd honor it.
  - "What's in the website" and "What I need from you" moved under the cards (shared by both options).
- **The upgrades menu is now "The list"**, with no prices shown. `price`/`unit` stay in the `groups` data
  as Hunter's quoting reference and the anchor's source. The old "Where I'd start" bundle was removed.
  Recommended tiles now read "Start here"; only Review booster has it (hosting is already in the plan).
- Hero line, meta description and next steps say "two ways to start" / "Pick an option" instead of upgrades.
- CSS: new `lcp-plan*` styles (subgrid, so rows line up across both cards); removed the unused
  `lcp-bundle*`, `lcp-price*` and `lcp-tile__price` rules. `styles.css` untouched, so no `?v=` bump.

**Internal only:** the build / grow / care tiers are how Hunter runs the account. The client sees one plan.

**Open:**
- $1,500 is a placeholder from the conversation; Hunter set the maintenance rate to $299/mo (was $350).
- Idea: once the adjustment price is known, a line like "$299 a month is about X adjustments."
- The care-plan card is much taller than the website card, leaving empty space in the left card on desktop.
- Social media ($50+/mo) and the AI tools section: in the plan or billed separately? Not decided.
- `src/pitches/lehichiropractic/concept.html` (line ~680) still says "a few optional upgrades". Don't
  hand-edit it; fix it in the concept's source outside this repo and re-sync.
- Committed on `main` (not pushed) and on `redesign/staging` (pushed for review on staging.paramore.design).

---

## 2026-10-21 (later) — Lehi proposal: two new upgrades (site editor, social media)

**Added** to `src/pages/lehichiropractic/pricing.astro` (same change on `main` and `redesign/staging`):
- **Edit the site yourself** — the CMS option: log in to change anything, add pages, or start a blog.
  **$400+ one time.** In "Keep it running", next to hosting. Named in plain words because "CMS" is jargon
  to the client.
- **Social media content manager** — "makes it easy to create, schedule, automate, and share to all your
  social accounts at once." **$50+/mo, ongoing.** Last tile in "Get found".

**Layout:** following the file's rule that `wide` is only for a tile that would sit alone in a row,
hosting lost `wide` (it now shares its row with the editor; it keeps the Recommended badge) and the
social tile is `wide` (fifth tile in Get found).

**Open:** neither new tile is in the starting bundle. The social tile has no "What's included" detail
yet; add one once the tool and scope are decided. No real CMS has been chosen or built yet; the price is
a starting point.

---

## 2026-10-21 — Lehi Chiropractic proposal: hosting raised to $45/mo

**What:** Hosting, domain & updates on `/lehichiropractic/pricing` went from $25/mo to **$45/mo** (Hunter's call).

**Changed:** `src/pages/lehichiropractic/pricing.astro`, in three places that must stay in sync:
the starting-bundle line item, the bundle's "then $45/mo" line, and the "Keep it running" tile.
The bundle total ($800–1,000) is one-time only and didn't change.

**Not deployed yet.** Live site = GitHub Pages from `main`. If the redesign on `redesign/staging` carries
its own copy of this page, update it there too.

---

## 2026-10-19 — UVU workshop handout page (`/uvu`) + printable PDFs

**What:** A handout page at `paramore.design/uvu` for Hunter's one-hour design business talk to UVU
students. The talk deck (a Claude Slides artifact, not in this repo:
https://claude.ai/artifact/JtL1LGJzjpL1FRPHkgdNN7) ends on a QR code pointing here.

**Added:**
- `src/pages/uvu.astro`: unlisted, `noindex`, on `Base`. Sections: two PDF download tiles, the big
  idea, pricing worksheet (6 questions), contract checklist (5 clauses), the "I can get it cheaper"
  script, "pick your one thing this week", four-book reading list, link lists, contact.
- `src/styles/workshops/uvu.css`: page CSS, prefix `uvu-`, imported (same pattern as the Lehi proposal).
- `scripts/handouts/`: `pricing-worksheet.html`, `contract-checklist.html`, shared `handout.css`, and
  `build.sh`, which prints them to `public/assets/handouts/uvu/*.pdf` with headless Chrome.
  **Edit the HTML and run `scripts/handouts/build.sh`; never edit the PDFs.** Both are one Letter page.

**Decisions:**
- Short root URL (`/uvu`) because it's typed or scanned from a projector, same idea as the pitch pages.
- PDFs are **light paper**, not the site's dark theme: they get printed and photocopied. Same fonts and accent.
- The worksheet questions and contract clauses exist twice (page arrays + PDF HTML). Comments in both
  say to change them together.
- Links were checked on 2026-10-19. AIGA links to aiga.org because the old Salt Lake chapter domain
  (saltlakecity.aiga.org) now redirects there.

**Connections / caveats:**
- **Not deployed yet.** Live site = GitHub Pages from `main`. The QR code 404s until this is pushed.
- The redesign on `redesign/staging` will replace `main` later. **Port `/uvu` into the redesign** before
  that merge or the QR code breaks. Files to carry over: the page, its CSS, and `public/assets/handouts/`.
- `styles.css` was not changed, so no `?v=` bump.

**Open:** whether the page should stay `noindex` (students may want to find it again by search).

---

## 2026-10-19 — Supabase egress warning (diagnosis only; no change in this repo)

Supabase warned that org "RankList" went over the free egress quota (5.5 GB). Despite the name, that org's single project (`vmsdzeckdiulmjcfnnvk`) is the **shared Paramore Platform backend** for about 12 apps. The overage came from the Paramore Real Estate site re-reading every photo record on each build. The fix landed in that repo (`hparamore/paramore-real-estate`, `src/lib/data.ts`); details are in `Claude/Projects/Paramore Real Estate/WORK_STATUS.md`. Nothing in this portfolio repo changed.

---

## 2026-10-19 — Language Design one-pager (Church Publishing Services application)

**What:** `~/Desktop/Resume/Hunter Paramore - Language Design.pdf`, one page, 380 KB.
Source `scratchpad/print/language-design-print.html` plus `japan-hero.jpg` (session scratchpad).
Cover-letter attachment for Job 378517, Language Designer, Publishing Services, hybrid in SLC,
closes 2026-10-30.

**Rewritten once, and the rewrite is the lesson.** The first build was generic design-systems
positioning (one master many versions, white-label scale, "I write the code", WCAG) with the Japan
artwork on top. Hunter pushed back on two grounds, both correct: it read AI-generated, and it was
marketing his whole resume instead of the one job being filled. The 2x2 card grid was the specific
visual tell. **Replaced with editorial label/body rows**, which also suits a publishing department.

**The page now argues exactly one thing:** he has spent years making designs survive other languages
and writing systems. Three rows, all language:
- *Mutual* — owned design integration for every language shipped, ten years as sole designer.
- *Nu Skin* — first design system for a worldwide business, stress tested against German for
  expansion, Japanese for compression, Hebrew for right-to-left, plus screen readers. This is the
  strongest single credential against the req's "good understanding of languages and writing systems."
- *Production* — self-managed string files, Ditto, POEditor. Covers the pipeline half of the job.
All three facts came from Hunter directly in this session; none were inferred.

**Typographic choice that is itself the argument:** Source Serif 4 and Source Sans 3, whose CJK
siblings are Source Han Serif and Source Han Sans, so the page is set in a family that extends into
Japanese, Korean and Chinese from one type design. Also a quiet nod to Adobe, whose tools the req
requires.

**Claim deliberately kept off the page:** the req's "write CSS and transforms" almost certainly means
XSLT in an XML publishing pipeline. Hunter writes CSS; XSLT is not established, so neither is claimed.

**Still unconfirmed:** whether the Japan artwork is his own design and whether it shipped (the page
carries a "Design: Hunter Paramore" credit and calls it launch creative). Also flagged for native
review: 「ようこそ日本へ！」reads as "Welcome to Japan," addressed to an arrival.

**Corrected 2026-10-19:** this entry originally recorded InDesign/Illustrator as a gap. Hunter
confirmed he is very proficient in both, so a short "Tools" row now names InDesign, Illustrator,
Figma and CSS. Kept to one line on purpose, so it reads as punctuation rather than competing with
the three substantive language rows. Still unconfirmed: whether he builds InDesign templates
specifically, and whether "transforms" in the req means XSLT and whether he writes it.

**Facts added later on 2026-10-19 (from Hunter):**
- Mutual shipped in exactly four languages: **English, Spanish, Portuguese and Japanese**. The page
  now names them instead of saying "every language Mutual shipped." Naming them also ties the row
  directly to the Japanese hero image above it.
- Nu Skin covered effectively every market language. Phrased on the page as "every language Nu Skin
  sells in," which is his claim rather than a number I could not verify.
- Hunter is very proficient in InDesign and Illustrator (earlier logged as a gap, now corrected).
- **Hero provenance:** the artwork is a slide graphic he created for the regional YSA event in Japan
  where Mutual's arrival in the country was first announced, in Japanese. The caption now says so.
  This detail is unusually valuable for this employer, since the reviewer will know what a regional
  YSA event is.

**Layout note:** the caption grew from a one-line flex row to a descriptive block, which pushed the
page to two. Recovered by trimming 8% off the bottom of the hero (only the already-cut legs of the
background M) rather than by squeezing type. Label column widened to 1.66in to stop "2021" orphaning.

**Page rebuilt 2026-10-19** around Hunter's real language-design record instead of generic
design-systems positioning. He supplied: design integration across every Mutual language version;
localization run through self-managed strings, Ditto and POEditor; and the Nu Skin design system
stress tested against German for expansion, Japanese for compression, Hebrew for right-to-left,
plus screen readers. The 2x2 card grid became an editorial label/body row list, at his note that
the grid read as AI-generated. Cut as off-target for this req: the Ark white-label block and the
"I write the code" block.

## 2026-10-19 — Value-first pass on the canvas ("teach people how to value working with me")

Hunter's marketing lens: marketing is teaching people how to value the product. Applied to the site so
visitors learn the yardstick (money, time, people), not just the credentials. Canvas only (v54); staging
still shows the Oct 12 version until the next push.

- **Home hero:** leads with the problem ("Most products lose quality in the handoff from design to code. I
  don't hand off."), then two doors in the first screen: *Hiring a design engineer?* → case studies,
  *Running a business?* → For Business. Email/Résumé became small links.
- **New "What it's worth" section on Home** (after Selected Work): three outcome rows in client terms.
  Mutual: Boosts, a revenue line from zero. Utah Valley Bride: the hire Carys didn't need to make, plus the
  ~$150/mo WordPress setup retired. Tree Service: four tools retired, Versabit $50/mo, Samsara $35/mo per truck.
  The About line "AI makes building fast. Thirteen years of design is what makes it worth using." moved here.
- **Every case study's TL;DR gained a 4th cell, "What it was worth"** (`.pd-tldr > .is-impact`).
- **Mutual: new Boosts section** (#boosts) with two decisions (guarantee the outcome; measure against each
  account's own baseline) and the existing Boost / Free Boost screens.
- **For Business: subscription audit calculator** (#audit). Visitors list their monthly tools and see monthly,
  yearly and 2-year totals. No price from Hunter (his call: don't show pricing). Interactive in the canvas
  via DC state; **the Astro port needs a vanilla-JS version** (add to `scripts/claude-design/port_dynamic.py`).
  Also: UVB and Tree Service cards gained "What it was worth" lines; Hunter's `width: 1035px` became `max-width`.
- **Work Lab** reframed: "Each of these is a full product cycle, run alone… That's the job I'd do for you."

**Facts used, from Hunter on 2026-10-19:** UVB was not "25 tools" (corrected in the Utah Bridal CLAUDE.md
too). We moved her site off a WordPress setup costing ~$150/mo. The portal lets Carys and her assistants
reach people faster with less organizing. She'd considered hiring another assistant; when one left, she
didn't replace her and now runs it with one assistant. Pricing for builds stays off the site.

**Resolved later the same day (canvas v56), per Hunter:**
- Tree Service: Hunter is comfortable stating Samsara was retired ("we built it in order to save on that").
  Total uses the 7 trucks in the Brandon Tree Project notes (3 bucket, 2 chip, 2 pickups): Versabit $50 +
  Samsara $35 × 7 = **~$295/mo, ~$3,500/yr**. Home row headline is now "About $3,500 a year, back."
- Utah Valley Bride staffing detail: Hunter's OK ("you can count it"); pending tag removed from those lines.
  **The quote itself still carries `[Pending Carys’s OK to quote]`.**
- Boosts: "a 7–10% increase I believe, in a new area" → written as "grew revenue roughly 7–10%"; added a
  stats row (7–10% / ~10x views / 4x likes) to the Mutual Boosts section.

**Still open:** `[Draft]` lines on the two Boosts decisions and the research focus; Mutual Design System
"What it was worth" is a `[Draft]`; the For Business calculator needs a vanilla-JS port before staging.

## 2026-10-14 — Leave-behind one-pager for the UT SMB Summit & Expo

**What:** Built a single-page client-facing handout, `~/Desktop/Resume/Hunter Paramore - What I Can Help With.pdf`,
for the 2nd Annual Utah Small Business Summit & Expo (Mountain America Expo Center, Sandy).
Source: `scratchpad/print/handout-print.html` (session scratchpad, not in the repo).

**Why it is not a resume.** The event audience is small-business owners, operators, advisors and
service providers, roughly 1,500 attendees and 150+ Utah businesses. Almost nobody there is a hiring
manager for a senior product design role, so the handout is pitched at Paramore.Design client work:
what Hunter can build for a business, with proof. The tailored resumes stay in the bag for the
exception case.

**Design decisions:**
- Site brand fonts (Bebas Neue + Space Grotesk) and the `#FF6B00` accent rather than the IBM Plex
  resume system, so the handout and paramore.design read as one thing.
- Wordmark uses the same drawn-dot trick as `public/resume.html`: the page shows "Hunter.Paramore"
  while the text layer and any copy-paste still say "Hunter Paramore".
- Two-column item grid. This is a print brand piece, not an ATS document, so the single-column
  constraint that governs the resumes does not apply here.
- White paper with orange hairlines and one tinted footer block, chosen so a home inkjet can run
  a stack of these without soaking the page.
- QR to https://paramore.design in the footer, generated with `segno` (version 2, ECC M, 4-module
  quiet zone). Verified by rendering the PDF at 300dpi and comparing all 625 modules against the
  encoded matrix: exact match.

**Content sourcing.** Every claim reuses facts already vetted across the resume variants. The
unverified MAU figure and the ~$5M revenue figure are both still excluded. "Multi-million-dollar
business" is used, which was already cleared for the Product Engineer variant.

**Also:** copied the canonical general resume to `~/Desktop/Resume/Hunter Paramore - Resume (general).pdf`
so the whole print run lives in one folder.

**Note for next session:** the scratchpad `print/` folder was cleaned overnight and lost `resume.css`,
which all six tailored print variants link to. It was restored from the Claude Design canvas
(artifact `Tgw7ae5jSvyFozdJN5uZS1`, file `project/resume.css`). If a variant ever renders unstyled,
that is the cause and that is the fix.

## 2026-10-13 (evening) — Taxwell Senior Product Designer variant

Tax software company. Nominally a Senior Product Designer req, but **roughly half the
posting is AI fluency**, assessed across four named dimensions (Mindset, Strategy,
Building, Accountability) with asks like "show examples of redesigning how design work
gets done" and "experience unlocking designers to ship code in production."

**Deliverable: `~/Desktop/Resume/Hunter Paramore - Taxwell.pdf`** — 2 pages, 161 KB.
Source `scratchpad/print/taxwell-print.html`. Seventh variant.

### The structural departure
**This is the only variant with a dedicated "AI Practice" section placed above
Experience.** Normally that would be a mistake; here the posting screens on it harder
than on design craft, so burying it in a skills row would miss their primary filter. Six
bullets map to their four dimensions without naming them robotically: changing the
process rather than the tools, standards outside the model (the sixteen-rule build gate),
agent-consumable design systems, human-in-the-loop guardrails, **what he tried and
abandoned**, and teaching others.

The "abandoned" bullet cites his published post *It's Easy to Have AI Build Things That
Look Finished* and ties it to the generated code that invented its own data format. The
posting explicitly asks for "a clear story of how your AI practice has evolved, what
you've tried and abandoned" — a public artifact answers that better than a claim.

### The quiet connection
**Tax filing is the long-form abandonment problem.** The Mutual onboarding bullet is
reframed as "fixed a long form people wouldn't finish," which is literally their product.

### Keyword sweep caught three real gaps
First build had **zero** hits for *trust*, *stakeholder* and *storytelling*, despite the
posting having an entire "Communication & Storytelling" section and a responsible-AI
emphasis on user trust. Added: a trust clause to the guardrails bullet, a Mutual bullet
about persuading people who could say no, the Nu Skin migration reframed as a stakeholder
and change-management problem, and a Communication skills row. Also confirmed *portfolio*
appears, since the posting requires a portfolio link on the resume — it leads the contact
line here rather than sitting at the end.

Page balance 40/44.

## 2026-10-13 (later still) — 9amHealth Senior Product Designer variant

Hunter found the role he actually wanted on the same site: **Senior Product Designer**,
member app for chronic condition care (diabetes, hypertension, obesity), reporting to a
Head of Design, Eastern Time hours. This replaces the Product Engineer stretch as the
real application; that file stays as a base for future AI-engineering roles.

**Deliverable: `~/Desktop/Resume/Hunter Paramore - 9amHealth.pdf`** — 2 pages, 144 KB.
Source `scratchpad/print/9am-print.html`. Sixth variant in that folder.

### What this one leads with, and why
The posting screens on research-into-shipped-outcomes with numbers, behavior-change
judgment, prototyping in code with Cursor or Claude, accessibility, and awareness that
member-facing decisions create Care Team work. So:

- **Mutual leads**, not Paramore.Design, because the onboarding story is the exact shape
  they asked for: ambiguous problem, in-person research, two competing concepts tested,
  shipped, measured (97% / ~80%).
- **The Boosts story is reframed around behavior design**, specifically *not punishing
  people*: guarantee, refund, free second attempt, complaints near zero. The posting
  warns about members vulnerable to disordered eating and asks for progress "without
  pressure or shame", so a paid feature designed not to make failure feel like a loss is
  the closest honest analogue he owns.
- **The Tree Service is reframed as two-sided operations** — crew in the truck plus the
  office reconciling records, where every field decision changed back-office work. That
  maps to "a message your Care Team button has a queue behind it".
- **Checkin surfaces as low-pressure presence design**, explicitly no streaks or guilt
  mechanics, which is the behaviour-change philosophy they describe.
- Stotion's **healthcare portals and clinical dashboards** are bolded; it is his only
  healthcare-adjacent work.

### Caught my own error mid-build
The first draft summary said "a consumer app used by **hundreds of thousands of people**."
**That is the unverified figure excluded from every other variant all session** — Hunter
says it verbally but no file supports it. Replaced with the published claims (#1 LDS
dating app, 40,000+ marriages). Verified zero occurrences after rebuild. Worth noting how
easily it slipped back in while writing fast.

Also added "behavior-change design" to the Practice row; the concept was throughout but
the posting's own words appeared nowhere, which a keyword screen would miss.

### Flag for Hunter
**Eastern Time hours.** He is Mountain, so that is a 7am start, every day, permanently.

## 2026-10-13 (later) — Product Engineer variant for 9amHealth (a real stretch, built honestly)

**This one is not a design role.** 9amHealth is hiring a **Senior Product Engineer**:
7+ years as a Software Engineer, with **AWS, Java and TypeScript** named as required
stack, LLMs in production, backend-leaning system design, regulated healthcare.

**Told Hunter plainly where the gap is before building:** he has no evidence for Java or
AWS anywhere, and "7+ years as a Software Engineer" is not a claim he can defend. A
technical screen surfaces that immediately. He asked for the resume anyway, which is his
call, so it was built honestly rather than padded.

**Deliverable: `~/Desktop/Resume/Hunter Paramore - Product Engineer.pdf`** — 2 pages,
137 KB. Source `scratchpad/print/product-engineer-print.html`. Fifth variant in that
folder.

### What this version claims, and what it refuses to
Positioned as a **product engineer who came from design**, which is the honest shape.
Verified after rendering: **zero occurrences of Java, AWS, Kubernetes or Docker** (the
only "Java" hit is inside "JavaScript"). Nothing in the stack section is aspirational.

The engineering evidence is real but modest, so it is stated concretely rather than
inflated: Supabase Postgres with row-level security and migrations, server-side schedule
computation, an LLM receipt-parsing pipeline with a human review gate, a daily send-limit
guard that totals real sends from an event ledger before calling the provider, dry-run
mode, server actions returning errors instead of throwing in production, and the Checkin
Firestore protocol rewrite (nested-array rejection causing a silent hang, plus a watchdog
for stranded state). That last one is the strongest systems story he owns.

Their "What We Care About (Beyond the Resume)" section is where he genuinely wins —
shipping and iterating, not waiting for specs, AI as an abstraction layer — so a
"Practice" row carries those in his own words.

**Odds are low and he knows it.** The value of this variant is mostly that it exists as a
reusable base if an AI-engineering or forward-deployed-engineer role comes up where the
required stack actually matches.

## 2026-10-13 — Design Systems Lead variant (workforce platform, likely Rippling)

New posting: **Product Design Lead, Design Systems**, Staff/Principal IC, $200-280k base,
remote-friendly US. Workforce software company, 40+ products across HR/IT/finance, ~18
dedicated engineers. The description matches Rippling closely.

**Deliverable: `~/Desktop/Resume/Hunter Paramore - Design Systems Lead.pdf`** — 2 pages,
146 KB, vector. Source `scratchpad/print/design-systems-print.html`, sharing `resume.css`
with the other print variants. Fourth positioning now in that folder: Design Engineer,
Product Lead, ServiceNow (mobile), and this one.

### Why this is the best-matched role so far
The posting asks for "AI-driven systems that define, measure and check design quality
against shared standards" and "code-based checks." **That is literally his sixteen-rule
art-direction enforcement script**, which has been a minor bullet everywhere else. Here
it is the lead bullet of the lead job, reframed as a machine-readable contract that fails
the build on drift.

**The B2B work comes back in.** For Aside it was a red flag to be minimised; this role
wants "complex B2B platforms" and "dense product experiences," so Tree Service, the
submissions portal and GolfSheds dashboards are now assets. Same with Stotion's
healthcare dashboards. Worth remembering: the client work is a liability or an asset
depending entirely on the posting.

Named tools matter here — the posting lists Cursor, Claude Code and Codex by name, so all
three appear in a dedicated **AI Tooling** skills row rather than being folded into a
general AI line.

### Two checks done after rendering
- Keyword sweep against the posting: interaction patterns, semantic tokens, Cursor,
  Claude Code, WCAG, agents and dashboards all present. **"Mobile" came back zero** on
  the first build even though the posting names "the growing mobile design system" — the
  copy said "native iOS, Android and adaptive web" but never the word. Added in three
  places.
- Page balance 42/33, so no near-empty second page.

### Also fixed here
**The date-overlap question** flagged in Brent's letter (the one legitimate point in it):
Ark now reads `2023 – 2026, alongside Mutual`, which answers the concurrency question
without a sentence of explanation.

## 2026-10-12 (later) — Shortened the screening answers; AI-detector pass on the resume

Someone running Hunter's resume through an AI detector prompted this. **Told him plainly
what those tools measure**: predictability and uniform rhythm, not authorship. Polished
human writing gets flagged routinely, OpenAI retired its own classifier for poor accuracy,
and a resume is the worst possible input because parallel verb-led bullets are the genre.
No score can be promised. What helps is also just better writing.

### Changes to the ServiceNow resume
Four consecutive bullets in the Mutual entry opened with a bold verb phrase — the single
most uniform pattern in the file. Cut to two bold lead-ins, openings varied ("Ten years
as the only designer...", "Owned the reusable patterns...", "Worked in the repo...",
"Weekly user research..."), sentence lengths made deliberately uneven, and the summary
broken out of one long block.

**No facts were softened to do it.** Verified after rebuild: 97%, 80%, three brands and
six themes, Liquid Glass, sixteen rules, top 5, 300k all still present. 2 pages, 143 KB.

### The real mitigation, told to Hunter
His own specifics are the strongest signal of human authorship — Liquid Glass, Jetpack
Compose, the waffle place, sixteen rules. Generic polish reads as machine; odd concrete
detail does not. He was also told to retype the screening answers in his own words rather
than paste them, which doubles as protection against prompt-injection traps like the
DuckDuckGo form.

### Gotcha for future edits of these print files
`servicenow-print.html` uses a **literal ’ apostrophe**, not `&rsquo;`. A replacement
string assuming the entity will silently fail to match. Two edits were lost to this in one
pass and had to be reapplied; match on a short unique marker and splice the surrounding
`<li>` instead.

## 2026-10-12 — ServiceNow variant + screening answers

Recruiter Brent Orsuga (Pinnacle Growth Advisors) pitched **Sr. Staff Product Designer,
Mobile Experience Strategy & Systems** at ServiceNow, Santa Clara, $190,900-$334,100.

**Verified before doing the work:** the req is real and live on careers.servicenow.com
with that exact title and range. Brent is a real recruiter (founder, featured on a
Crelate recruiting podcast). **But his firm's own tagline says logistics and supply
chain**, and the email says "a prospective opportunity," which reads like he found a
public posting and is sourcing to submit for a fee. Hunter was told to apply direct and
to ask whether Pinnacle is an approved ServiceNow vendor and whether he has already been
submitted — agency ownership can block a direct application. He chose to proceed.

**Deliverable: `~/Desktop/Resume/Hunter Paramore - ServiceNow.pdf`** — 2 pages, 146 KB,
vector. Source `scratchpad/print/servicenow-print.html`, sharing `resume.css` with the
other print variants.

### How this variant differs
Positioned as **Mobile Experience & Design Systems, senior IC** rather than design
engineer or product lead. Leads on the three things the posting screens for: mobile
direction across native iOS/Android plus adaptive, a design system that scaled across
brands and themes with accessibility enforced in-system, and AI used with standards kept
outside the model. Nu Skin is framed as **enterprise** (first Figma system at a
multinational, DevOps partnership) and Stotion keeps the healthcare portals and
dashboards line, both of which matter for an enterprise software company. "Influence
without formal authority" is stated explicitly because the posting asks for it.

The Ark entry **keeps the failure**: retrofitting multi-brand meant every change made
twice and systems that drifted. A senior IC role screening for systems judgment reads
that as evidence, not as a weakness.

### Two layout fixes during the build
- **Experience was briefly non-chronological** (Mutual first, current role third) because
  Mutual is the relevant story. Reordered to reverse-chronological: an enterprise screener
  reads the other order as an error, and the summary already front-loads mobile.
- The forced `break-before: page` on Selected Work left **page 2 with 11 lines**. Removed;
  content now flows 40/35 across two pages with sections still kept whole.

## 2026-10-09 (final) — Fixed the print margins; Selected Work onward starts page 2

Hunter spotted two problems with the vector PDF, both caused by my print wrapper.

**1. Page 2 printed flush to the paper edge.** I had set `@page { margin: 0 }` and put
the margin on `padding` on a single tall `.sheet` spanning both pages. **Padding applies
only at an element's start and end, never at a page break**, so page 2 had no top margin.
Fixed by moving margins to `@page { size: Letter; margin: 0.55in 0.58in; }` and zeroing
the `.sheet` padding. Worth remembering for any multi-page print build.

**2. The PDF was denser than the artboard he designed.** The one-page-fit overrides from
earlier (`--leading: 1.31`, `--size-body: 11.5px`, `--gap-section: 12px`) were still in
the wrapper, well below the canvas values (1.42 / 12px / 20px). **All spacing overrides
removed** — the print now renders the canvas tokens unmodified, so the PDF matches what
he sees on the artboard.

**Page break is now deliberate**, per his request: `.r-section--newpage` with
`break-before: page` on Selected Work. Page 1 is header, summary and Experience; page 2
is Selected Work, Skills, How I Work, Education and the footer.

Also gone: the `min-height: 21.2in` footer-pinning hack and its tuned constant. It only
existed to reach the bottom of page 2 and it was what forced the zero page margin in the
first place. **The footer now follows the content** rather than sitting on the bottom
edge — flagged to Hunter, since he asked for bottom-pinned earlier. Pinning it under real
page margins needs `position: fixed`, which repeats it on every page.

Current: 2 pages, 132 KB, vector.

## 2026-10-09 (later still) — Design Engineer: vector PDF, merged sections, print rules

Hunter exported the Design Engineer artboard from the canvas and got **1.36 MB**.
Diagnosed: a canvas export **rasterizes** — each page is a 2448x3168 JPEG at 288 dpi and
the only font is "Glyphless", an invisible text layer over the image. It still extracts
for an ATS, but it is a picture of a resume. Re-rendered from source instead:
**147 KB, real vector text, two pages.**

His canvas export is preserved as
`~/Desktop/Hunter Paramore - Design Engineer (canvas export).pdf`; the vector build took
the plain name.

### Duplication he had not noticed
He pasted the Product Lead's How I Work block into the Design Engineer artboard, which
already had a Skills block. That double-listed **Design, AI and Education**. Merged
rather than stacked: How I Work now keeps only the rows Skills does not cover (Product
ownership, plus an Approach line), Education moved out of Skills into its own section,
and the footer came along.

### Print rules added (his asks)
- `.r-section { break-inside: avoid }` so a section is never split across the page
  break. **Experience is opted out** via `.r-section--long`: it is taller than a page, so
  forcing it whole would push the entire block to page 2. Its `.r-entry` children already
  avoid breaking, which is the behaviour that actually matters there.
- Footer pinned to the bottom of the last page: `.sheet` is a flex column and `.r-foot`
  takes `margin-top: auto`.
- **The sheet height is a tuned constant: `min-height: 21.2in`.** The flex column has to
  span both sheets for the auto margin to reach the bottom of page 2, but 22in (two
  letter pages) tipped the footer onto a third page. Tested 21.9 / 21.8 / 21.6 (all 3
  pages) and 21.2 / 21.0 / 20.8 (all 2); 21.2 is the tallest that holds, so the footer
  sits as low as the page allows. **If content length changes, retune this number.**

### Open
Page 2 is roughly 80% empty — only How I Work and Education sit above the footer. Not
raised with him yet. Options are moving Skills across for balance, or cutting back to one
page. The one-page version is what existed before he added How I Work.

## 2026-10-09 (later) — Design Engineer exported to PDF from the canvas source

`~/Desktop/Hunter Paramore - Design Engineer.pdf` — one letter page, built from the
canvas artboard rather than from the older Desktop variant, so it carries the IBM Plex
styling Hunter is looking at.

**How, since a `.dc.html` cannot be printed directly** (it needs `support.js`, which the
artifact type serves and is not on disk): a print wrapper at
`scratchpad/print/design-engineer-print.html` lifts the `<div class="sheet">` out of the
`<x-dc>` wrapper, links a copy of `project/resume.css`, and adds a **print-only**
`:root` override block. The canvas tokens are untouched — the override lives in the
wrapper, so the artboard keeps its own spacing.

### Two things caught in the process
- **`overflow: hidden` on a fixed-height `.sheet` silently ate the Education row.** The
  PDF reported one page and looked fine; the content was simply gone. Never clip to fit.
  Replaced with `min-height` plus tightened spacing, then verified every section by
  grepping the text layer for EXPERIENCE, SELECTED WORK, SKILLS, BYU-Idaho, Checkin,
  Stotion and Nu Skin.
- **IBM Plex Sans embeds as Type 3** in Chrome's print output (Plex Mono comes through as
  CID TrueType). Type 3 is the format that wrecked the old Figma export's text layer, so
  extraction was tested: it reads cleanly, ToUnicode maps are present, name and contact
  parse correctly. Acceptable, but **re-test extraction after any font change here.**

## 2026-10-12 (evening) — Redesign live on staging.paramore.design

**https://staging.paramore.design** now serves the full redesign. paramore.design is unchanged.

- **Branch `redesign/staging`**, in a separate worktree at `~/Documents/ParamoreDesign-staging`
  (cut from origin/main, so Hunter's uncommitted résumé edits here are untouched). Commits `472a0cf`,
  `b8df674`, pushed. GitHub Pages only deploys `main`, so the branch can't reach the live site.
- **Port:** every canvas page now runs through the new `src/layouts/BaseV2.astro` and `public/css/v2.css`.
  The old `Base.astro` and `styles.css` are untouched, so `/lehichiropractic`, `/paramorerealestate`
  and `/super-com` render as before. Home's pinned project panel and Mutual's gallery toggle were
  rebuilt as plain scripts with data in `src/data/`. Converter kept at `scripts/claude-design/` for re-syncs.
- **Hosting:** Vercel project `paramore-design-staging`, CLI-deployed (not git-connected). Cloudflare A
  record `staging` → 76.76.21.21, DNS only. `X-Robots-Tag: noindex` via `vercel.json`.
- **Verified in a browser:** build passes (21 pages); every image and internal link on the redesigned
  pages resolves; Home's panel swaps projects on scroll; Mutual's toggle goes 9 → 68; no console errors;
  all 18 pages fit at 375px. HTTPS 200 + noindex confirmed on the staging domain.
- **Bug found and fixed (canvas + site):** placeholders with an aspect ratio kept a 240px min-height,
  pushing 5 pages wider than a phone.
- **Hunter's canvas edits came through,** including the For Business header changes. His fixed
  `width: 1035px` on the "What I Do" paragraph was ported as `max-width` so it fits phones.

**Not fixed (pre-existing, not part of this work):** `/paramorerealestate` listing pages link 31 flyer
PDFs under `/paramorerealestate/flyers/` that don't exist.

**Before merging to main:** fill every `[bracket]`, get Carys's OK on her quote, add the LinkedIn URL,
and update `DESIGN.md` + CLAUDE.md conventions (they still say dark theme / Bebas Neue).

## 2026-10-12 (later) — Utah Valley Bride testimonial added to the canvas

Carys (owner, Utah Valley Bride) said of the submissions portal Hunter built: "the submission thing
right now is just like making our lives so much better I'm so so grateful for you" (voice message,
auto-transcribed). Lightly cleaned for print to: “The submission thing right now is just making our
lives so much better. I’m so, so grateful.”

- New `.pd-testimonial` block in `site.css`. Quote placed on **Home** (proof section) and **For
  Business** (under a new Utah Valley Bride recent-build card, which has a screenshot placeholder:
  blur names and wedding photos, it's real client data).
- "Utah Valley Bride" added to the client strips on Home and For Business.
- **Tagged `[Pending Carys’s OK to quote]`**, so per the sync-doc rule it can't ship until Hunter has
  her permission and her approval of the cleaned wording.
- Case-study candidate: real client, live at portal.utahvalleybride.com, 663 submissions, Next.js /
  Supabase / Resend / Vercel. Facts from `~/Documents/Claude/Projects/Utah Bridal/CLAUDE.md`.

## 2026-10-12 — Portfolio-structure pass (recruiter decision-tool framing)

Hunter shared superhive.co's "UX design portfolio projects: the structure recruiters want" and asked
to apply all of it. Canvas only; the live site and `src/` are untouched.

**Changed on the canvas (https://claude.ai/artifact/B1kpy6E6J9gUoq5d3jQ7VU):**
- **Home:** role stated in the first screen ("Design engineer for consumer apps and design
  systems. I design the product, then I ship the code."), intro cut to two lines, Email + Résumé
  buttons in the hero, stats and availability moved below the work so projects land above the
  fold. Selected work cut from 7 to 4: Mutual, Mutual Design System, Tree Service, SPNKr.
- **Work:** split into **Case studies** (5) and **Lab** (6 side builds: Checkin, Screenshot
  Maker, Keeper, Kill The Fish, Paramore Real Estate, Game UI Kits). Article: 3–5 defensible cases
  beat 11 uneven ones; the lab keeps the design-engineer breadth without diluting.
- **New case study: Mutual Design System** (`CaseMutualDS`), built from facts on the live explorer
  and the About page. Previously the strongest design-engineer project had no write-up.
- **Mutual, Tree Service, Tava, SPNKr** rebuilt on a spine: TL;DR → role & boundaries → decisions
  (options / why / trade-off) → outcome → looking back. Mutual's 68-shot gallery now shows a
  curated 9 with a "show all" toggle. Tree Service: Hunter's own quote moved out of the
  testimonials and into the collaboration line. Tava: a "What I'd measure" block, explicitly
  labeled as not measured; its 4 videos now load and play only on screen (~5MB saved on load).
- **System:** five new blocks in `site.css` (`.pd-tldr`, `.pd-owners`, `.pd-decision`,
  `.pd-lookback`, `.pd-lab`), added to the Block Library and the Case Template, which now marks the
  required spine. Canvas rows reorganized: Case studies / Lab / Writing.
- Next-project loop: Mutual → Mutual DS → Tree Service → Tava → SPNKr → Mutual.

**Placeholders Hunter must fill before any push:** `[brackets]` for facts only he knows (who
else owned what, trade-offs, "what I'd do differently" on all five cases). `[Draft: …]` marks
Claude's inferences awaiting his confirmation (a few trade-offs on Mutual, Tava, SPNKr). Rule
added to the sync doc: a page containing `[` doesn't ship.

**Deliberately not changed:** Mutual's "we took over a local waffle place" stays "we", because the
original already says "My part was testing two onboarding flows", which is accurate ownership.
Unverified claims (40k+, #1, "9 apps") are still flagged, not removed.

## 2026-10-09 — Whole site rebuilt as an editable Claude Design canvas

Hunter asked for the live site rebuilt in Claude Design in the style of his older Claude Design
export (`~/Documents/Claude/Projects/Paramore Design/New Website/Paramore homepage redesign.zip`),
with templates split out, every page visible at once, and a "push it" path back to the live site.
Positioning follows the resume thread: **design engineer**.

**Canvas: https://claude.ai/artifact/B1kpy6E6J9gUoq5d3jQ7VU**, private until shared. 39 artboards in four rows:
core pages (Home, Work, About, Blog, For Business), 10 case studies, 2 blog posts, and
templates/system. Every page has a desktop artboard plus a 390px phone artboard beside it.

**Nothing in `src/` or `public/` changed.** The live site is untouched. New repo files are only
`docs/claude-design-sync.md` (page → source map and the "push it" procedure) and
`docs/claude-design-assets.json` (125 uploaded image/video ids → their `public/` paths).

### How it's structured, and why
- **`project/site.css` is the template layer.** Tokens from the export's Modernist system
  plus `pd-*` block classes (hero, meta strip, stats cells, text section, split, pair, gallery,
  quote, list, poster, next project). Change a block there and every page follows.
- **Pages hold literal copy**, so Hunter can retype in place and make one-off edits without
  touching other pages. Data-driven only where a list is genuinely data (Home's pinned
  selected-work panel; the Mutual 68-shot gallery).
- **Nav and footer are shared components** (`<dc-import>`), edited once.
- **Phone artboards mirror the desktop page live** via `<dc-import>` at 390px; edit desktop only.
- `CaseTemplate` (blank, standard block order), `BlockLibrary` (every block, labeled with its
  classes) and `StyleGuide` (live token specimen) sit in the system row.

### Decisions
- **Adopted the export's look** (light #f3f2f2 ground, red #ec3013, Archivo, 0 radius, 2px
  rules). This contradicts the repo's "dark theme only" convention; the first push is a
  migration that must update `styles.css`, `DESIGN.md` and `CLAUDE.md` together.
- Added `--color-accent-ink` (#ae1800): the export's red fails 4.5:1 for small text, so
  small red labels use the deeper step.
- **Dropped the export's invented stats** ("#1 Best grandparent", "-5 shoeboxes", "5000+ words",
  "24h locked" vs. 48h in the copy, etc.). Every number on the canvas already appears on the live
  site or résumé.
- Home features 7 projects (Mutual, Mutual DS, Tree Service, SPNKr, Tava, Checkin, Game UI);
  Work lists all 11 non-draft ones. Magnet and Tain stay drafts but have pages.
- Home and About now say "design engineer, design systems, or senior product design" where the
  live site says senior/staff product design.
- Live-site bugs fixed on the canvas only: Mutual gallery captions (".webp" leaking into every
  title), Tree Service quote cites starting with ", ", decorative numbering removed, a
  duplicate H2 in the Fable post renamed "What Fable skipped", em dashes in body copy swapped for
  colons/commas per Hunter's preference.
- Tava's iframes (Whimsical board, prototype) became link-out cards; the canvas disallows
  iframes. Videos were uploaded and loop inline.

### Open questions for Hunter
1. Light Modernist vs. the current dark/orange: confirm the switch before the first push.
2. Archivo-only (export) vs. bringing back Bebas Neue for display.
3. LinkedIn links still point to bare `linkedin.com`; need the profile URL.
4. Missing assets, marked as placeholders on the canvas: About headshot; Tree Service maintenance
   screenshot; Real Estate "before" brand + website shot; Game UI kit screens (the
   `/assets/projects/gameui/` folder doesn't exist); Keeper / Kill The Fish / Magnet screens;
   Tain wordmark; a visual for the Fable post.
5. Unverified claims still on the site: 40k+ marriages, #1 LDS app, "9 apps", 300k views /
   17k downloads, 97% / ~80%, Tree Service dollar figures, customer quotes (permission?).
6. Tenure: "13 years" vs. "12+ years" in places (canvas uses 13 throughout).
7. Copy voice flags (not changed): "No bloat. No retainers…" cadence on For Business; "like
   crack" in the Fable post for a hiring audience.

### Not verified
The canvas was published but not opened in a browser (the Design type asks not to render
without the user's OK). Artboard heights are estimates; the phone-mirror approach is untested.

## 2026-10-09 — Resume canvas in Claude Design

Hunter invoked `/design` himself (it cannot be model-invoked) and asked for the two
resume variants on a canvas with an editable style sheet beside them.

**Canvas: https://claude.ai/artifact/Tgw7ae5jSvyFozdJN5uZS1** — private until he shares
it. Three artboards: a Style Sheet panel (560x1056), Design Engineer (816x1056, one
letter page), Product Lead (816x2112, two pages). Both resumes set `print: "flow"`,
`paper: "letter"` so PDF export paginates.

**The cascade is real, not a mock-up of one.** Both resume artboards link
`project/resume.css` relatively, so one file holds every token and editing it restyles
both. The Style Sheet artboard is a live specimen of that file, not a second copy of the
values.

- Source of truth lives in the canvas now; the earlier `~/Desktop/Resume Variants/`
  folder is the print-ready pair and still builds via `build.command`. **Two copies of
  the same content exist — if one changes, change the other.**
- Type moved off the Helvetica stack to **IBM Plex Sans + IBM Plex Mono** (mono for
  labels, dates, section headings). Deliberate: neutral enough for recruiters, and it
  avoids the Inter/Roboto/Arial tells.
- **Gotcha:** font *families* are in `resume.css`, but each artboard loads them with its
  own Google Fonts `<link>` in `<helmet>`. Swapping to a serif means editing both places.

### Design-hook findings, both classified false positive
- `em-dash-overuse` on the Style Sheet board: 21 of the 23 hits were CSS custom property
  names (`--size-name`, `--font-body`), which are that artboard's literal subject. The
  two real prose dashes were replaced with colons, matching Hunter's stated no-em-dash
  preference.
- `single-font` on both resumes: they use two families, declared in the linked
  stylesheet, which a single-file scan cannot see. Artifact of the shared-CSS
  architecture, not a design defect.

### Open
Viewer state showed `dirty: true, edits: 2` when he confirmed — he has unsaved editor
changes. **Re-read the canvas files before the next edit**, or a publish will be refused.

## 2026-10-08 (later still) — Condensed both variants; Design Engineer is now one page

Page 2 had been only a third full on both, which is the worst outcome. Condensed by
cutting content, not by shrinking type.

- **`design-engineer.pdf` is now ONE page.** Selected Work collapsed from three entries
  to one line, Education folded into Skills as a row, and the release-train and
  agent-consumption bullets merged into neighbours. The **footer was removed from this
  file only** — on a one-pager it just repeats the header, and it was the last thing
  forcing a second page.
- **`product-lead.pdf` stays two pages** (page 2 now ~13 lines). The metrics are the
  point of that variant, so cutting them to save a page would defeat it.
- **Spacing tightened in `resume-tokens.css`**, which is exactly what the shared
  stylesheet is for: leading 1.42 → 1.36, section gap 13 → 10px, entry gap 9 → 7px,
  bullet gap 3 → 2px, page margins and footer spacing trimmed. One edit, both documents.

**Open question raised by Hunter, not yet answered:** whether a sidebar layout is viable.
Relevant evidence already in this repo — two-column layouts have broken PDF text
extraction for him twice (the skills tail, then the project tags), so any sidebar version
must be verified with `pdftotext` before it is used for an ATS application.

## 2026-10-08 (later) — Two new resume tracks, plain template, shared stylesheet

After a conversation with Michael (former Mutual coworker), Hunter asked whether aiming
only at Sr/Staff **design** roles is leaving value on the table, given he owns products
end to end. Assessed his record and built two repositioned variants.

**Files live at `~/Desktop/Resume Variants/` — NOT in this repo.** `resume-tokens.css`
(every visual decision, ~21 custom properties), `design-engineer.html`,
`product-lead.html`, both PDFs, and `build.command` to rebuild after editing the CSS.
The two HTML files carry content only; the stylesheet genuinely cascades into both.
Deliberately generic look — no Bebas, no orange, black on white — per his request to
start plain and redesign later.

### The assessment behind the two tracks
**Design Engineer / Design Technologist** was the top recommendation and was not on his
radar. He already is one, and the title is far less saturated than Senior Product
Designer, which is the bottleneck he is hitting.

**Product Lead** is supported by evidence his resume never surfaced: he launched a second
product line (Ark), **created a revenue line from zero** (Boosts — root-cause research,
experiments against per-account baselines, a guaranteed outcome of ~10x views and 4x
likes, with a refund and a free second attempt), and is **currently doing fractional
product management** at GolfSheds. The Boosts story is his single strongest product
credential and had never appeared on any resume.

### Told him no on two things
- **CTO.** He directs AI to build and ships real code, but the role is architecture,
  security, infra, and hiring/managing engineers. He would be thin in those rooms.
- **CPO / Director of Product at a funded company.** No direct reports, no hiring
  experience. Aim at seed-stage Head of Product or fractional, where doing the work
  outweighs having managed people.

### Note for next time
`/design` (Claude Design canvas) **cannot be invoked by the model** — it is
disable-model-invocation and must be typed by Hunter. He typed it mid-turn but the skill
instructions never reached this session, so the HTML + linked CSS route was used instead,
which he then confirmed was what he wanted.

**Still unverified and still excluded:** the "hundreds of thousands of monthly active
users" figure. The product-lead variant uses only numbers with a traceable source.

## 2026-10-08 — Resume revised against third-party review (kept some, rejected some)

Hunter sent his resume to "Lenad Mattia" for review and got back a long critique. **The
letter is a sales funnel** — it closes by pitching their paid Executive Resume Consultant,
same genre as the earlier Akinola email. The observations were still partly usable.

### Acted on
- **The projects section really was broken for parsers**, and this was objective, not
  taste. `.project` was a `1fr auto` grid with the tag as an inline `<span>` in the right
  cell, so Chrome emitted every tag as a detached batch after the descriptions:
  `DESIGN SYSTEMS · CONTRACT · 2025 / SENIOR PRODUCT DESIGNER · AGENCY` landed together,
  orphaned from their projects. **Fix: `.project` is now a plain block and `.project__tag`
  is `display:block` in source order.** Verified: each project now extracts as name, tag,
  description. The Experience rows use a right-hand grid cell too but extract fine, so the
  inline span was the culprit, not the grid.
- **Positioning:** role line is now `Senior / Staff Product Designer · Design Systems ·
  Designer-Developer` — one primary identity with two modifiers, and seniority stated.
- **AI moved out of the skills tail** into its own leading skills group and into the
  summary. It was the differentiator and was sitting last.
- **Mutual scale made explicit:** startup to multi-million-dollar business, design
  direction and standards for a company of ~30 across two shipping products.
- **Ark expanded to two bullets** covering what he owned and what changed (second audience
  without a second engineering team; dual systems off one build).
- Skills trimmed (dropped Stripe/Twilio/CleverTap/InDesign/Unity/SpriteKit). Education
  collapsed to one line. Links collapsed to one line. Footer now October 2026.
- Caught two self-inflicted problems: a Recognition bullet that duplicated the Nu Skin job
  entry, and a skills label "Leadership & Practice" colliding with the new section
  "Leadership & Recognition" (renamed to "Practice & Collaboration").

### Rejected, deliberately
- **Positioning him as Product Design Director / Head of Product Design.** He has held a
  Director title but has never managed reports. That framing invites team-size and hiring
  questions he cannot answer well, and it mismatches the Senior/Staff/Lead IC roles he is
  actually applying to. Kept IC positioning.
- **"Make leadership visible: team size, mentoring, hiring involvement."** Only the real
  parts were added (design direction and standards, the Nu Skin migration he led, teaching
  and mentoring). **No team-size or hiring claims were invented.**
- Their "strong 12 year background" — they misread; it is 13.
- The entire strengths list and the consultant upsell.

### Still unverified, still excluded
The "hundreds of thousands of monthly active users" figure Hunter uses verbally is still
not on the resume. No source for it exists in any file. Flagged to him again.

**Two pages. Built and verified; not committed or deployed.**

## 2026-09-30 (later) — Merged into one document at the recruiter's request

Sunil asked for "a single PDF or Word document." Hunter's call: merge the two, one after
the other.

**Deliverable: `~/Desktop/Hunter Paramore - Resume + Follow-Up (Aside).pdf`** — 4 pages.
Pages 1-2 the tailored resume, pages 3-4 the follow-up answers with their own header.
The two standalone files are still on the Desktop and unchanged.

### Two things worth remembering
- **`pdfunite` silently dropped every link annotation.** The merged file had zero `/URI`
  entries, so portfolio, Mutual gallery, email, phone and all the profile links were dead.
  **Use `qpdf --empty --pages a.pdf b.pdf -- out.pdf` instead** — it preserved all
  thirteen. Always verify after a merge with
  `qpdf --qdf --object-streams=disable out.pdf tmp.pdf && grep -a '/URI' tmp.pdf`.
- An alternative was built first and then reverted: the answers as a styled third page
  inside the resume HTML (3 pages, no repeated header, tighter). Hunter asked for a
  straight concatenation instead. The CSS for that approach is gone from `aside.html`;
  rebuild it if a 3-page version is ever preferred.

## 2026-09-30 — Aside follow-up: resume rebuilt + a separate answers PDF

Recruiter (Sunil) came back with three gating items before submission: an example of
shipping ~3 features/week, personal Aside usage with 2-3 concrete fixes, and native
Windows experience. Produced two files on the Desktop. **Neither is in this repo, and
`public/resume.html` is still the general version, untouched.**

- `~/Desktop/Hunter Paramore - Resume - Aside.pdf` (2 pages) — rebuilt from
  `public/resume.html` with the full Aside tailoring re-applied (the prior scratchpad
  source had been cleaned up), **plus** the new velocity bullet and "Full PST overlap"
  in the summary.
- `~/Desktop/Hunter Paramore - Aside Follow-Up.pdf` (2 pages) — the written answers,
  styled to match the resume (Bebas/Space Grotesk, orange accent, same wordmark dot).
  Source: session scratchpad `answers.html`.

### Mutual gallery linked as the volume proof (Hunter's suggestion)
The shipping-pace section now links `paramore.design/projects/mutual/` and names the
count: **68 thumbnails** covering the last year and a half, each one a complete Figma
page (feature concepts, A/B tests, prototypes, shipped releases). Count verified against
`src/pages/projects/mutual.astro`, not estimated. This is the strongest answer to the
throughput question because it is browsable evidence rather than a claim, and the link
is a live annotation in the PDF.

### The velocity answer — what is and is not claimed
**Did not claim 3 features/week.** Mutual shipped a release every two weeks with one to
two features, which is roughly 0.5-1/week, and saying otherwise would not survive a
founder interview. The honest stronger answer is **The Tree Service: about eight
features in four weeks solo (~2/week) while also writing the code**, plus nine platform
products this year. The closing argument is that at Aside he would be designing three a
week, not designing *and* coding them. Hunter should sanity-check the eight-feature
count before it goes out.

### Windows — answered no, then reframed (Hunter's rewrite)
He has no shipped native Windows work. First draft said "I would rather not claim it"
and closed on "two of the three platforms in this role are ones I have shipped on."
**Hunter rejected both, correctly.** The first reads defensive, and counting two of three
is scorekeeping that invites the reader to count against him.

Rewritten in his own framing: carrying a product across platforms is one discipline, and
the real skill is knowing which pieces should be custom and which should come from the
native system. He has done that on iOS, iPadOS, macOS, Android, web, and game UI, where
conventions are their own thing. Adding Windows is research into its conventions, which
he does daily anyway, and he works on a Mac and a PC every day.

**Rule worth keeping:** when the answer to a requirement is no, state it once and then
argue transferability. Never apologise for it and never tally what you do have against
what was asked. **This stays off the resume** — a "no" belongs in correspondence.

### Aside findings came from Hunter, not invented
Three findings, each with a proposed fix: first run does not carry the reason you
downloaded it; long agent runs have no progress or end state; agent tabs are
indistinguishable from page tabs in the top-bar layout. **Open item: he wrote that he
switched "to San Francisco, from New York" and then praised San Francisco, which
contradicts. The PDF says "sidebar" and "top bar" instead, so it reads correctly either
way — confirm the real names before a founder call.**

### Flagged to Hunter
The recruiter said he would add the PST line to the resume himself and has said he wants
a >95% system score. Hunter was advised to ask to review whatever version gets submitted,
since he is the one who defends it to the founders.

## 2026-09-29 (later) — Audiohook application answers (chat only, no file changes)

Drafted five long-form application answers for **Audiohook**. Nothing in the repo
changed; logged because it records which claims are backed by evidence and which are
not, which matters the next time application copy gets written.

### Sourced from verified material
- **Measured impact / UX problem owned:** the Mutual onboarding redesign — waffle-place
  research, two flows tested head to head, 97% full-profile completion and ~80%
  verification. Framed honestly as a signup flow, **not** a landing page, since the
  question asked for a website and stretching it would not survive an interview.
- **Design system:** Mutual (3 brands, 6 themes, semantic tokens, live WCAG checks) plus
  Nu Skin's first Figma system and the Sketch migration. The "what broke at scale"
  answer is the **Ark dual-system problem** — two systems feeding parallel clones of one
  codebase, every change made twice, drifting anyway. The lesson given is multi-brand
  from day one: themes as data, one component set, brand passed in.
- **AI throwaway example:** the Checkin web randomizer. AI-written code invented its own
  wire format instead of matching iOS, and wrote a nested array Firestore rejects, so
  the write failed silently and clients hung on a spinner. Rewritten against the real
  iOS format. See `~/Documents/Checkin/WORK_STATUS.md`, 2026-08-31.

### Left blank on purpose — Hunter must supply
- **"What didn't move"** on the onboarding work. No flat-metric data exists in any file
  I can reach, and inventing one would be the ride-along mistake again.
- **The engineer/PM pushback story.** No documented disagreement anywhere in his
  projects. Gave him the structure and one piece of advice (a story where the engineer
  was right lands better) rather than a fabricated anecdote.
- **Hindsight change** on the onboarding answer.

### Salary consistency
Told him to reuse the Aside number (floor $180k, ceiling ~$230k) unless he knows
Audiohook pays differently. Recruiters compare notes and one consistent figure is worth
more than per-application optimization.

## 2026-09-29 — Aside-tailored resume variant (NOT the live resume)

Hunter interviewed with recruiter Sunil Shintre (HyperBlu Labs) for **Founding Product
Designer at Aside** (AI browser, macOS/iOS/Windows, $150-230k, full PST overlap). He
asked for his real resume tailored to what they want, using the Granola transcript and
the recruiter's requirements email, and disliked the Muse-generated version's design and
its "TAILORED FOR ASIDE" footer.

### Where the file lives — read this before editing
The variant is **not in this repo**. Source HTML is the session scratchpad
(`aside.html`, copied from `public/resume.html`); output PDF is
`~/Desktop/Hunter Paramore - Resume (Aside).pdf`. **`public/resume.html` and the live
PDF are untouched**, deliberately: this variant leans hard toward native/B2C and would
hurt the fractional and product-design applications the general resume serves. The
CLAUDE.md rule that resume.html mirrors the PDF still holds for the general pair.

### What the role screens on (from the recruiter's email + call)
Musts: native app design (macOS/iOS/Windows), portfolio URL at submission, full PST
overlap, ~3 features/week, **elegant B2C**. Nice: TypeScript design engineering, Liquid
Glass fluency, public design feed, already uses Aside. **Red flags: SaaS-only background
centred on whole-page web layouts and brand systems; B2B experience; 3-6 month stints.**

### Changes made against the general resume
- **Role line** → "Product Designer · Native App Design · Designer-Developer".
- **paramore.design added to the header.** The recruiter stressed twice that the
  portfolio URL must be on the resume; it was only in the footer and the Links block.
- **Summary rewritten** around native components vs page-level layouts, weekly user
  research, TypeScript/SwiftUI/Compose, and two native apps in the App Store.
- **Paramore.Design cut 5 bullets to 3.** The B2B client work (Tree Service, Utah Valley
  Bride, GolfSheds) was the single biggest red-flag surface; it is now one compressed
  line. Velocity and native shipping lead instead.
- **Mutual gained three things from the call**: native iOS/Android, a release every two
  weeks with one to two features, weekly user research, and the **Liquid Glass rebuild**
  across iOS/iPadOS/macOS in 2026 — a nice-to-have the posting names explicitly.
- **Checkin reframed** as native Swift + Jetpack Compose built against each platform's
  own components; the web port is now a trailing clause.
- **Tech 9 removed** — undated agency work, least relevant here, and it bought the last
  lines needed to hold two pages.
- Skills: added Platform-Native Design (HIG, Material) and Motion (Rive, Lottie); dropped
  Stripe/Twilio/CleverTap/InDesign. Links compacted to one line.

### Caught and corrected mid-build
A draft bullet read "for millions of consumer shoppers" at Nu Skin. **No source anywhere
for that number** — replaced with "on the consumer storefront". Same class of error as
the ride-along claim.

### Needs Hunter before sending
- **Name the second App Store app.** The resume says "two of my own native apps are live
  in the App Store" (his words on the call). Checkin is one; the other is unnamed because
  the registry lists the platform apps as PWAs. A Kill The Fish session mentions iOS App
  Store publishing — confirm, then name it.
- Ark rank: resume says "top 5", he said "two or three, depends on the day" on the call.
- Instagram was mentioned as a public design feed but no URL was on file; only Dribbble,
  LinkedIn, GitHub and Figma are linked.

## 2026-09-25 (later still) — Homepage hero retargeted: portfolio, not services

Hunter is applying to Senior/Staff roles and wants the site to read as **a portfolio**,
not a services pitch.

The hero's closing sentence was the problem: *"Now I build AI-powered tools for small
businesses, plus nine apps of my own running at paramore.design."* That is the freelance
offer, on the page a hiring manager lands on first, and it reads "consultant" to someone
screening for an IC design role. Same audience mismatch flagged on the business card.

Now: *"...and later Ark, one of the top Christian dating apps. ... These days I build
design systems that engineers and AI agents can both build from, and I use AI to take my
own work from flowchart to shipped — nine apps of mine are running at paramore.design."*

- **Small-business framing removed.** The capability stays, restated as design-systems
  and AI-workflow work, which is what Senior/Staff postings actually ask for.
- **Ark added**, which the hero never mentioned.
- **"Nine apps of my own" kept** — as a portfolio proof point it works for employers too;
  it was only the "for small businesses" clause that aimed at the wrong reader.
- Voice, headline ("I learn things by rebuilding them"), proof strip and CTAs untouched.

**No "I'm available" banner in the hero** — deliberately. Hunter asked for a portfolio
feel, and the availability line now lives at the end of the About intro, with the
Résumé link already in the nav.

Rest of the homepage was scanned for client/services/freelance language: nothing else
hit. Builds clean at 18 pages. **Not committed or deployed.**

## 2026-09-25 (later) — About page rewritten with real proof

The About intro was the weakest page on the site: it never named Mutual or Ark, had
one free-floating number ("hundreds of thousands of users"), and leaned on claims no
reader can check — "I think in systems," "I obsess over the details," "a relentless
drive... to do whatever it takes." Every designer writes those. It also never mentioned
AI, even though the resume, the LinkedIn headline and the homepage hero all lead with it,
so anyone arriving from LinkedIn met a more generic designer than the one they clicked on.

Rewrote `src/pages/about.astro`'s five intro paragraphs from Hunter's own intro-pitch
exercise. Structure now: Mutual (ten years, first designer, last five full-time, #1 +
40,000 marriages) → Ark → design systems (three brands, six themes, live WCAG checks;
Figma homepage feature, 300k views / 17k downloads) → AI (builds what he designs;
systems AI agents can consume) → background plus **an explicit "currently looking for
Senior or Staff, full-time or fractional" line**, which the site did not say anywhere.

The "What I Bring" skills grid, the photo placeholder and everything below the divider
are untouched. Comment structure verified balanced; builds clean at 18 pages.

### Two claims deliberately NOT used
- **"Hundreds of thousands of monthly active users."** It appears in Hunter's spoken
  pitch but nowhere on the site or resume. The page uses the 40,000+ marriages figure
  instead, which is already published and stronger.
- **"#2 or #3 Christian dating app."** Kept as "one of the top Christian dating apps in
  the App Store" — the wording already used in his LinkedIn post and resume. A ranking
  that moves should not be pinned in evergreen copy.

### Still open — the homepage hero's audience conflict
The hero ends "Now I build AI-powered tools for small businesses, plus nine apps of my
own." That is the **freelance** pitch, aimed at small-business clients, on the page a
hiring manager lands on first. It is the same front-of-card mismatch flagged on the
business card. Not changed — needs Hunter's call on whether the homepage should sell to
employers or to clients. Ark and the Figma numbers are also absent from the hero.

**Not committed or deployed.**

## 2026-09-25 — Years-of-experience corrected to 13 across the site

Hunter confirmed **13 years is accurate** — he started out of college in August/
September 2013, and that anniversary has now passed. The 12/13 split flagged earlier
was just the site lagging the anniversary.

Fixed three places that still said 12:
- `src/pages/about.astro` — page meta description **and** the body copy (the body one
  was missed on the first pass; grep for the spelled-out and numeral forms both).
- `public/resume.html` — the `<meta name="description">` said "12+ years" while the
  resume body already said 13. **Note the CLAUDE.md rule:** resume.html mirrors the
  PDF, and the PDF's own metadata was not rebuilt here, so this is HTML-only.
- `src/pages/index.astro` already said 13; left alone.

**"Ten years" references are correct and were left alone** — those describe the Mutual
tenure, not total career: `src/content/projects/mutual.yaml`, `src/pages/build.astro`,
and the Mutual bullet in `resume.html`.

**Deliberately NOT touched:** `public/clozd.html` and `public/veras.html` both say
"twelve years" in several places. They are point-in-time application artifacts already
sent to those companies; editing them now would rewrite a document someone already
read. Leave them unless Hunter says otherwise.

Also clarified for future copy: **Mutual is ten years total** — he was the first
designer, from nothing — with the **last five full-time**, which is when the growth
happened. Both numbers are true and the pitch should carry both rather than pick one.

Built clean, 18 pages. **Not committed or deployed.**

## 2026-09-23 — Tain and Magnet pulled from the project grids

Hunter is applying to Senior/Staff/Lead design roles and asked why a third of
applications come back as fast rejections. Measured the live case studies: only
**Mutual (733 words) and The Tree Service (630)** are real case studies. Everything
else sits at 145–204 words, which is a cover image and a sentence. For roles at this
level the portfolio review *is* the screen, and thin pages lower a reviewer's estimate
of the whole grid.

He asked to drop the two thinnest personal projects.

- `src/content/projects/tain.yaml` and `magnet.yaml` now carry `draft: true`.
- Both `index.astro` and `work.astro` already filter on `!p.data.draft`, so one line
  per file removes them from the homepage **and** the work grid. Nothing else changed.
- **The pages still build and still resolve** at `/projects/tain/` and
  `/projects/magnet/`. They are unlinked, not deleted — any URL already shared keeps
  working, and deleting the `draft` line puts the cards straight back.
- Grid went from 13 cards to 11.

**If the intent was homepage-only**, swap `draft: true` for `onHome: false`; that keeps
them on `/work` while hiding them from Selected Work.

Built clean, 18 pages. **Not committed or deployed.**

## 2026-09-23 — Tree Service timeline settled; HTML resume aligned to the PDF

**Timeline: four weeks.** Hunter confirmed. `the-tree-service.yaml` said "three weeks" and
was corrected; the page meta and description already said four. The Tree Service card on
`src/pages/build.astro` also said three and was fixed. Left alone deliberately:
build.astro's "abandoned three weeks in" — an idiom about abandoned software, not a claim
about this project.

**`public/resume.html` now mirrors the new PDF.** It had drifted: different headline,
"twelve years" vs 13, a three-paragraph summary vs one, and it claimed Ark was the
**#2** Christian dating app where the PDF says **top 5**. Changes:

- Headline: "Product Designer · Design Director" → "Product Designer · Design Systems"
- Summary replaced with the PDF's single paragraph (13 years)
- All five Paramore.Design bullets, and Mutual / Ark / Nu Skin / Stotion rewritten to the
  PDF's wording. Mutual's bullets were also **reordered** — the PDF puts the design system
  before onboarding.
- "Selected Projects" split into **Contract & Agency Experience** (Angel Studios, Tech 9)
  and **Selected Independent Products** (Checkin, Zelda UI Kit, Paramore Platform), matching
  the PDF. The Zelda kit was promoted from a Recognition bullet to its own entry.
- Skills: "Practice" → "Leadership & Practice"; the **Interests** group was dropped (not in
  the PDF).
- Links: email removed (the PDF keeps it in the header and footer only).

Verified by extracting the PDF text and checking 19 distinctive phrases present and 6
removed, plus tag balance and byte-identical passthrough.

**These two are now coupled.** Change one, change the other — resume.html has a "Download
PDF" button, so a drift means the page and the download disagree.

### Note
`src/pages/build.astro` still says "12+ years of product design" while the resume now says
13. Not changed — it is marketing copy on a different page, and it was not part of the ask.

## 2026-09-22 (resume + Tree Service) — New resume PDF published; false claim removed

**New resume PDF installed** at `public/assets/Hunter-Paramore-Resume.pdf` — the file
Hunter supplied, byte-identical. Redesigned (light), dated September 2026, and now
includes GolfSheds, the Paramore Platform, Utah Valley Bride and the Zelda UI kit.

**The Tree Service false claim is fixed.** "I rode along for two days" is gone —
Hunter never did. The paragraph was rewritten rather than having the clause deleted, and
the FIXME block was removed with it. **Nothing was invented to replace it**; the
paragraph now leans on the design constraint instead of a research claim. If Hunter did
have a real way of learning the crew's workflow, saying so would strengthen it.

### Two things still open — both need Hunter

1. **Three weeks or four?** Still contradictory and still live:
   - `the-tree-service.yaml` → "Built solo in **three weeks**"
   - `the-tree-service.astro` meta → "**4 Weeks**", and the page description → "four weeks"
   This is a factual claim about real work, so it was NOT guessed at. Ask, then make all
   three agree.

2. **The HTML resume and the PDF now disagree.** `/resume.html` is a passthrough page
   with a "Download PDF" button that hands the visitor a different document:
   - Headline — HTML: "Product Designer · Design Director" / PDF: "PRODUCT DESIGNER ·
     DESIGN SYSTEMS · DESIGNER-DEVELOPER"
   - Experience — HTML: "12+ years" / PDF: "13 years"
   - The summary paragraphs are different text.
   Options: bring `resume.html` in line with the PDF, or retire the HTML page and point
   `/resume.html` at the PDF. Not decided.

`public/resume.html` also still carries **uncommitted** edits from the Sep 2–4 session
(31 insertions, 23 deletions — links section, phone number, formatting). Hunter has not
finished reviewing those, so they remain unstaged.

## 2026-09-22 (final) — Tava framing corrected; walkthrough button moved

**The page called this "unsolicited." It was not.** Tava asked for it as part of their
Senior Product Designer process — it was their design exercise. Hunter volunteered this
after the page had already shipped, and it was corrected the same day:

- Label: `Unsolicited Concept` → **`Design Exercise // Product Design`**
- Role: `Solo, unsolicited concept` → **`Solo, start to finish`**
- Status: `Concept, not client work` → **`Design exercise · Not shipped`**
- Meta description no longer says "unsolicited".

The intro now also carries the reason the work goes this deep, in Hunter's own framing:
*"This began as a design exercise. I took it well past what it asked for, because the
problem turned out to be more interesting than the brief."* That line is doing real work
— eleven explored directions on a take-home is the story, and it was previously invisible.

**Hunter was ghosted after submitting it.** He decided (2026-09-22) that the page will
NOT mention this. Tradeoffs weighed: it would explain the missing shipped outcome and
reads as confident when stated flatly, but it is a permanent public statement about a
named company. **Do not add it back without asking him.**

### Layout
The walkthrough button moved out of the hero to below the cover + intro, so the case
study opens on the image. Done with a new opt-in `actionBelow` prop on `CaseLayout`
rather than changing placement globally — the other five pages using `action=` are
untouched (verified in the built HTML, not assumed).

## 2026-09-22 (later) — Tava: four looping recordings added and compressed

Hunter recorded four loops in `~/Desktop/Screenshots/TavaRecordings`. All were 60fps
h264, 35MB total. Re-encoded to **30fps, CRF 24, slow preset, faststart, audio stripped**
→ **6.4MB total, 84–86% smaller.** Originals untouched on the Desktop.

CRF 28 was also tested (89–90% smaller) and a 1:1 crop of body text was visually
identical across original / 24 / 28. **CRF 24 was chosen anyway** — a still frame cannot
show temporal artifacts during motion, and 1.4MB is not worth the risk on a portfolio
piece. Note: RMSE numbers were useless here; 60→30fps resampling misaligns the frames
being compared, which is why file 4 scored identically at both levels.

**Two of the four are tall, not one** (430x1024 and 430x900) — worth knowing since Hunter
expected one.

### Placement
- `check-in.mp4` (wide) — full width, after the check-in section.
- `review-send.mp4` (tall) — **beside its copy** in a `.media-split`. This is the
  argument of the whole piece, so it gets the split treatment.
- `switch-book.mp4` (wide) — full width, after the switching section.
- `date-picker.mp4` (tall) — beside a note on booking friction, flipped (text left).

### New component
`src/components/Loop.astro` — muted autoplaying loop, no controls, so it reads as a
moving image rather than a video to operate. `preload="none"` + poster; an
IntersectionObserver only fetches when it is ~200px from the viewport and pauses it when
it scrolls away. **`prefers-reduced-motion` visitors get the poster and a play button**
rather than motion they did not ask for. Also ships `.media-split` for tall-clip-beside-
text, which stacks under 860px.

### Weight
First load stays light because everything heavy is deferred — see the build output in
this session. Videos only fetch on scroll; the 3.8MB prototype only on click.

### Bug fixed (same class as before)
Four more instances of Astro eating whitespace where an inline tag meets a line break,
e.g. `people who just ghost.They're the majority`. This keeps recurring — **when a line
starts OR ends with `<strong>`/`<em>`, add `{' '}`.** A scanner for both directions is in
this session's history.

### Still uncommitted
Nothing committed. Resume work from Sep 2–4 still awaiting Hunter's review.

## 2026-09-22 — Tava Health case study built (DRAFT, not published)

Unsolicited-concept case study for Tava Health. **Card is `draft: true`**, so it does
not appear on the work grid or homepage — but `/projects/tava` itself WILL be reachable
if this is deployed. Keep that in mind before pushing.

### The find that shaped it
No earlier Tava case study text exists — searched every Claude Code session and the
whole drive. Only artifacts were the interview cheat sheet and the .mov. **The copy was
written from the narration transcript**, which the CleanShot share page exposes as
WEBVTT. It is Hunter's own words, tightened.

### Two embeds, both verified working
- **Whimsical board**, live and pannable in-page via `https://whimsical.com/embed/<id>`.
  The main board URL sends `x-frame-options: DENY`; the `/embed/` path does not.
  Hunter made the board public on 2026-09-22 — before that the embed showed
  "Sign in to Whimsical to view this content."
- **The Claude Design prototype, self-hosted.** `claude.ai/artifact/...` sends
  `x-frame-options: SAMEORIGIN` so it cannot be framed from paramore.design. The artifact
  is Hunter's and is a self-contained bundle, so a copy now lives at
  `public/prototypes/tava/index.html` (3.8MB) and is framed same-origin. Fully
  interactive including the motion studies. It does pull React from unpkg, so it needs
  a network connection.

### New component
`src/components/Embed.astro` — click-to-load iframe. The src is only set after a click,
so neither the 3.8MB prototype nor the Whimsical board downloads for someone who is just
reading. Takes a poster, aspect ratio, and an "open in new tab" link.

### Interim art — NEEDS REPLACING
`cover.jpg` / `hero.jpg` are cropped from the video at 255s. They are clean (no menu bar,
dock or watermark) but they are screen-recording crops, not designed card art. Every other
project has purpose-made `{Name}Hero.png` 2048x2048 + `{Name}Cover.png` 1920x1200 in the
Website folder. **Ask Hunter for TavaHero / TavaCover** to match the grid.

### Open
- [ ] Proper hero/cover art.
- [ ] The prototype's own description says it is "built on the Mutual design system
      (Mutual brand)" — on a Tava piece a reviewer will notice the UI wears another
      product's brand. Either explain it in a line or recolor.
- [ ] CleanShot share has `comment_settings: everyone` — anyone with the link can comment.
- [ ] Decide whether the "Made with Claude Design" badge stays in the embedded prototype.
- [ ] Confirm nothing in the boards came from material Tava shared privately.
- [ ] Video: still only the CleanShot link (button). The direct MP4 there is a signed URL
      that expires; for a real inline player it needs YouTube/Vimeo unlisted.

### Still untouched
The Sep 2–4 resume revisions remain **uncommitted** at Hunter's request. Nothing in this
session was committed. Do not sweep the resume changes into a Tava commit.

## 2026-09-21 — Editing-tool decision in progress: testing Framer

**Goal (Hunter's words):** get the site into a format he can work with at a design
level — type text, insert images, move them, add pull quotes, backlinks, video.

**Where the original CMS plan stopped:** Astro migration, shared layout, and the
`projects` content collection shipped. The editor itself (Keystatic, task 5), blog +
case studies as content, and the token slider were never started. Every edit still
goes through Claude or hand-editing `.astro`.

**Options weighed (researched 2026-09-21):**
- *TinaCMS* — on-page visual editing, React-free for Astro since May 2026; ~$24/mo.
  Risk: docs say Astro 6, site is on Astro 7.
- *astro-visual-editor* (plugin) — double-click text on the page, drag sections, edits
  existing `.astro` files directly. But: can't insert images/video/blocks yet, dev-only,
  9-star beta.
- *Writenex* (plugin) — WYSIWYG for content collections only; separate screen.
- *Keystatic* — form-based admin, free, local-only on GitHub Pages.
- *CloudCannon* — polished on-page editing, $45–250/mo.
- *Framer* — the only true free-form design editing. Cost: rebuild the site in Framer
  and leave this codebase. Basic $10/mo (2 CMS collections — projects + blog fills it).
  Bandwidth is a non-issue: site pages weigh ~1.3 MB (home) to ~3 MB (SPNKr), so
  ~2–3 MB/visit; Basic's 50 GB ≈ 20k visits/month.

**Current step:** Framer's official agent integration is installed
(`npx @framer/agent@latest setup`, run 2026-09-21; skills `framer` and
`framer-code-components` in `~/.claude/skills`). Node v26.8.1 was already present.

**Next:** in a new session, Hunter pastes a Framer project link. Proposed first test,
on a free throwaway project: build a Projects CMS collection and populate it from
`src/content/projects/*.yaml` + images in `public/assets/projects/`. That tests whether
Framer + Claude is a viable way to work before paying or rebuilding anything.

**Open questions:**
- Framer says every agent change happens on a branch; branching is listed as a Pro
  feature. Unconfirmed whether agent branches work on Basic.
- Split of work if Framer wins: Hunter designs layouts; Claude loads content and edits.

**Unrelated, still pending:** the Sep 2–4 resume revisions (v1–v9), regenerated PDF,
and the Tree Service FIXME remain **uncommitted** — Hunter is reviewing them first.
Do not commit them without his go-ahead.

## 2026-09-04 (final, v9) — Links moved to their own section; header slimmed

Hunter did not want the stack of URLs at the top. Restructured:

**Header now holds two lines only** — `hparamore@gmail.com` (accent) and the phone.
Those are what a recruiter needs at a glance; everything else is a destination, not a
contact method. The name and role line have room to breathe again.

**New "Links" section** sits under Recognition at the end of page 2, bulleted to match
Recognition's list style:

- paramore.design — portfolio and case studies
- hparamore@gmail.com
- linkedin.com/in/hunter-paramore-958b1247
- github.com/hparamore
- figma.com/@hparamore

Only paramore.design carries a description; the rest are self-evident and a gloss on
each would read as filler. Email appears in both header and Links per Hunter's ask —
normal for a resume, and it is the one field a reader may look for in either place.

`.links a` styling added (full-strength text, semibold) so the URLs read as links
rather than grey footer chrome.

**Verified:** still two pages, Stotion still on page 1, and all nine link annotations
survive the build (paramore.design ×2, email ×3, LinkedIn, GitHub, Figma, tel).

## 2026-09-04 (final, v8) — Footer links; phone is a tel: link; clickability verified

**Clickability confirmed, not assumed.** Decompressed the PDF with
`qpdf --qdf --object-streams=disable` and inspected the annotation dictionaries.
Chrome's print-to-PDF preserves every `<a href>` as a real `/Subtype /Link` annotation
with a `/URI` action, so all links work in any PDF viewer. Re-run that command to
re-verify after any future build.

**Footer now carries two links** (it had none). Which two, and why: the footer is the
last thing read after page 2, so it gets the calls to action — the portfolio and the
email. The evidence links (LinkedIn, GitHub, Figma) stay in the header, where a
recruiter looks for them; repeating all six would just rebuild the contact block.
Footer reads: `Hunter Paramore · paramore.design · hparamore@gmail.com`.

Phone is now a `tel:+15415890294` link, so it dials from a phone or laptop.

Eight link annotations total: paramore.design ×2, email ×2, LinkedIn, GitHub, Figma,
phone. Still two pages.

## 2026-09-04 (final, v7) — Real contact details; header links separated

Hunter supplied the missing details and flagged that the header links read as one URL.

**The link ambiguity.** The block had `github.com/hparamore · LinkedIn` on a single
line, so the middot made "LinkedIn" look like a path segment of the GitHub URL. Every
link is now on its own line, and each shows its real address rather than a word:

```
paramore.design                            (accent)
hparamore@gmail.com
541.589.0294
linkedin.com/in/hunter-paramore-958b1247
github.com/hparamore
figma.com/@hparamore
```

- The LinkedIn href had been pointing at the bare `linkedin.com` domain. It is now his
  actual profile. Displaying the full URL (with the `958b1247` suffix) rather than the
  word "LinkedIn" so a parser captures a working address and a printed copy is typeable.
  **If he claims a custom LinkedIn vanity URL, shorten this.**
- Figma was tried in the Recognition bullet first, where it wrapped onto a line of its
  own. Moved to the header link stack instead. The header grew one line, which page 1
  had slack for — Stotion is still on page 1 and the file is still two pages.
- Phone kept in his dot format. Widely parsed; hyphens are marginally safer on older
  ATS software if it ever matters.

**Verified after build:** all six contact values extract as intact tokens.

## 2026-09-04 (final, v6) — Stotion pulled onto page 1; widows removed; a false claim cut

**All five jobs now fit on page 1**; page 2 holds projects, skills, education,
recognition. Stotion had been orphaned at the top of page 2.

**How the space was reclaimed.** No type-size or margin changes — seven bullets were
reworded so none ends in a stranded line. Each fix removed a full line (~12pt), and
Stotion needed about 55pt.

| Entry | Was stranded on its last line | Fix |
|---|---|---|
| Mutual, bullet 1 | "and strategy." | dropped "now", "owning", and the trailing "and strategy" |
| Mutual, bullet 2 | "flow." | "In testing," removed; "into the flow" → "in" |
| Ark | "and product design end-to-end." | dropped "and brand assets" and "same" |
| Nu Skin, bullet 1 | "rates across the business." | dropped "the" and "across the business" |
| Angel Studios | "platforms." | dropped "multiple" |
| Checkin | "2026." | "product strategy" → "strategy"; "deployed in 2026" → "shipped 2026" |

**Factual correction (Hunter).** The Tree Service bullet claimed the tool was
"designed and built solo in four weeks after two days riding along with the crew."
**He did not ride along with the crew.** The whole tail is gone; the bullet now ends
"Retired four subscriptions. Built on Next.js, Supabase, and Vercel." The four-week
timeline went with it.

> ⚠️ **The same false claim is live on the site.**
> `src/pages/projects/the-tree-service.astro:102` reads "I rode along for two days,
> designed for the truck instead of the office, and shipped a single tool in four
> weeks..." Not changed — flagged for Hunter, since the surrounding paragraph is built
> on that sentence and needs a rewrite, not a deletion. The card in
> `src/content/projects/the-tree-service.yaml` also says "three weeks" where the case
> study says four; that contradiction predates this session.

## 2026-09-04 (final, v5) — Hunter's wording, mechanical fixes only

Hunter supplied the near-final summary and said to stick close to it. Only three
mechanical changes; every word choice is his.

- Missing conjunction: "the #1 LDS dating app Ark, the #2 Christian Dating app" now
  reads "the #1 LDS dating app, **and** Ark, the #2 Christian dating app." Without it
  the two apps ran together as one name.
- "Christian Dating app" → "Christian dating app," matching "LDS dating app."
- Kept his "am experienced with the flow from project start to finish, both alone and
  together with a team" verbatim.

Accent moved (Hunter's call) off "entire experiences, not just designs" and onto the
whole credential sentence: "Solo designer on Mutual, the #1 LDS dating app, and Ark,
the #2 Christian dating app." It spans a line and a half, so it is the heaviest use
of accent the summary has had — deliberate, since the two app rankings are the
strongest proof on the page.

**Ark's ranking now appears in its Experience entry too** (Hunter approved). The
summary was claiming a ranking the body never supported, which is the kind of gap a
hiring manager notices.

Hunter then corrected the phrasing: the appositive version ("...white-labeling Mutual,
now the #2 Christian dating app") let the ranking attach grammatically to **Mutual**,
the nearer noun. It is now two sentences with the subject named: "Spun up a second
dating app by white-labeling Mutual. Ark is now the #2 Christian dating app." No
reflow — still two pages.

"Solo designer on Mutual... and Ark" keeps the v4 role separation intact: that
sentence claims design only, and the shipping claim lives in its own sentence.

Five lines, still two pages.

## 2026-09-04 (final, v4) — Split the design role from the build role

**Accuracy fix Hunter caught.** The previous line — "I have shipped apps to the App
Store, Google Play, and the web, including Mutual" — implied he shipped *code* on
Mutual. He did not; he was principally the designer there. On his own products he
does write and ship the code. One sentence was collapsing two different roles.

Now two sentences:
- "I led design on Mutual, the #1 LDS dating app."
- "On my own products I design and build, shipping to the App Store, Google Play,
  and the web."

Also per Hunter: "high-density web apps like dashboards" → "complex dashboards."
Closing fragment is now "Kickoff to launch, solo or on a team."

**Rule for this resume:** never let one verb cover both Mutual and the solo work.
Design leadership and shipping code are separate claims and a hiring manager will
read the stronger one as the claim being made about everything.

## 2026-09-04 (final, v3) — Hunter wrote the summary; I tightened it

Hunter supplied his own draft and said "this is more the vibe I am going for." It is
factual and credential-forward with no metaphors — a different register from the
story-driven versions above, and the right one for a resume. Kept his structure and
every claim; only tightened.

**Edits made to his draft**
- "Experienced product designer" → "Product designer with twelve years." The number
  does the work that the adjective was trying to do.
- "(dashboards, etc)" → "like dashboards." Parentheticals read as afterthoughts.
- "small details that help make an experience seamless, while moving quickly" →
  "...feel seamless, and I move fast doing it." Two claims, two clauses.
- "pass off" → "hand off" (standard term for design handoff).
- "multiple apps to the app stores, as well as online" → "the App Store, Google Play,
  and the web." Named stores beat "multiple."
- **Added Mutual back** as an appositive inside that sentence. His draft dropped it,
  but "shipped apps" needs a proof point and it is his strongest one. One clause, no
  new sentence. Easy to cut if he wants it gone.
- "from project start to finished" → "from kickoff to launch."
- Accent on "entire experiences, not just designs" — his differentiator, his phrasing.

Four lines, still two pages.

## 2026-09-04 (final, v2) — Fixed the opening line's framing

Hunter read the previous opener as a hiring manager would: "I design the stuff that
usually gets skipped... the scenario nobody asked for" describes the *work* as
skippable and unwanted. Correct read — it made thoroughness sound like busywork on
low-priority things.

Now: **"I design the whole surface, not just the happy path: every edge case, every
empty state, every way a screen can go sideways."** Same rigor, but "happy path" is
language a product hiring manager already respects, and "whole surface" claims scope
rather than leftovers. Nothing else changed; still three lines, two pages.

**Rule for future resume copy:** describe what the work covers, never what other
people neglect. The second framing borrows their disinterest.

## 2026-09-04 (final) — Summary cut to three lines

Hunter on the previous draft: "sounds sooo AI and long." He was right. It had the
tells — a three-part list of benefits, balanced clause rhythm, abstract nouns
("teams react to the actual experience"). Replaced with plain speech:

> I design the stuff that usually gets skipped: edge cases, empty states, the
> scenario nobody asked for. I used to write it up and hand it to a developer.
> **Now I build it too**, so you are testing the real thing in days instead of
> reading a spec. Ten years designing Mutual, the #1 LDS dating app. 40,000+ marriages.

Five lines to three, ~500 chars to ~310. The value is now in one clause the reader
does not have to parse ("testing the real thing in days instead of reading a spec"),
and Mutual is two short fragments instead of a subordinate clause. Accent is on
"Now I build it too" — the shortest possible statement of the hinge.

## 2026-09-04 (later) — Summary rewritten again: reader value, not autobiography

Hunter's read on the previous draft: still "me me me," and "now I hand them to
Claude" made it sound like reliance rather than collaboration. He wants a reader to
picture him inside *their* company doing things that make or save money, and he
wants the AI part to read as working alongside to reach a testable state faster.

**What changed structurally.** The old draft ended on his own craft ("what ships is
what I designed"). The new one ends on what the team gets: they react to the real
experience, catch wrong turns while they are cheap, and spend build time on what
survived. The last of those is the money sentence, since wasted build time is the
expensive part of any product org.

- "Now I hand them to Claude" is gone. It is now "Working alongside AI," which
  keeps him as the one doing the designing. Claude Code stays named in Skills, so
  the specific tool is still on the page without the summary sounding delegated.
- Accent moved to "the same thinking standing up as real, testable product in days."
  That is the claim a hiring manager is actually buying.
- Still five lines, two pages, parser-clean.

## 2026-09-04 — Resume summary rewritten around the handoff story

Hunter: the opening was "unflavored corporate speech" and needed to leave an
impression. He also wanted "usually as the only designer in the room" cut.

The new summary is built on the story he tells in person: years spent designing
edge cases and writing implementation notes for a developer, and now he still
writes the notes but hands them to Claude and shapes the result back and forth.
That reframes AI as **continuity of his existing craft**, not a new tool he picked
up, which is the point a hiring manager needs to get in one read.

- Structure: the specific detail (edge cases, empty states, the fifth scenario) →
  the old handoff → the pivot → the Mutual credential → a closing turn on "handoff."
- The orange `<em>` accent moved off "Mutual" and onto **"I still write the notes."**
  That is the hinge of the story, so it is the line the eye should catch. Mutual is
  still named a sentence later and keeps its numbers.
- Runs five lines instead of four; still two pages, still parser-clean.

Everything else on the resume is unchanged from the Angel Studios pass.

## 2026-09-02 — Resume: Angel Studios version

Hunter said this resume is for applying to **Angel Studios**. Changes in
`public/resume.html`, PDF rebuilt (still 2 pages, still parser-clean), Desktop copy
refreshed. Not committed.

- Screenshot Maker project removed. SPNKr Server Manager folded into the Paramore
  Platform entry as a "plus" sentence (it is self-hosted, not on the shared sign-in,
  so the "nine apps" count is unchanged).
- Writing bullet removed; section is "Recognition" again.
- **Wordmark dot fix.** The CSS dot was anchored at `bottom: 0.04em` of the inline box,
  which in Bebas Neue is the bottom of a 0.25em descent, so it sat under the baseline.
  Now `bottom: 0.25em`, 0.106em square, matching the face's own period metrics read
  from `public/fonts/BebasNeue-Bold.ttf` with fontTools. The gap span carries
  0.015em side padding so the space plus padding equals the period's 0.186em advance.

## 2026-09-02 — Kill The Fish added; four apps now link to their live subdomains

**Kill The Fish** (`/projects/kill-the-fish`) — the whiteboard game Hunter played in
class, built as a pass-and-play PWA. Assets from `Website/FishHero.png` +
`FishIconSq.png`, optimized to jpg. Button goes to fish.paramore.design.

**Tain / Keeper / Magnet** each got a button to their own subdomain and a short
personal note. The shared thread: these were long-standing ideas, and the work worth
showing is what happened *after* the generated first draft — flows, type, and the
small moments. Each note is written differently rather than pasted three times.

### Correction made
All four were labelled **"Personal Project // iOS"**. They are installable **web apps**
on Vercel subdomains with web manifests; there is no App Store listing for any of them
(checked). Labels on pages and cards now read "Web App".

### Open
- **No `FishCover.png`** in the Website folder — only FishHero and FishIconSq. The
  square hero stands in as the page cover, so this page's header is 1:1 where most
  projects are 16:10. Same open item as Paramore Real Estate.
- **`tain.paramore.design` still serves a page titled "RankList"** — the old name. The
  portfolio calls it Tain. Worth updating the app's own title/manifest.
- `.claude/launch.json` is gitignored and had to be recreated this session. Expect that
  on any fresh clone.

## 2026-09-02 — /paramore-app skill: tip jar on every mini-app, opt-in Stripe billing, backup screen (no portfolio files changed)

Session ran from this repo but touched only the shared skill at
`~/.claude/skills/paramore-app/` and the platform home. Nothing in the
portfolio changed; this entry is a pointer so the session is findable.

- **What:** every scaffolded mini-app now gets a `SupportCard` tip jar in the
  settings cluster — three Stripe Payment Link tiers (Coffee $5 / Lunch $15 /
  Pizza $25, platform-wide via `Paramore Platform/tips.json`, created once with
  `~/.claude/skills/paramore-app/platform/stripe-tips.mjs`), falling back to the
  Buy Me a Coffee link in `DONATE_URL` — plus a `DonateButton` for ad-hoc
  placement. Tiers are Stripe, not BMAC, because BMAC has no documented way to
  preselect an amount and a "Pizza $25" button must charge $25. Paid features are an interview question;
  choosing them wires a Stripe webhook, a platform-shared `entitlements` table
  (applied to the live Supabase today, RLS read-own, service-role writes), a
  `products.js` list, and a `scripts/stripe.mjs` helper for products and links.
- **Why:** nine apps and no way to receive a dollar. BMAC and Stripe are the
  accounts Hunter already has; Ko-fi/Polar/Lemon Squeezy/Gumroad were compared and
  passed on (reasons in the skill's new CHANGELOG.md).
- **Backup is now a screen.** The inline copy/paste section became a
  "Save / restore backup" button that swaps in `BackupScreen`
  (`src/platform-backup.jsx`; screens, never fixed modals). Two rails: dated
  snapshots on the account (new platform-shared `app_backups` table, applied
  today, owner-only RLS, 10 kept, Restore/Delete) and a file (download / share /
  copy; choose, drop, or paste to restore). Files carry a `paramore-backup`
  envelope so another app's file is refused by name; restores confirm first and
  offer Undo. `store.backups` added to paramore-auth.js.
- **Also fixed:** template sign-in card said "6-digit code"; platform sends 8.
- **Verified:** throwaway scaffold built clean; tip tiers render and open their
  own tagged links; Backup screen opens, refuses a Keeper file, confirms and
  restores a valid paste, Undo reverts; both migrations confirmed via the
  Management API. NOT verified: the account-snapshot rail (needs a real sign-in)
  and file download on an installed iOS PWA.
- **Next (Hunter):** fill `STRIPE_SECRET_KEY` (and `DONATE_URL`) in platform.env,
  then run the tips script once to create the three links;
  set the BMAC page up as one tip jar for all apps. First billing app must do a
  Stripe test-mode purchase end to end — the webhook has not seen a real event.

## 2026-09-01 (later) — Resume rewritten in `public/resume.html`; PDF rebuilt, 2 pages, parser-clean

Hunter said "make some of those changes." `resume.html` is now the single source of
truth; the Figma export on the Desktop is superseded. New PDF at
`public/assets/Hunter-Paramore-Resume.pdf` and a copy at
`~/Desktop/Hunter Paramore - Resume 2026-09.pdf`. **Not committed.**

### Format changes (all verified with `pdftotext` after each build)
- **Wordmark keeps the orange dot but the text layer reads "HUNTER PARAMORE".** The
  markup is `Hunter<span class="gap"> </span>Paramore`; the dot is a CSS box drawn
  inside the real space, not a period glyph. A first attempt (period glyph + negative
  margin) still extracted as one token.
- `--tracking-wider` (0.1em) dropped from `.role` and `.skill-label`; 0.1em split
  words in the text layer, 0.05em does not.
- **Tail is single column** (`.grid-2 { display: block }`). Two columns interleaved
  line-by-line in both `pdftotext` modes.
- Page margins moved to `@page`; the forced page-2 header, fixed footer, and
  `.page` padding are gone in print so content flows. `.job/.project/.cert/.skill-group`
  carry `break-inside: avoid`.
- `.nb { white-space: nowrap }` wraps hyphenated compounds; an extractor drops the
  hyphen when a compound breaks across lines ("end-to-end" became "end-toend").
- Type tightened to fit two pages: bullets 8.6pt/1.4, name 50pt, section gap 12px.

### Content changes
- Headline is now **Product Designer · Design Director · Designer-Developer**
  (Hunter did not choose; this is the job-application framing, easy to flip back).
- Paramore.Design has five bullets: Tree Service (live, crews on iPads), Utah Valley
  Bride (deployed Aug 2026), GolfSheds (fractional product management), brand work.
- Mutual gains the onboarding research numbers (97% / ~80%) and the design system
  (3 brands, 6 themes). Verbs strengthened; "fills me with joy" line cut.
- Projects: SPNKr and Paramore Real Estate dropped for space; Paramore Platform and
  Screenshot Maker added; Checkin notes the 2026 web port; Angel Studios dated 2025
  (from the tax log). Tech 9 still has no date anywhere on disk.
- "Craft" → "Skills"; React/Next.js/TypeScript/Tailwind/Astro added; RevenueCat and
  CleverTap moved out of Engineering; MCP added. Recognition names the Zelda kit.

### Still needs Hunter
- LinkedIn URL (link still points at linkedin.com), phone, and city/state. None found
  on disk, so nothing was invented.
- Tech 9 dates. Cogitech Solutions (2025 1099, $15k) is not on the resume at all;
  unknown what the work was.
- A `.docx` export for portals that prefer it.

## 2026-09-01 — Resume review (no site changes)

Hunter asked for a review of `~/Desktop/Hunter Paramore- Resume2026.pdf` against the
work done since May, plus a read on whether it survives ATS auto-fill. Findings only;
nothing on the site was changed.

### The two resume PDFs are not the same artifact
- The Desktop PDF is a **Figma export** (`/Producer (Figma)`, May 6). Figma embeds
  text as unnamed **Type 3** glyph fonts, so `pdftotext` returns "B uilt", "M utual",
  "Para more" and a scrambled skills block. Auto-fill parsers will see the same thing.
- `public/assets/Hunter-Paramore-Resume.pdf` (Aug 18) is built by `build-resume.sh`
  from `public/resume.html` via headless Chrome. It embeds real CID TrueType fonts and
  extracts cleanly. **This pipeline is the one to keep.** The `@media print` block
  already flips it to the light theme, so the PDF is white, not black.
- Remaining parse defect even in the Chrome build: `letter-spacing` on uppercase
  labels splits words in the text layer ("AI TOO LS FOR SM AL L BUSIN E SS"). Drop
  tracking on anything a parser must read (titles, section headers).
- The two-column tail on page 2 (Craft | Education) interleaves in extraction.
  Stack it for the ATS version.
- The three copies (Figma, resume.html, repo PDF) have drifted in wording. Make
  `resume.html` the single source of truth.

### Content gaps vs work since May (for the rewrite)
Paramore.Design entry names none of: The Tree Service (live, crews using it), Utah
Valley Bride portal (deployed Aug 29, launch hardening), GolfSheds fractional
product-management engagement (approved Aug 24), Sports Transport brand package.
Personal: the Paramore Platform (9 mini-apps on shared Supabase auth), Checkin web
port (Firebase Hosting, Aug 29), Screenshot Maker, SPNKr, Mutual Design System
explorer, Astro portfolio migration, two blog posts. Mutual has research metrics on
the site (97% profile completion, ~80% verification) that the resume never uses.

### Next (needs Hunter)
- Decide the headline: "Product Designer / Design Director" for job applications vs
  the founder framing. Both tracks are active (Tava cheat sheet, Clozd/Veras pages,
  GolfSheds).
- Then: rewrite copy in `resume.html`, add a plain single-column print variant,
  rebuild with `build-resume.sh`, verify with `pdftotext`, and export a `.docx`.

## 2026-08-27 (later still) — PRE gallery photos live; copy corrected

### Copy correction (Hunter's facts)
Original logo is **2010** (he was a design student then; he graduated ~2013, so the
student framing does NOT apply to the 2018 work). Rebrand + WordPress build both
**2018**. Entire site rebuilt again in **2023** on a custom Wix CMS. Timeline meta was
wrong (`2014 – 2018, then ongoing`) and is now `2010 – 2023`. The "changed every sign
in town in one night" line was dropped at his request; the reasoning replaced it —
old black-and-red blended into the landscape, the bright orange reads from down the
street. Page intro 64 words, card 31.

### Gallery
Six photos imported from `Website/Pages/PRE` and optimized: **21 MB -> 456 KB**. The
hanging wall sign has real transparency so it is webp; the rest are opaque jpg. Named
`NN-description` so the folder-driven gallery orders them and derives alt text.
Renders 3x2 at desktop width, 601 KB for the whole page.

### Two files NOT imported — needs Hunter
- `Keychain 3 (1).png` is byte-identical to `Keychain 3.png` (same sha1). Only one used.
- **`IMG_0296-Optimized.JPG` is held back.** It shows the OLD pre-2018 storefront
  branding (the ornate oval mark), not the current orange one, AND it carries a
  third-party watermark — "Optimized by www.ImageOptimizer.net" down the left edge and
  along the bottom. It would make a strong "before" image supporting the writeup's
  argument, but not while watermarked. Needs an unwatermarked original, or a crop.

### Observation, not changed
Three of the six (keychain, blanket, pens) are product shots on **white** backgrounds,
which read as bright blocks against the dark site; the other three sit on contextual or
grey backgrounds. Not touched — that is a design call.

## 2026-08-27 (later) — Image optimization pass. 37MB -> 12MB, homepage 7.4MB -> 1.05MB

`scripts/optimize-images.mjs` (reusable, `--dry` to preview) resizes to display size
and re-encodes per image rather than blanket-converting:
- **opaque -> .jpg** at q85. Four files (PRE hero/cover/icon, GameDesignSystem)
  carried an alpha channel that was never used — `magick -format '%[opaque]'`
  returned True — so flattening them was safe.
- **genuinely transparent -> .webp**. PNG-256 was tested and rejected: it saved less
  *and* banded the illustrated gradients and profile photos inside the Mutual
  screenshots.

Max edge is set by where the image actually displays: cards ~700px so 1400 gives 2x
retina; covers 1600; Mutual gallery cards 900.

### Verified, not assumed
All 68 Mutual gallery files still report `opaque=False`, so transparency survived.
The SPNKr hero was inspected at full size — type, hairline border and diagonal
texture are artifact-free. All 230 built references resolve. 19 live routes return
200 and the live homepage now ships 1078 KB of images.

### Deliberate exclusion
`public/assets/venture-generator-og.png` is skipped by the optimizer. It is
referenced as an absolute `og:image` URL from `Venture-Generator.html`, a passthrough
that must stay byte-identical — and a link to that page has already been shared.
Confirmed live: still `image/png`, still exactly 190777 bytes.

### Bug caught mid-flight (watch for this)
Rewriting references by **bare filename** made PRE's `cover.png -> cover.jpg` rename
clobber four other projects' cover paths, which had become `.webp`. Several projects
share the generic name `cover.png`. References are now resolved against what is
actually on disk. **If the optimizer is re-run, verify covers afterwards.**

### Also this session
Added **Paramore Real Estate** (see previous entry) with a folder-driven gallery at
`public/assets/projects/paramore-real-estate/gallery/` — drop photos in, they appear.

### Still open
- No `PRECover.png` exists; the square hero stands in as that page's cover (1:1 where
  every other project is 16:10).
- `MutualCover.png` / `MutualHero.png` are in the Website folder but NOT wired up; the
  Mutual card still uses the old wide JPEG. Hunter has not asked for that swap.

## 2026-08-27 — Added Paramore Real Estate (live)

Hunter's 450-word writeup from the old site condensed to **64 words** for the page
intro and **30** for the card, matching the range everything else sits in (SPNKr
59/34, Tain 63/29). Kept the beat that carries the story — swapping every sign in
town in one night — and cut the process detail.

### Folder-driven gallery (new pattern)
`src/pages/projects/paramore-real-estate.astro` reads
`public/assets/projects/paramore-real-estate/gallery/` with `fs.readdirSync` at
build time. **Drop photos in the folder and they appear** — no code change.
Sorted by filename, so a `NN-` prefix controls order; the rest of the name becomes
alt text. A README.txt in the folder documents this. Verified with throwaway files.
Worth reusing for the other project pages.

### Open issues
- **No `PRECover.png` exists.** The Website folder only has PREHero and PREIconSq,
  so the square hero currently stands in as the page cover — this page's header is
  1:1 where every other project is 16:10. One file drop fixes it.
- **Homepage is now 7.4 MB of images.** Worst offenders: MutualHero-wide.jpg
  (2.3 MB) and paramore-real-estate/hero.png (2.2 MB). Tested non-destructively:
  resized to 1024px JPEG q82 they are **93-95% smaller** (2252 KB -> 128 KB) with no
  visible loss at display size, since cards never render wider than ~700px.
  Originals untouched pending Hunter's call.
- Hunter also added `MutualCover.png` / `MutualHero.png` (1.9 MB / 3.7 MB) to the
  Website folder. **Not wired up** — the Mutual card still uses the old
  MutualHero-wide.jpg. He did not ask for that swap.

## 2026-08-27 — SPNKr: download CTA under the intro

Added a second "Download for free on GitHub" button to the SPNKr case study, below
the description paragraph, left-aligned with the body text. Points at the same repo
as the existing hero button (`hparamore/SPNKr-gameserver-selfhosted-dashboard`), same
`.btn--primary` style, opens in a new tab.

**Why:** the hero button sits above a full-width cover image, so a reader who scrolls
through the intro has already passed the only call to action. This puts one where the
copy finishes selling the project.

**Where it lives:** inline in `src/pages/projects/spnkr.astro`, inside the default
slot (the `.case-intro` block), NOT in `CaseLayout.astro`. That layout is shared by
Tain, Keeper and Magnet, and its `action` prop renders exactly one button in the hero.
Adding a second prop there would have touched three pages that do not need it. If a
second case study ever wants the same treatment, promote it to a prop then.

**Verified:** dev server, measured left edges of the paragraph and the button — both
at x=16 inside the 68ch column. Screenshot confirms it matches the hero button.

**Note for next time:** on this site `body` carries `overflow-y: auto`, so `body` is
the scroller, not `html`. `window.scrollTo` and `scrollIntoView` do nothing from the
browser tools. Screenshotting something below the fold means setting a tall viewport
with `resize_window` instead of scrolling to it.

### Next
- [ ] Nothing outstanding from this change. Not yet committed or deployed.

## 2026-08-18 (later) — SHIPPED. Astro site is live on paramore.design

New project art (Cover 1920x1200, Hero 2048x2048) landed for five projects. Added
pages for **Tain, Keeper, Magnet**; **Screenshot Maker** is a card-only link-out to
github.com/hparamore/screenshot-maker. **SPNKr** was cut from 2152 words to 136 —
cover, one paragraph, then 16 images in a grid; the full writeup and copy deck are
preserved in `archive/`.

Copy on Tain/Keeper/Magnet is deliberately thin — only Hunter's own taglines plus,
for Tain, detail from his existing blog post. **No roles, stacks or features were
invented.** Each page has a `TODO (Hunter)` marker.

Grid order is now Mutual, Checkin, Mutual Design System, SPNKr, Tain, Keeper,
Magnet, Screenshot Maker, The Tree Service, Game UI Kits. SPNKr had been
`onHome:false` (absent from the homepage entirely) and is now shown on both.

### Deploy — READ THIS BEFORE CHANGING HOSTING
- `.github/workflows/deploy.yml` builds with `astro build` and publishes `dist/`.
- GitHub Pages `build_type` is **`workflow`**. It was `legacy` (serve `main` at root).
  **Reverting it to `legacy` takes the site down** — there is no `index.html` at the
  repo root any more. Same if the workflow is deleted.
- `public/CNAME` carries paramore.design into `dist/`. No DNS change was needed and
  Cloudflare was never used, despite earlier planning.
- First run was green: build 20s, deploy 9s.

### One regression caught in production
The merge deleted `venture-generator.html` (lowercase). It and `Venture-Generator.html`
were byte-identical duplicates, and nothing on the site linked to either — but
`ForPhilo-Venture Generator-HunterParamore.url` points at the **lowercase** URL, which
started 404ing the instant main was pushed. Restored via `git update-index` rather than
the working tree, because writing the file on case-insensitive macOS collides with the
capitalised one. Both casings now return 200. **Both must stay tracked.**

### Verified live
22 routes return 200; all five passthroughs are byte-identical to their local copies;
old `.html` URLs meta-refresh to the clean routes; every hero/cover image serves; HTTPS
cert approved and enforced.

### Next
- [ ] Hunter to write the Tain / Keeper / Magnet copy.
- [ ] Keystatic admin (task 5) — still not installed; the YAML is hand-edited for now.
- [ ] Blog posts are still hand-written pages, not a collection.
- [ ] `src/pages/projects/game-ui.astro` remains an orphan (the card links to Figma).

# Work Status — Paramore.Design Portfolio

## 2026-08-18 — Migrated the site to Astro (phases 1–2 of the CMS project)

Hunter wanted an editor/CMS so he could nitpick content without going through
chat. The blocker: the site had **no content layer** — every word and layout
decision lived inline in 14 standalone HTML files, and no git-based CMS
(Keystatic, Sveltia, Pages CMS, Decap) can attach to hand-written HTML. So the
migration to Astro is the prerequisite, not the goal.

Decisions Hunter made up front:
- **Astro first**, before adding the ready projects (avoids converting them twice).
- **Cloudflare Pages / Netlify**, moving off GitHub Pages, so Keystatic can run in
  GitHub mode and he can edit from a phone.
- **`projects/mutual-design-system.html` is hands-off** — a "site preview", not a
  case study. It is a `public/` passthrough, served byte-identical, permanently
  excluded from the component system.

### What changed
- **`src/layouts/Base.astro`** — the nav, footer, head, and `main.js` that were
  copy-pasted into 14 files now live here once. Active nav state derives from the
  URL. Two props preserve existing variation: `footerMargin` (4 pages carried an
  inline `margin-top` on the footer) and an `after-footer` slot (the mutual/game-ui
  lightbox markup sat after the footer).
- **12 pages ported** to `src/pages/`. Page-scoped `<style>` blocks were kept
  page-scoped via `is:global`, preserving the existing `home-`/`pf-`/`sc-`/`ts-`
  convention rather than converting to Astro scoped styles.
- **Static assets → `public/`** (git tracked all moves as renames, history intact).
- **Originals deleted** only after verification (below). Git history retains them.
- `serve.sh` removed — `npm run dev` replaces it. `package.json` gains dev/build/preview.

### How it was verified (not assumed)
A git worktree was checked out at the pre-migration commit, and each ported page
was compared against its original by **tag+class structure and visible text**,
parsed rather than string-diffed. All 12 pages came back identical; only
whitespace and stripped comments differ. A link checker confirmed all 173 local
asset references resolve. Browser checks confirmed the Mutual gallery (68 images),
the game-ui placeholder path, and the mobile nav drawer on a scrolled page.

### Three real bugs the migration surfaced
1. **Case collision (the serious one).** `/projects/Mutual/` (gallery assets) and
   the `/projects/mutual/` page route are the same path on case-insensitive macOS.
   The build silently merged them, so the local `dist` did **not** match what Linux
   would produce on Cloudflare. Fixed by moving gallery assets to
   `/assets/projects/<name>/`, out of the route namespace entirely.
2. **Runtime-built image paths.** `mutual.html` and `game-ui.html` construct
   gallery `src` values in JavaScript (`'Mutual/' + file`). No static analysis
   catches these; they only fail in the browser.
3. **A bare-relative hero image** (`src="Mutual/MutualHero-wide.jpg"`) that worked
   from `/projects/mutual.html` but 404s from the `/projects/mutual/` directory URL.
   The first link checker missed it because it only validated absolute paths.

### Things confirmed NOT broken (checked and cleared)
- `about` headshot and the Tain wordmark are **commented-out placeholders**, not
  broken images.
- `game-ui`'s empty galleries are intentional — the arrays are empty with example
  comments, and the page renders 16 "Drop in" placeholder tiles by design.
- The SPNKr copy deck still round-trips against the ported `.astro` page; every
  `data-copy` ID resolves. `apply-copy.mjs` had a latent bug (backup filename
  assumed `.html`) — fixed to handle `.astro`.

### Connections / gotchas for next time
- `scripts/port-to-astro.mjs` is a spent one-shot tool, but it **documents every
  path rewrite applied**. Read it before touching asset paths.
- Old `.html` URLs are kept alive via `astro.config.mjs` redirects. They exist in
  the wild (LinkedIn, the Medium post). Do not remove them.
- SPNKr images are committed unoptimized (~11MB). Astro's image pipeline should
  handle this during the content-collection phase rather than resizing originals
  in place — `projects/SPNKr/` may be the only copy.

### Phase 3a (same day) — project cards became a content collection
The 5 projects shared by `work` and `index` were duplicated markup, and had already
drifted: Checkin's description was longer on the homepage, Mutual Design System's was
longer on work. Neither page was authoritative. **The longer variant of each won** —
Hunter should confirm, it is a one-field change in the YAML.

- `src/content/projects/*.yaml` — one file per project, drives both grids.
- `src/components/ProjectCard.astro`, `src/content.config.ts` (zod schema).
- `href` doubles as the internal/external switch: anything starting with `http` gets
  `target="_blank" rel="noopener"` automatically. Per Hunter, linking straight out to a
  live app / Figma / **GitHub repo** is a convention he will keep using, so it is
  first-class rather than special-cased markup.
- SPNKr is on the work grid but NOT the homepage (`onHome: false`). That matches the
  pre-migration state — flag for Hunter, it may just be an oversight.
- Verified by building the previous commit in a worktree and diffing every rendered
  card; only the two intended description merges changed.

**Gotcha:** the Astro dev server cannot HMR a NEW `content.config.ts`. It renders the
grid empty and logs "The collection projects does not exist or is empty". Restart it.
The production build was correct the whole time.

Passthroughs now settled per Hunter: `clozd.html`, `veras.html`, `Venture-Generator.html`,
`resume.html` all keep their exact current form in `public/`, byte-identical, same URLs.
`build-resume.sh` was repointed at `public/resume.html`.

### Open / next
- [x] One-off pages classified — all four are passthroughs, kept exactly as-is.
- [ ] **Needs Hunter:** confirm the two merged descriptions, and whether SPNKr should
      appear on the homepage.
- [ ] **Needs Hunter:** the raw projects to add. Per Hunter these are mostly link-outs
      to sites/GitHub, which the schema now supports — each is one YAML file.
- [ ] `src/pages/projects/game-ui.astro` is an ORPHAN: the "Game UI Kits" card links to
      figma.com/@hparamore, so nothing links to the local page. Delete it or link it.
- [ ] Phase 3: blog + case studies → content collections.
- [ ] Phase 4: Keystatic admin + Cloudflare Pages deploy + DNS repoint.
- [ ] Phase 6: CSS token slider panel (the actual direct-manipulation nitpicking tool
      — worth being clear that a git CMS is form-based and will NOT feel like Squarespace).

> **Related log:** the Mutual design-system explorer here is built *from* the React package at
> `~/Documents/Mutual/Dev & Exports/Design System/Mutual Design System Files/Design System - Web (React)/`,
> which has its own `WORK_STATUS.md` (covers the `/design-sync` to Claude Design + this explorer).

## 2026-07-29 — Blog post: "I Kept Forgetting the Things I Loved…" (Tain) ported from Medium

Hunter asked to re-make his Medium article about building Tain (his media-ranking diary
app) as a post on the site. Pulled the full text from the live Medium post (curl was
Cloudflare-blocked; used the in-app browser) and rebuilt it in the site's blog template.

### What was added
- **`blog/posts/building-tain.html`** — new post, duplicated from the Fable-5 template.
  Dated July 25, 2026 (original Medium publish date). Body is Hunter's prose verbatim
  (em dashes kept — blog preserves his voice, per the standing decision). Medium-only
  artifacts stripped (subscribe widget, "Press enter to view image" lines, read-time
  chrome). Medium's two pull-quote lines became `<blockquote>`s (existing blog style).
  Section headings → h2s in title case (Bebas uppercases visually anyway).
- **`blog/index.html`** — new `.blog-card` on top (newest-first). No cover image yet;
  the card's image slot is an empty surface tile with an in-file comment showing exactly
  what to drop in (`/assets/images/blog/building-tain.jpg`, 4:5).
- **Images NOT ported.** The Medium post has 5 screenshots/graphics. They're not
  downloaded — each spot in the post is a page-scoped `.tain-fig` placeholder (16:9
  surface tile + real caption) with an HTML comment naming the intended file under
  `assets/images/blog/tain/`. Hunter to export/drop them in, or ask Claude to pull them.
- **Page-scoped `.tain-fig` styles** (figure, placeholder, caption) live in the post's
  own `<style>` block — promote to `styles.css` as a shared blog-figure component if a
  future post needs figures too.
- "my last article" in the text now links to `/blog/posts/building-with-fable-5.html`
  (on Medium it pointed at his Medium article; this is the on-site equivalent).

### Verified (local preview)
Blog index card renders (placeholder tile graceful); post renders with 4 h2s, 5 figure
slots, 2 blockquotes, working last-article link; no console errors; no horizontal
overflow at 375px.

### Images landed (2026-07-29, same day)
Hunter pointed at `~/Documents/Claude/Projects/Blog Articles/`. Mapped and imported:
- `MediumHeaderSM.png` → `assets/images/blog/tain/tain-hero.png` (in-post hero, kept PNG)
- `Article 2.png` (4:5 cover card) → `assets/images/blog/building-tain.png` (index card)
- `Article2 - 3.png` → `tain/tain-adding-games.jpg` (comparison-flow figure)
- `Article2 - 2.png` → `tain/tain-categories.jpg` (categories figure)
- `Article2 - 1.png` → `tain/tain-audiobooks.jpg` (audiobooks figure)
The three 2116×1452 screenshot PNGs (~2–2.5 MB each) were resized to 1600w JPEG q85
(~450–530 KB) via sips; Hunter's originals untouched. The 5th Medium image (Tain
wordmark, "Tain. The perfect, short, simple word for this.") was NOT in the folder —
its figure is commented out in the post (`PLACEHOLDER HIDDEN 2026-07-29`) until the
asset is exported to `assets/images/blog/tain/tain-wordmark.png`.
Verified in preview: all 4 images load in the post, card cover renders on the index.

### Open
- [ ] Tain wordmark image → un-comment its hidden figure in `building-tain.html`.

## 2026-07-27 — Mobile nav drawer fixed: clipped height + scrim-on-top (both live-site bugs)

Hunter reported two mobile nav bugs (one via a LinkedIn comment from Chrome/Android, one
from his own testing): (1) with the page scrolled, the open drawer didn't extend down —
menu text rendered illegibly over page content with no background; (2) the dark overlay
scrim sat ON TOP of the drawer, so tapping Blog (or any menu item) just closed the menu
instead of navigating. Both reproduced locally (hit-testing the Blog link returned
`navOverlay`, and the scrolled drawer measured 144px tall instead of full-viewport).

### Root causes (both in `css/styles.css`, both ancestor-of-the-drawer problems)
- **Clipped drawer:** `.nav.scrolled` had `backdrop-filter: blur(20px)`. A backdrop-filter
  makes the element the containing block for fixed-position descendants, so the drawer's
  `top:0; bottom:0` resolved against the ~63px nav bar instead of the viewport.
- **Scrim on top:** `.nav__inner` ran the `nav-fade-in` opacity animation (fill: forwards).
  An animated opacity keeps the element a stacking context, which trapped the drawer's
  `z-index: 200` inside it — so the sibling `.nav__overlay` (z 150) painted above the
  whole drawer.

### Fixes
- Moved the scrolled background + blur off `.nav` onto a new `.nav::before` pseudo-element
  (`z-index:-1`, covers the bar). Blur on a pseudo doesn't affect the drawer's containing
  block. `border-bottom` stays on `.nav.scrolled`. Comment in-file explains why.
- Moved the load fade from `.nav__inner` to `.nav` itself (already a stacking context, so
  it changes nothing structurally). `.nav__inner` no longer creates a stacking context;
  the intended z-order now holds: scrim 150 < drawer 200 < close button 201.
- **`js/main.js`:** close the drawer if the window resizes past 768px while open —
  otherwise `body { overflow: hidden }` stranded and locked page scroll after a
  rotate/resize.
- Bumped the stylesheet cache-buster to `?v=8` on all 10 HTML pages so phones drop the
  cached broken CSS.

### Verified (local preview, Chromium)
- 375px, page scrolled, menu open: drawer spans the full 812px viewport with its surface
  intact; tap on Blog hits the real link and navigates to `/blog/`; tap outside the drawer
  hits the scrim and closes the menu.
- Desktop: nav renders normally; scrolled frosted-bar effect confirmed on `::before`
  (`rgba(10,10,10,.85)` + `blur(20px)`); blog index cards clickable.

### Notes / open
- NOT committed or pushed yet — awaiting Hunter's go-ahead to deploy.
- Hunter mentioned a desktop issue too; desktop nav + blog cards tested fine here, so it
  may have been the same drawer bugs seen in a narrow desktop window — needs Hunter to
  confirm whether anything else is broken on desktop.

## 2026-06-27 — Placeholders hidden from the live site (fill these)

Hunter didn't want bracketed `[placeholder]` copy visible on the live portfolio. Swept
all pages; the four real visible placeholders below are now **commented out** (hidden, not
deleted — un-comment once real content exists). Each is wrapped in a `PLACEHOLDER HIDDEN
(2026-06-27)` comment in-file so it's easy to find. Deployed to paramore.design.

| # | File | What it was | What's needed to restore |
|---|------|-------------|--------------------------|
| 1 | `index.html` (How I Lead) | Pull-quote testimonial `"[Drop in a real quote…]"` / `[Name, Role, Company]` | A one-sentence recommendation (manager/peer/mentee) about craft, systems thinking, or team impact + Name, Role, Company. LinkedIn rec works. |
| 2 | `super-com.html` (tools list) | `<li>[Figma MCP / Cursor]</li>` | Confirm + add the real tools as separate `<li>`s. |
| 3 | `super-com.html` (Evidence) | "Angel Studios…" sentence ended with `[Add one concrete outcome…]` | One concrete outcome: adoption %, components shipped, or time saved. |
| 4 | `super-com.html` (Evidence) | Whole "AI Workflows · Hands-on" card was `[Built/used an AI workflow…]` | A real AI-workflow example (e.g. Figma→interactive flows, or a skill/MCP vs a design system). Restoring this also rebalances the evidence grid back to 2×2. |

False positives left alone: an HTML *comment* about a headshot in `about.html:69` (not rendered),
and legit UI strings ("Placeholder text" token role, "Drop in" drag label) in the project pages.

### Note on the 3-card evidence grid
Removing placeholder #4 left `super-com.html`'s evidence grid at 3 cards in a 2-col layout
(one empty bottom-right slot). Acceptable for now; filling #4 returns it to a clean 2×2.

## 2026-06-27 — Design tooling setup + `/impeccable polish` de-slop pass on homepage

### Summary
Set up a repeatable system to keep Claude-generated UI from looking AI-default, then
ran impeccable's polish on `index.html` (local only — nothing committed or pushed).

### Tooling added (not in this repo)
- **`/art-direction`** — new user-level skill (`~/.claude/skills/art-direction/`). Upfront
  anti-default visual brief; writes ART-DIRECTION.md. Wired into the global scaffolding
  flow in `~/.claude/CLAUDE.md` (step after the Taste Layer worksheet).
- **impeccable** — installed into this project (`.claude/skills/impeccable/`, gitignored).
  Added a PostToolUse design-detector hook (`.claude/settings.local.json`) that flags UI
  slop after Edit/Write on UI files.

### New project files (tracked, at root)
- **PRODUCT.md** — strategic context for impeccable. Register: brand. Audience: skeptical
  hiring managers. Personality: confident/bold. Captures the 4 anti-references.
- **DESIGN.md** — visual system documented from `css/styles.css` tokens (color, type,
  spacing, motion). Includes an AA-contrast warning on the muted grays.

### What changed (`index.html`)
- **"How I Work" section** — replaced 4 identical bordered cards + `01–04` number markers
  (two AI tells: identical card grid + numbered scaffolding for a non-sequence). First tried
  a plain editorial row-list; Hunter found it boring, so landed on an **asymmetric / broken
  grid** (his pick): 12-col grid with uneven spans, varied type scale (77/40/40/58px), and
  staggered vertical offsets, so the four read on a big→small→small→big diagonal. Orange `//`
  marker per item echoes the brand's `//` label-separator motif. New page-scoped classes:
  `.home-caps`, `.home-cap`, `.home-cap__marker`, `.home-cap__name`, `.home-cap__desc`
  (replaced `.home-caps__grid` / `.home-cap__num`). Responsive: 2-up at ≤900px, 1-col at ≤560px.
- **Pull-quote** — removed `border-left: 3px solid accent` (the single most recognizable
  AI side-stripe tell); replaced with an oversized accent Bebas quote mark via `::before`.
- Verified in browser (preview server): both render correctly; impeccable hook reports clean.

### Flagged, intentionally NOT changed (need Hunter)
- **Placeholder copy** — "How I Lead" 3rd paragraph (`[Replace with your own specifics…]`)
  and the entire pull-quote (`[Drop in a real quote…]` / `[Name, Role, Company]`). Did not
  fabricate a testimonial or a mentee. These need real content.
- **`.label` eyebrow on every section** — repeating an uppercase tracked kicker above each
  heading is its own AI-section-grammar tell, BUT `.label` is a shared component used on
  every page. Ripping it out is a site-wide system decision, not a local polish. Left for a
  separate, deliberate call.

### Next steps
- Hunter to drop in a real testimonial + mentoring specifics, then re-polish that section.
- Decide whether to address the per-section eyebrow site-wide.
- Optionally run `/impeccable polish` on other pages (work/about) before pushing.

## 2026-06-24 — Hero rag fix + em dashes removed from homepage

### Summary
Hunter found the hero subtitle's ragged right edge hard to read (jagged + an orphaned
"the room." line) and asked to remove all em dashes. Fixed both on `index.html`.

### What changed (`index.html`)
- **Rag/readability:** widened subtitle measure (60ch → 64ch) and added
  `text-wrap: pretty` to `.home-hero .hero__subtitle` (smooths line breaks / avoids
  orphans). Tightened the subtitle copy slightly.
- **Em dashes removed sitewide-on-homepage:** every `—`/`&mdash;` on `index.html`
  replaced *in context* — asides → commas, list intros → colons, label separators →
  `·` (e.g. "iOS · Swift / SwiftUI"). Verified 0 em dashes remain.
- Gotcha for future: `perl -CSD -i -pe` with a literal `·`/`—` in the program double-
  encodes (writes `Â·` mojibake / fails to match the UTF-8 `—`). Use **byte-mode**
  `perl -i -pe` (no `-CSD`) for literal multibyte chars. Cleaned up one such mojibake.

### DONE — em dashes removed from all portfolio pages (blog left intentionally)
Hunter chose: strip portfolio pages, leave the blog (his writing voice). Swept
`work.html`, `about.html`, `build.html`, `super-com.html`, and all `projects/*.html`
(incl. the 82 in the interactive `mutual-design-system.html`) to **0 em dashes**.
Rules: tech-stack lists → `·`, list intros / subhead labels → `:`, asides → `,`,
title separators → `·`. Verified 0 em dashes on all 9 portfolio pages, no mojibake,
and the interactive design-system page still runs with no console errors.
**Left untouched (by choice):** `blog/index.html` (4) and
`blog/posts/building-with-fable-5.html` (24) — em dashes are Hunter's intentional prose
voice there.

---

## 2026-06-24 — Hero headline finalized: "I learn things by rebuilding them."

### Summary
Iterated the homepage hero headline with Hunter to land on something memorable and
true to him. Rejected "I love making things…" (generic — every designer says it) and
"figuring out how they work" (forgettable). Final: **"I learn things by REBUILDING
them."** ("rebuilding" accented). It's backed by the work directly below it — the Game
UI kits and Mutual design system literally ARE him rebuilding things to understand them.

### What changed (`index.html` hero)
- Headline → "I learn things by `<span accent>`rebuilding`</span>` them."
- Subtitle rewritten to frame rebuilding as his full iterative loop and fold in the
  research/testing/analytics use-cases Hunter wanted: "…ship it, watch how people
  really use it, read the feedback and the analytics, then rebuild the parts that need
  it — until I know *why* they had to change. Usually as the only designer in the room."
- Verified desktop + mobile (375px): no overflow.

---

## 2026-06-24 — Game UI Kits card: real cover art on Work + Home

### Summary
Hunter supplied a real cover graphic for the game UI work
(`assets/images/projects/GameDesignSystem.png`, 1252×1102 — Zelda BotW, Satisfactory/
FICSIT, Raid Rush). Wired it into the existing Game UI card on `work.html` (replacing
the missing `GameUIHero.jpg` placeholder + its onerror fallback) and added the same
card to the homepage Selected Work grid (now 5 cards: Mutual featured, Mutual Design
System, Tree Service, Checkin, Game UI Kits).

### Notes
- Card retitled "Game UI Kits" (label "Personal Work // Game UI Kits"); description now
  surfaces the credibility line: "The Zelda kit was featured on the Figma community
  homepage." Aspect ratio set to 1252/1102 to match the asset. Image verified loading.

---

## 2026-06-24 — Removed design.html; folded key pieces into homepage

### Summary
Deleted the standalone `design.html` capabilities page and moved its three strongest
blocks onto the homepage instead (Hunter's call — cleaner than a separate page that
repeated the same themes). Reverted the site nav back to **Home / Work / About / Blog**.

### What changed
- **Deleted `design.html`.** No dangling references remain (verified).
- **Nav reverted** — removed the `Design` item from every page: `index.html`,
  `work.html`, `about.html`, `blog/index.html`, `build.html`, `super-com.html`, and
  `projects/{game-ui,mutual,the-tree-service}.html`. Back to 4 items. (`For Business`
  footer link stays.)
- **`index.html` gained three sections** (CSS ported from the old `pf-` blocks,
  renamed `home-`): a **How I Lead** callout (`.home-callout`), a **pull-quote /
  testimonial** (`.home-pullquote`), and the **Toolkit** (`.home-toolkit`, 3 cols:
  Design / Build / Lead). The callout copy was softened toward Hunter's voice
  ("…the best part is watching the work get better because someone else ran with it").
- **Homepage section order now:** Hero → Selected Work → How I Work (4-up) → How I
  Lead + pull-quote → Toolkit → Worked With → About → Get In Touch.
- **Rewired links:** hero "How I work" button and the old deep-dive link now point to
  the on-page `#how-i-work` anchor (added to the How I Work section) instead of the
  deleted page.

### Open items for Hunter (carried over — now live on the homepage)
- [ ] Fill the `[…]` placeholders in the How I Lead callout (a real mentoring example)
      and the pull-quote (a real testimonial + Name/Role/Company).
- [ ] Email still inconsistent: homepage `hparamore@gmail.com` vs `about.html`
      `hello@paramore.design`.

---

## 2026-06-24 — Homepage hero: voice + layout rework

### Summary
Reworked the new homepage hero twice based on Hunter's feedback. (1) **Voice** — the
original "I design the whole product and the system it runs on" read as boastful;
rewrote it in a curious-maker, learning-and-sharing tone. (2) **Layout** — it felt
"centered but stacked." Root cause: the global `.hero` is `display:flex`, which made
its inner `.container` shrink-wrap and center (only 782px wide, pushed right) while
every other section is full-width left-aligned. Fixed to a hard-left single-column
hero with momentum (Hunter chose this over a split/image or a "Currently" panel).

### What changed (`index.html`)
- **Headline** now: "I love making things — and figuring out how they **work**."
  Subtitle reframes the Mutual stat as delight ("…which still amazes me") instead of
  a brag, and ends on "sharing what I learn as I go."
- **Hero layout (scoped `.home-hero`):** added `.home-hero .container { width:100% }`
  to cancel the flex shrink-wrap so the hero left-aligns like every other section;
  un-capped the headline (`max-width:none` + `font-size: clamp(text-4xl, 6.6vw,
  text-6xl)`) so it runs wide across 2 lines instead of stacking to 4; explicit
  `<br>` after "and" for the line break; reduced hero top/bottom padding and added
  `.home-hero + .section { padding-top: var(--space-xl) }` to pull Selected Work up
  so the first card peeks into the hero (momentum).
- Verified desktop (1280) and mobile (390): left-aligned, 2-line headline, work
  peeking, no horizontal overflow.

### Open / next
- Hunter flagged the confident tone may need softening sitewide too — esp.
  `design.html` ("I own the whole surface", "most of a design team in a single hire").
  Offered to apply the same voice pass there.
- Still pending: hero image (optional now that Option C needs none), testimonials,
  Mutual PAR case study.

---

## 2026-06-24 — Site reframe: portfolio-first, business pitch demoted

### Summary
Reframed the whole site from a "for hire / AI tools for small businesses" sales
funnel into a **personal design portfolio**. The homepage was the main culprit —
it was 100% a business pitch. We moved that pitch to its own page and rebuilt the
homepage as a portfolio front door about Hunter.

### What changed
- **NEW page `build.html`** — the old `index.html` business pitch, moved intact
  (hero, problem strip, recent builds, solution cards, industries, process, trust,
  big CTA). Nothing lost. Title now "For Business — AI Tools, Custom-Built". Nav and
  footer aligned to the new site-canonical set. Internal anchors (#services,
  #contact) still resolve within the page.
- **`index.html` fully rewritten** as a portfolio home (first-person, portfolio
  voice, not sales). Sections: personal hero ("I design the whole product — and the
  system it runs on"), Selected Work (4 cards: Mutual featured, Mutual Design System,
  Tree Service, Checkin), a "How I Work" capabilities glimpse (4-up: Systems / Craft /
  Mentoring / 0→1) linking to `design.html`, a "Worked With" brands strip, an About
  teaser, and a soft "Get In Touch" closing (no "book a call" sales CTA).
  - NEW page-scoped `home-` style block (self-contained, same convention as `pf-`/
    `sc-`/`ts-`): `.home-caps`, `.home-cap`, `.home-brands`, `.home-about`,
    `.home-closing`. Reuses global `.hero*`, `.project-card`, `.btn`, `.label`.
- **Site-canonical nav** is now **Home / Work / Design / About / Blog** — applied to
  `index.html`, `work.html`, `design.html`, `about.html`, `blog/index.html`
  (added the new **Design** item; reordered it on `design.html`).
- **Site-canonical footer** now leads with a **For Business** link to `build.html`,
  then LinkedIn / Dribbble / GitHub — applied to the same five pages plus `build.html`.

### Decisions
- **Business pitch demoted, not deleted** (Hunter's call) — preserved on `build.html`,
  reachable from every footer, so the client/lead-gen angle survives without making
  the site read as a sales page.
- **Home = portfolio front door; `design.html` = the deep capabilities dive.** Two
  layers, minimal duplication — the homepage's "How I Work" strip is a teaser that
  links into the fuller page.
- **"For Business" lives in the footer, not the primary nav**, to keep the top-level
  experience portfolio-forward. Easy to promote to nav later if desired.
- No new tokens; everything drawn from existing `:root`. Verified the new homepage
  renders (nav, 4-up caps grid, brands, footer, closing all correct) via preview.

### Open items for Hunter
- [x] DONE — Swept canonical nav (+ Design) and footer (+ For Business) onto
      `projects/game-ui.html`, `projects/mutual.html`, `projects/the-tree-service.html`,
      and `super-com.html`. `projects/mutual-design-system.html` intentionally left
      alone (it's a self-contained interactive token explorer with its own chrome).
- [x] DONE — Mobile verified at 390px on `index.html` and `design.html`: no
      horizontal overflow; grids collapse correctly (caps/toolkit → 1 col, stats/pillars
      as designed).
- [ ] `about.html` contact still uses `hello@paramore.design`; homepage/closing uses
      `hparamore@gmail.com`. Pick one canonical contact email site-wide.
- [ ] Still worth doing: fill the `[…]` placeholders on `design.html` (mentoring
      story, testimonial, mentored count) and rebuild the **Mutual** case study into
      the anchor senior-grade story.

---

## 2026-06-17 — Mutual Design System live token explorer (`projects/mutual-design-system.html`)

### Summary
Built a standalone, interactive showcase of the **Mutual design system** (sourced from
`~/Documents/Mutual/Dev & Exports/.../Mutual Design System Files/Design System - Web (React)`).
The thesis it's designed to prove: *this design system was authored to be machine-readable,
so an AI agent can assemble correct, on-brand, accessible UI from it without a human.* The
whole page re-themes live across **3 brands (Mutual / Ark / ToNite) × 2 modes (light/dark)**
= 6 themes, all from one ported token layer.

### What changed
- **NEW page `projects/mutual-design-system.html`** — single self-contained file (inline
  CSS + JS, no build, GitHub-Pages-safe). Sticky control bar (brand pills, light/dark, and
  an **"AI view"** toggle). Sections: 01 Color, 02 Typography, 03 Spacing/radius/icon sizes,
  04 **live WCAG contrast validation** (computed in-browser per theme, AA/AAA/FAIL badges —
  honestly flags Mutual-dark destructive button at 2.52:1), 05 Components (buttons, chips,
  banners, dialog — all token-driven), 06 "Why this is built for AI" with three tabs:
  resolved-token JSON (regenerates per theme), an agent system-prompt contract, and the same
  tokens in React/Swift.
- **Ported tokens verbatim** into the page's JS from `tokens/colors.ts`, `semantic.ts`,
  `typography.ts`, `spacing.ts` and the `ThemeProvider` semantic-derivation logic. Source
  files were NOT modified — this is a read-only consumer of them.
- **NEW fonts** copied to `assets/fonts/mutual-ds/` (Goldman Sans weights, Gramatika Black,
  DM Sans, DM Serif Display). Inter loaded from Google Fonts. `@font-face` declared so the
  page renders in each brand's real typeface.
- **NEW dev-only** `.claude/launch.json` + `.claude/static-server.mjs` (tiny Node static
  server on :4321) for local preview — Xcode's python3 http.server is sandbox-blocked.

### Decisions
- **Self-contained single file** (vs. wiring React/Vite) so it deploys on the existing
  static GitHub Pages site with zero tooling and reviews instantly.
- **Whole page follows the active theme** (bg/text/surfaces) rather than a neutral chrome —
  switching brand/mode transforms everything at once, which is the most visceral proof the
  semantic layer works.
- **Live contrast left honest** — failing pairings show FAIL rather than being hidden;
  reads as real engineering, not a marketing mock.

### Linked from portfolio
- **Added a project card in `work.html`** (after the Mutual featured card): label
  "Design System // Built for AI", links to `/projects/mutual-design-system.html`.
- **NEW card image** `assets/images/projects/mutual-design-system.svg` — a hand-built SVG
  poster (Mutual-dark palette, sample button/chip shapes, a token-JSON line) rather than a
  raster screenshot, so it stays crisp and lightweight. Uses the same `onerror` surface
  fallback as the Game UI card.

### Open questions / next steps
- Not added to `index.html` homepage grid yet (only `work.html`). Add if it should be
  front-and-center.
- Could grow a proper case-study intro wrapper if it becomes a featured piece.
- Verified locally via preview: explorer (all 3 brands, both modes, AI tabs, no console
  errors), work.html card (correct link + image loads), SVG poster render.

---

## 2026-06-17 — DS explorer: copy reframe, light poster, icon library tool

### What changed
- **Copy reframe** across explorer + card + poster: dropped "built to be read by machines"
  (too on-the-nose) for framing that names both audiences — "engineers & AI agents build
  from it / build from one source." Touched hero eyebrow, hero body, section 06 title +
  desc, AI-panel heading, `work.html` card label + description, SVG eyebrow.
- **Card poster `mutual-design-system.svg` → Mutual LIGHT theme** (was dark): white surface,
  navy eyebrow, light-mode brand colors, pink CTA, token line shows `#F60063` / `4.12`.
- **NEW: Icon library section (07)** in the explorer. Searchable grid, size seg (16/20/24/32),
  "Tint to theme" toggle (rewrites hardcoded fills/strokes → `currentColor` so icons take the
  active theme's text color), click-any-icon-to-copy-SVG. Search re-renders only the grid so
  the input keeps focus. Section **auto-hides** when no manifest is present.
- Icons load from `assets/icons/mutual.icons.json` (`{count, icons:[{name,svg}]}`), fetched
  at runtime; 404 is caught silently.
- **NEW generator** `.claude/gen-icon-manifest.mjs` — scans `assets/icons/mutual-src/` for
  SVGs (one per file, filename = name, strips `ic-`/`ic_`), minifies, writes the manifest.
  `assets/icons/mutual-src/README.md` documents the drop-and-generate flow.

### Verified
- Light poster render; icon gallery end-to-end with 6 temp sample icons (tint in light AND
  dark, live search filter `2/6`, untint restores original fills, copy works) — then temp
  icons + manifest removed so the section ships hidden until real icons land. No console errors.

### Icons — LANDED (real Mutual set)
- Source: `…/Mutual Design System Files/Icons/` (nested `Small/Large/Large` = 172 large 30×30,
  `Small/Small` = 174 small 20×20, + 1 lone Attendance Large). Copied into the repo at
  `assets/icons/mutual-src/{large,small}/` so the page is self-contained (no dependency on
  Hunter's local Mutual path).
- **Generator rewritten** (`.claude/gen-icon-manifest.mjs`): scans both folders, **normalizes
  every color to `currentColor`** (fill + stroke, attribute + inline `style`, including the
  `color(display-p3 …)` decls that were overriding fills — that was the recolor gotcha) so the
  whole set tints uniformly; derives a clean base name (drops `_L`/`_S`, trailing export dups
  like " 30"), and **groups large+small under one entry**. Output schema:
  `{count, icons:[{name, token:"icon/Name", large:<svg>|null, small:<svg>|null}]}`.
  Result: **199 icons** (143 both sizes, 27 large-only, 29 small-only). Manifest ~571 KB.
- **Explorer icon section upgraded:**
  - Large 30 / Small 20 size toggle; per-tile dots show which sizes exist (falls back to the
    other variant when the selected size is missing).
  - **Tint**: 7 theme-aware preset swatches (Ink/Brand/CTA/Success/Error/White/Black) + a
    native color picker. Tinting just sets the grid container's CSS `color` (icons are
    `currentColor`) — instant, no tile rebuild.
  - **Click copies the token** (`icon/Bell`) — PascalCase to match asset names, the reference
    a dev or AI agent uses to pull the icon.
  - Grid tiles cached by size+query so theme switches don't rebuild 199 SVGs.
- Verified via DOM: 199 tiles, 9-col grid, presets + custom picker recolor live, size toggle
  swaps viewBox (30→20), search filters (`1/199` for "bell"), tint+filter persist across
  theme switch, click-copy fires the token. No console errors. (Preview screenshot tool was
  resetting scroll, so verification was geometry/computed-style based.)

### Icon toggle fix (follow-up)
Hunter reported the Large/Small toggle felt broken: some icons scaled, some didn't, some
vanished. Root causes + fixes:
- **`sizeSvg()` stripped width/height from EVERY element**, including inner `<rect>` — collapsed
  the ~10 rect-built icons (Bookmark, Premium, Cost, UnArchive, DistanceGlobal, …). Fixed to
  rewrite only the root `<svg>` tag.
- **Wrong control model:** Large/Small swapped the *master artwork* but rendered both at one
  fixed px, so the toggle just swapped drawings with different built-in padding (looked like
  random scaling / no-change). **Replaced with a uniform display-size scaler (20/24/32/48px,
  default 32).** Auto-picks the sharper native master for the chosen size (`pickVariant`:
  <25px → small master, else large), falls back when one is missing → **nothing disappears**,
  everything scales uniformly. L/S dots remain as availability info.
- **Parser cleanup** in the generator: strip Figma dup suffixes (`-1`, `_2`), PascalCase across
  separators. Fixed mangled names (`GIFL-`→`GIF`, `HometownS-`→`Hometown`, `Music-note`→
  `MusicNote`). Now **198 icons**, no malformed names, GIF/Gift kept distinct.
- Verified: rect icons render real geometry; glyphs measure 20/48px at those settings; tile
  count constant (198) across all sizes; tint flows to fixed icons (Bookmark → solid CTA pink
  via currentColor); no console errors.

### Icon rendering fixes (round 2)
Two reported glitches, both in the source SVGs, fixed in the generator's `normalize()`:
- **WardHop rendered as a plain circle.** It's a transparent-disc-with-knockout icon: a
  `white` circle backing + an `evenodd` path that carves the glyph out of the disc.
  Normalizing white → currentColor made disc and backing the same color, erasing the
  knockout. Fix: **white (fill & stroke) → `transparent`** so the cut-out reads. This also
  improves the other knockout icons (Bookmark, Premium, Cost, EditField, UnArchive,
  DistanceGlobal, InstagramOutline, BookmarkCheck/X) — now proper negative-space, still
  single-color.
- **Undo broke at larger sizes.** `Undo_L` path data contained corrupt `L-nan -nan`
  segments from the Figma export (`Undo_S` was clean — that's why only large sizes broke).
  Fix: **strip `L-nan -nan` line-to segments** (each is followed by a valid command, so safe).
  Same corruption silently affected `PhotoStack_L` and `Ethnicity_L` — fixed too.
- Verified: all four render with finite, sane bounding boxes at 48px; WardHop circle is
  `transparent` + path `currentColor`; 198 icons, no console errors.

### Icon rendering fix (round 3) — white "paper"
- **Verify lost its checkmark at small sizes.** `Verify_S` is a filled disc with the check
  drawn as a `stroke="white"` on top (foreground), whereas WardHop etc. use white as a
  knockout *backing*. The round-2 rule (white → transparent) erased Verify's check.
- Fix: map white (fill + stroke) → **`var(--icon-paper)`**, a CSS var set on the icon grid to
  the tile background (`surfaces.elevated`). Backings blend into the tile (read as cut-out);
  foreground marks read as paper-colored on the tinted shape. Adapts to theme + tint
  (verified light: ink disc / white check; dark: near-white disc / dark check). 11 icons use
  the paper var; no leftover literal white.

### "AI view" reworked into a live inspector (the wow moment)
The old toggle only revealed a low-contrast token chip on color swatches (dark-on-dark,
same-hue = unreadable). Hunter wanted it to be a "woah, that's awesome" feature. Replaced it
with a **live inspector overlay**:
- Flip on **AI view** → the whole page becomes hoverable. Mousing over ANY element pops a
  floating card showing its **token name, resolved value (with color chip), WCAG contrast
  badge where relevant, and a one-line "what an agent does with it"** note. The hovered
  element gets a brand-colored highlight ring.
- Makes the thesis literal: every pixel is wired to a named token, and here's the
  machine-readable record. **265 elements tagged** with `data-ai` across colors, type ramp,
  spacing/radius/icon-size, components (buttons + chips, incl. live contrast), and all icons.
- Inspector card uses `surfaces.elevated` bg + brand border/text → always legible on every
  theme (fixes the dark-on-dark complaint). Follows cursor, clamps to viewport, rebuilds
  content only when the hovered element changes (cheap on mousemove).
- Implementation: `ai(obj)` helper emits `data-ai='<json>'`; one delegated `mousemove`
  listener drives `showInspector`/`hideInspector`; toggle also flashes a hint pill
  ("Hover anything — see the token an agent reads"). Hero tip updated to point at it.
- Verified via DOM: swatch→`brandPrimary`(+chip), CTA→`semantic.buttonPrimary`+`4.12:1`
  badge, type row→`type.h1`, icon→`icon/…`; hides over untagged elements; toggle-off clears
  highlight; legible in dark (bg `rgb(37,37,41)`, brand-blue text). No console errors.
  (Preview screenshot tool still won't capture this page — verification was DOM-based.)

### Rows / list components ported (new section 06)
Investigated whether the form-ish components (fields, toggles, pickers, selectors) exist.
Finding: React export has none; Swift export has a comprehensive `GroupedRow` (533 lines) that
IS most of them — they're row variants, not separate components.
- **Ported `GroupedRow` + `SectionHeader` + `RowDivider`/`FullWidthDivider`** from the SwiftUI
  source into the web showcase as new section **06 — Components / "Rows, toggles, steppers &
  lists."** Covers: single-line (40px) navigation rows, two-line (50px) detail rows w/
  `fieldText`, and trailing variants — text, button, **toggle (primary/accent, live)**,
  **stepper (0–10, live)**, violator, badge count, badge dot, chevron; leading icons; section
  headers (small/medium/large) and indented/full dividers. All token-driven (verified: Ark
  switch re-themes toggle to `#394C9B`).
- Layout constants match Swift (heights 40/50, 20px pad, 16 icon-gap, 12 trailing-gap, divider
  `grey100` indent 54). Toggles/steppers wired via delegation; inspector tags rows `GroupedRow`.
- Sections renumbered: 06 Components(rows) · 07 The point · 08 Icon library. 17 rows render,
  no console errors.
- **Gap noted:** row `fieldText` is a display value/subtitle, NOT an editable text input. True
  text-entry fields are specced in Hunter's Figma but not in code → net-new if wanted later.

### AI handoff prompt — BUILT
Top-of-page panel (`#handoff`) that's hidden until **AI view** is on, then reveals at the very
top and pushes the page down (per Hunter's ask) via a `max-height` expand animation. So the AI
toggle now does two things: reveal this panel + enable the hover inspector.
- Contents: eyebrow + title + sub, a scope tab row (**Full system** / **Tokens only**), the
  generated prompt in a scrollable `pre.code`, **Copy prompt** + **Download .md** actions, a
  3-step strip, and a `~N tokens · React` counter.
- `buildHandoffPrompt(scope)` generates a **self-contained React seed prompt** from the live
  data: file structure, all 6 themes' colors (full `THEMES` JSON), type scale, spacing/radius/
  iconSize, the semantic-derivation rules in pseudocode, a ThemeProvider spec, (full scope
  only) component specs incl. GroupedRow, then non-negotiable rules + "build a catalog, confirm
  6 themes, then build what I ask using only this." ~3.1k tokens full / less for tokens-only.
- Copy → clipboard + friendly toast ("Prompt copied — paste into your AI"); Download → `.md`
  blob (`mutual-design-system.prompt.md`). `copy()` now truncates long text in the toast.
- React-only v1 (truthful — source exists). SwiftUI = future tab; Compose = skip.
- Verified: hidden by default, shows on toggle, prompt has colors JSON + GroupedRow, tokens-
  only scope drops components, copy toast correct, no console errors.

### Deploy + cleanup (2026-06-18)
- Pushed everything live to `paramore.design` (merged remote blog work cleanly). Mutual DS
  explorer + work card confirmed 200.
- Removed the unused `projects/TreeService Assets/` folder from tracking (it's raw source —
  live pages use `assets/images/projects/`); it had a 95MB `.psd`. Added `.gitignore` rules
  (`*.psd`, folder, `*.zip/.url/.webloc`, `.claude/`). Kept files locally.
- **NOTE:** the 95MB `.psd` is removed from the working tree but STILL in git history
  (commit d33732a). Fully purging it from GitHub needs a history rewrite + force-push —
  not done (awaiting Hunter's ok).
- Fixed: row dividers in dark mode showed the darker page bg through the 54px left indent —
  gave `.rows-group` the elevated surface color so the gap matches the rows.

### Open / notes
- Token format is `icon/Bell`. Easy to switch to `Bell`, `icon.bell`, `MutualIcon.bell`, etc.
- Icon color model: main shape = `currentColor` (the tint); "paper" areas (knockouts +
  contrasting marks) = `--icon-paper` (tile bg). Two-channel, but both controllable.
- AI view is hover-driven (desktop). On touch it does nothing special — fine for this
  showcase; could add tap-to-inspect later if wanted.

---

## 2026-06-17 — Hiring-focused design portfolio page (`design.html`)

### Summary
Added a new public, hiring-focused capabilities page that reframes Hunter as a
**senior/staff product designer** — not the "I'll build your business a thing"
service pitch the homepage leads with. Goal: a recruiter or design leader scanning
for 2–5 minutes should immediately read Hunter's *level* (systems, craft, mentoring,
0→1 solo) and leave feeling they'd be missing out. Decision was to keep the business
homepage as-is and build a **separate dedicated page** (chosen over reworking the
homepage or a "two-door" chooser).

### What changed
- **NEW page `design.html`** at repo root. Public (no `noindex`). Structure follows
  the research-backed senior-portfolio skeleton:
  1. Hero — positioning line ("I own the whole surface — system, craft, and the team")
     + meta row (Discipline / Experience / Range / Status) + lede grounded in the
     Mutual story.
  2. Stat strip — 12 yrs · 40K+ marriages · #1 app · [N mentored placeholder].
  3. Capability pillars (2×2) — Design Systems, Craft, Mentoring & Leadership, 0→1 Solo.
  4. Selected work — reuses global `.project-card`/`.project-grid` (Mutual featured,
     Tree Service, Game UI) so cards match `work.html` exactly.
  5. Mentoring/leadership callout + pull-quote/testimonial block (the strongest staff
     signal, currently invisible elsewhere on the site).
  6. Toolkit — Design / Build / Lead columns.
  7. Closing CTA → email + work.
- **NEW page-scoped styles (`pf-` prefix)** in an inline `<style>` block, same
  convention as `sc-` (super-com) and `ts-` (Tree Service). Components: `.pf-lede`,
  `.pf-head`, `.pf-stats/.pf-stat`, `.pf-pillars/.pf-pillar`, `.pf-callout`,
  `.pf-pullquote`, `.pf-toolkit`, `.pf-closing`. **None promoted to `styles.css`** —
  page-local for now; several (`.pf-stats`, `.pf-pullquote`) are good promotion
  candidates if reused on case-study pages.
- **Nav**: `design.html`'s own nav adds a "Design" item between Home and Work. The
  OTHER pages' navs were left untouched — so the page is currently only reachable by
  direct URL. See open items.

### Decisions
- **Separate page, not a homepage rewrite** — keeps the business front door intact
  while giving job applications a clean, single shareable URL.
- **No fabricated metrics** (per global rules + precedent set by `super-com.html`).
  Only facts already live on the site are stated as fact (Mutual: co-founder/sole
  designer, 10 yrs, #1 LDS dating app, 40K+ marriages; Tree Service: 4 SaaS tools
  replaced, solo in 3 weeks; 12 yrs; Angel Studios brand/systems). Everything
  unverified is a bracketed `[…]` placeholder.
- Drew entirely from existing `:root` tokens — no new colors/type/spacing.

### Open items for Hunter
- [ ] Fill the `[…]` placeholders: mentoring example (pillar 03 + callout), the
      `[N]` mentored stat, a real pull-quote/testimonial + attribution, and the
      hero "Status" line (or delete it).
- [ ] Decide whether to add the "Design" nav link to the *other* pages
      (`index.html`, `work.html`, `about.html`, `blog/index.html`) so it's
      discoverable, or keep it URL-only for sharing with recruiters. One-line edit
      per page if yes.
- [ ] Next strongest move: rebuild the **Mutual** case study into the anchor
      senior-grade story (business problem + metric → role/team → hard-decision
      narrative → craft evidence → quantified outcome → reflection).
- [ ] Consider promoting `.pf-stats` / `.pf-pullquote` into `styles.css` and reusing
      on case-study pages.

---

## 2026-06-17 — Super.com application page (`super-com.html`)

### Summary
Added a private, role-specific positioning page for Hunter's application to the
**Staff Product Designer, Design Systems** role at Super.com (owns their "Atlas"
design system). Built to match the site design system exactly. Companion to a
cover-letter outline kept in the session outputs (not committed to the repo).

### What changed
- **NEW page `super-com.html`** at repo root. `noindex` meta so it stays out of
  search; not linked from nav/work (Hunter can share the direct URL with his
  contact / recruiter).
- Reuses existing components: `.nav`, `.project-hero` (+ meta items), `.label`,
  `.section`, `.container`, `.btn`, `.footer`, and `js/main.js`.
- **NEW page-scoped styles (`sc-` prefix)** in an inline `<style>` block,
  following the same convention as the `ts-` block on `the-tree-service.html`.
  Components: `.sc-lede`, `.sc-head`, `.sc-pillars/.sc-pillar` (3-up cards,
  one `--edge` accent variant), `.sc-callout` (AI differentiator), `.sc-evidence`,
  `.sc-toolkit`, `.sc-closing`. **None promoted to `styles.css` yet** — left
  page-local since they're application-specific. Promote if reused.

### Decisions
- **Lead angle:** design-systems depth, with AI fluency (Anthropic/OpenAI APIs,
  Claude Code, agents) as the differentiator — the role's headline ask is making
  Atlas "AI-ready," a combo most DS candidates can't speak to.
- **No fabricated metrics.** Bracketed `[…]` placeholders mark where Hunter must
  insert real numbers/stories (Angel Studios outcome, an AI-workflow proof point,
  Figma MCP/Cursor confirmation).
- Tokens/typography untouched — page draws entirely from existing `:root` tokens.

### Open items for Hunter
- [ ] Fill the `[…]` placeholders (one concrete metric + one AI-workflow story).
- [ ] Confirm Figma MCP / Cursor claim before publishing.
- [ ] Gaps to address in the letter: WCAG specifics, a named 0→1/version-change
      story, doc tooling (Storybook/ZeroHeight/Supernova).
- [ ] Decide whether to link the page anywhere or keep it URL-only.

---

## 2026-06-16 — Blog index: featured card layout + remove Hello World

### Summary
Upgraded the blog index from text-only links to a featured horizontal card
layout (hero image + title + subtitle + excerpt). Added the first article's
cover image. Removed the Hello World placeholder post entirely.

### What changed
- **NEW component `.blog-card`** (+ `.blog-cards` wrapper) in `css/styles.css`,
  added after the `.blog-post__body` rules. Horizontal layout: image (~38%, 4:5
  aspect, object-fit cover) beside body (category label, date, Bebas title,
  subtitle, 3-line clamped excerpt, accent "Read article →"). Hover: lift +
  image zoom + accent border. Built ENTIRELY from existing tokens — no new
  colors/spacing/fonts. Mobile (<=768px): image stacks on top, title drops to
  --text-2xl. Old `.blog-post-link` / `.blog-list` left intact for future use.
- **`blog/index.html`** — replaced `.blog-list` with `.blog-cards` containing
  one `.blog-card` for the Fable post. Includes a comment block explaining how
  to duplicate the card for future posts. Bumped CSS cache to `?v=7`.
- **`assets/images/blog/`** — NEW folder. Added `building-with-fable-5.jpg`
  (1080×1350, 4:5) — Hunter's designed cover graphic.
- **Removed** `blog/posts/hello-world.html` and its index link.

### Decisions / notes
- Layout = horizontal (Hunter chose) because the cover image is 4:5 portrait;
  fits beside text with no crop. For future STACKED/top-image cards, a landscape
  (~16:9) export would be needed.
- Card image aspect is locked to 4:5 (object-fit cover) for consistency, so
  future covers can be any ratio and still align.
- OPEN ITEM for Hunter: the cover graphic has the article title baked in, so the
  title shows twice (in the image + as card text), and the image's own subtitle
  ("The Hidden Debt Behind a One-Shot Game Prototype") differs from the card's
  text subtitle. Looks editorial/magazine-style as-is; can dedupe if preferred.
- Image graphic bg is near-black (#1A1A-ish) so it blends with the card surface;
  consider a textless cover or a subtle image border if more separation wanted.

### Git / publishing
- Published via GitHub web uploader (sandbox still can't run local git) as 4
  commits to `main`: (1) hero image, (2) styles.css, (3) blog/index.html,
  (4) delete hello-world.html. GitHub Pages auto-deployed; verified live.
- Stale `.git/index.lock` from the earlier session may still exist locally —
  `rm -f .git/index.lock` before next local commit.
- Local `blog/posts/hello-world.html` could NOT be deleted from the sandbox
  (mount blocks unlink); it's deleted on the remote, so a local `git pull` will
  remove it. This WORK_STATUS update is local/uncommitted.

## 2026-06-16 — Blog Post: "It's Easy to Have AI Build Things That Look Finished"

### Summary
Added Hunter's second blog post — a first-person piece about building a card game
prototype with Claude Fable 5, and the lesson that AI builds things that *look*
finished while skipping foundational engine/tooling work ("debt work").

### What changed
- **`blog/posts/building-with-fable-5.html`** — New post. Duplicated the
  `hello-world.html` template exactly; no new components or styles. Reused
  `.blog-post__header`, `.blog-post__body`, `.container--narrow`, nav, and footer.
  Added five `<h2>` subheads to break up the long-form body for web readability.
- **`blog/index.html`** — Added a `.blog-post-link` entry at the top of the list
  (newest-first), above "Hello World".

### Decisions
- **Title** = the thesis line, "It's Easy to Have AI Build Things That Look
  Finished" (chosen from 5 options as the strongest hook). Easy to swap — it's the
  `<title>`, the `<h1>`, and the index link text.
- **Date**: June 16, 2026. **Slug**: `building-with-fable-5.html`.
- **Voice preserved** — kept Hunter's trailing "...", em-dashes, asides, and
  "like crack" line; edits were grammar, paragraph breaks, and de-duplicating the
  Figma section only.
- **No new design-system components** — fully reused existing tokens/classes.
- A trimmed LinkedIn version also exists (in the chat / outputs), not on the site.

### Git / publishing
- Sandbox couldn't run local git (mount blocks deleting `.git` lock/temp files),
  so published via GitHub's web uploader in two commits directly to `main`:
  (1) `building-with-fable-5.html`, (2) `index.html`. GitHub Pages auto-deployed.
- A stale empty `.git/index.lock` was left in the local repo by the failed git
  attempt — delete it with `rm -f .git/index.lock` before next local commit.
- Left ALL pre-existing uncommitted local work untouched (`work.html`,
  `WORK_STATUS.md` Game UI entry, untracked `projects/game-ui.html`, Venture
  Generator files, `TreeService Assets/`). This WORK_STATUS.md update is also
  local/uncommitted — commit it whenever you next push.

## 2026-05-20 — Game UI Page

### Summary
Added a new portfolio page showcasing three game UI studies (Zelda: Breath of the
Wild, Satisfactory, Raid Rush) from Hunter's Figma community profile.

### What changed
- **`projects/game-ui.html`** — New case study page. One page, three sections
  (one per game), each with its own gallery grid driven by a filename array
  (same pattern as `mutual.html`). Shared lightbox at the bottom. Closing CTA
  links out to `figma.com/@hparamore`.
- **`work.html`** — Added a fourth project card linking to `game-ui.html`.
  Card uses `onerror` fallback so it gracefully renders an empty grey tile
  until `GameUI/GameUIHero.jpg` is added.
- **`projects/GameUI/`** — Created with three subfolders: `Zelda/`,
  `Satisfactory/`, `RaidRush/`. Drop exported PNGs into the matching folder.

### How to populate
1. Export PNGs from Figma into the corresponding `projects/GameUI/<Game>/` folder.
2. Open `projects/game-ui.html` and edit the three arrays near the bottom
   (`zeldaCards`, `satisfactoryCards`, `raidrushCards`) — just add the filenames.
3. Filenames are auto-converted into hover titles (CamelCase and dashes become spaces).
4. Drop a hero image at `projects/GameUI/GameUIHero.jpg` for the work.html card.

### Decisions
- **One page, three sections** instead of three separate case studies — these
  are UI studies, not shipped products, and grouping them tells the bigger
  "game UI as a discipline" story.
- **Landscape grid for Zelda + Satisfactory, portrait grid for Raid Rush**
  (mobile). Each section's `<div class="game-grid">` carries the
  `--portrait` modifier where needed.
- **Placeholder empty tiles** render when arrays are empty so the page
  doesn't look broken before images arrive.
- **Scoped CSS in the page** (same convention as Mutual) — move to
  `css/styles.css` once locked.
- **Next-project link** points back to Mutual to close the loop.

### Open questions / next steps
- Drop in the actual PNG exports and populate the three arrays.
- Add `projects/GameUI/GameUIHero.jpg` for the work.html thumbnail.
- Decide whether Game UI deserves a slot on the homepage `index.html`
  (currently only highlights Brandon's Tree Co., Utah Bridal, Checkin).
- If filenames have a consistent numbered prefix, the existing
  `titleFromFile()` helper strips them automatically — same as Mutual.

---

## 2026-05-03 — Homepage Repositioning: AI for Small Businesses

### Summary
Rewrote `index.html` to reposition the site from a general design portfolio to a focused
small-business AI consultancy pitch. Portfolio remains accessible at `/work.html`.

### What changed
- **`index.html`** — Full rewrite. New sections:
  1. Hero — "AI Tools, Built For The Way Your Business Actually Runs" with "Now booking" pill
  2. Problem strip — subscription bloat, spreadsheet sprawl, built-for-someone-else
  3. What I Do — 4 cards (Replace The Stack, AI That Earns Its Keep, Designed Not Just Built, You Own It)
  4. Built For — 6 industry tiles (trades, yard/property, real estate, events/magazines, restaurants, founders)
  5. Recent Builds — Brandon's Tree Co., Utah Bridal magazine workflow, Checkin
  6. Process — Talk → Map → Build → Ship
  7. Trust strip — text logos for Paramore Real Estate, Mutual, Ark, Nu Skin, Stotion, Angel Studios, Tech9
  8. Big CTA — "Tell me what's eating your week"
- Hero headline forced onto 3 lines on wide screens (≥1100px) via `white-space: nowrap`, falls back to natural wrap below.
- Brandon's Tree Co. and Utah Bridal cards use grey-box placeholders (`.project-card__image--blank`) until real screenshots are ready.

### Decisions
- **Scoped CSS in a `<style>` block in `index.html`** rather than `css/styles.css` — keeps iteration cheap while the new sections are still being tuned. Move into the main stylesheet once the layout is locked.
- **Kept `/work.html`, `/about.html`, `/blog/` untouched** — portfolio takes a back seat in nav messaging but full content is still live.
- **Industry tiles use emoji icons** as cheap placeholders. Replace with proper SVG icons when the visual direction is set.

### Open questions / next steps
- Replace placeholder grey boxes on Brandon's Tree Co. and Utah Bridal cards with real screenshots/mockups.
- Wire up actual booking link (Cal.com / Calendly) — currently `mailto:hunter@paramore.design`.
- Decide whether to keep the existing `craft-flicker` C/K easter egg somewhere on the new site.
- Move scoped homepage CSS into `css/styles.css` once layout is approved.
- Consider building a dedicated `/services` or `/ai` page if homepage gets too long.

---

## 2026-03-02 — Initial Scaffold

### Summary
Set up the complete portfolio site structure for paramore.design, hosted on GitHub Pages.

### What was created
- **CSS Design System** (`css/styles.css`) — Full token-based system with:
  - Color palette: dark backgrounds (#0A0A0A), orange accent (#FF6B00), grey scale
  - Typography: Bebas Neue (display/headings), Space Grotesk (body) via Google Fonts
  - Spacing scale, border tokens, transition easings
  - Component styles: nav, buttons, project cards, blog post layout, about page, footer
  - Responsive breakpoints at 1024px, 768px, and 480px
  - Mobile nav with hamburger menu

- **Homepage** (`index.html`) — Hero with tagline, featured project cards, footer
- **Work page** (`work.html`) — Grid of 8 project card slots (1 featured + 7 standard)
- **About page** (`about.html`) — Bio section with photo placeholder, skills grid (3 columns), contact section with CTA
- **Blog listing** (`blog/index.html`) — Simple chronological post list
- **Sample blog post** (`blog/posts/hello-world.html`) — Template with instructions for adding new posts
- **Checkin project page** (`projects/checkin.html`) — Full case study template demonstrating:
  - Project hero with metadata (role, platform, timeline, stack)
  - Full-width images
  - Side-by-side image+text splits (with reverse layout)
  - Section-based narrative flow
  - "Next project" navigation at bottom

- **JavaScript** (`js/main.js`) — Nav scroll effect (blur background), mobile hamburger toggle
- **CNAME** — Points to `paramore.design`
- **`.gitignore`** — Standard exclusions

### Design decisions
- **Plain HTML/CSS over Jekyll** — Full per-page control for curated portfolio pieces, no build dependencies, matches existing GitHub Pages workflow from Checkin website
- **Bebas Neue + Space Grotesk** — Geometric, bold display font paired with clean modern body font. Matches the industrial/structured aesthetic from inspiration images
- **Orange accent (#FF6B00)** — Warm, high-contrast against dark backgrounds. Sits between the orange and amber from the inspiration images
- **Blog is manual** — Create HTML file, add link to listing page, push. No templating. Two steps per post, full control
- **BEM-ish class naming** — `.project-card__image`, `.nav__link`, etc. Readable and design-tool-friendly
- **Project pages are standalone** — Each one is a full HTML file that can be completely customized per case study

### File structure
```
ParamoreDesign/
├── index.html              # Homepage
├── work.html               # Portfolio grid
├── about.html              # About + Contact
├── CNAME                   # Custom domain
├── css/styles.css          # Design system + all styles
├── js/main.js              # Nav behavior, mobile menu
├── assets/images/projects/ # Project images (empty, ready for content)
├── projects/
│   └── checkin.html        # Checkin case study (template for others)
└── blog/
    ├── index.html          # Blog listing
    └── posts/
        └── hello-world.html # Sample blog post
```

### Open questions / Next steps
- [ ] Initialize git repo and push to `hparamore.github.io` on GitHub
- [ ] Configure DNS on GoDaddy to point `paramore.design` at GitHub Pages
- [ ] Replace placeholder images with real project screenshots
- [ ] Fill in actual project content for all 6-8 case studies
- [ ] Update social links (LinkedIn, Dribbble) with real URLs
- [ ] Update `hello@paramore.design` email or replace with real contact
- [ ] Add headshot photo to About page
- [ ] Customize hero copy and tagline to personal voice
- [ ] Consider: favicon/logo beyond the emoji placeholder

## 2026-10-01 — Lehi Chiropractic client pitch (unlisted)
- **Added `public/prototypes/lehi-chiropractic/`**: a spec redesign of a local chiropractor's site.
  - Standalone passthrough page with its own fonts and theme, same pattern as `prototypes/tava`.
  - Source of truth lives outside this repo in `~/Documents/Claude/Projects/Spec Work/Lehi Chiropractic/site/`; this is a copy with relative links.
  - It's `noindex` and carries a "Concept by Paramore.Design" ribbon plus a branded handoff block at the bottom.
- **Added `src/pages/proposals/lehi-chiropractic.astro`**: the client proposal (pricing, add-ons, AI tools pitch) on the Base layout.
  - Unlisted: not in the nav or the work grid, and `noindex` via the head slot.
  - New page-scoped CSS prefix `lcp-`.
  - New route namespace `/proposals/` for future client pitches.
- **Suggested CLAUDE.md follow-up** (not done): add `prototypes/lehi-chiropractic/index.html` to the "Passthrough pages — do not restructure" list, and note the `/proposals/` convention.
- Not committed or pushed.
- Proposal links to the concept now use `/prototypes/lehi-chiropractic/index.html` (same convention as tava). The dev server 404s on the bare folder URL; GitHub Pages serves both.
- Proposal "What I noticed": the hairline two-column ledger is replaced by a 2×2 grid of cards (1 column on phones). Each card has "Right now" (the problem, 20px white) above a divider and "The fix" (orange label) on a darker band below. The cards use subgrid so the dividers line up across each row. Hunter found the ledger hard to read over the dot-grid background.
- **Proposal upgrades section rebuilt as tiles** (after research into Framer and Vercel add-ons, studio service pages, and menu-design research):
  - **The old price menu failed in three ways.** Orange display-type prices were louder than the item names and formed a right-hand price column. Hairline rows sat over the dot grid. The group titles floated in a left gutter.
  - **New "Most clients start here" bundle** at the top (orange-bordered panel): Website $500 + Hosting $25/mo + Review booster $300–500 = **$800–1,000 to start, then $25/mo**. It gives the section one clear starting point instead of twelve equal options.
  - **Each category** is now a Bebas heading directly above a 2-column grid of solid `--color-surface-elevated` tiles (1 column on phones).
  - **Inside each tile:** an optional "Recommended" tag, then the name (20px white), a one-line outcome (~15 words), an optional "What's included +" `<details>` toggle with the longer copy, then the price pinned to the bottom (`margin-top: auto`, so prices line up across a row) in white body text with the unit in small gray.
  - `wide: true` tiles (Hosting, Signage) span both columns so no tile sits alone in a row.
  - Orange is now only used for the tags, the bundle total and the buttons.
  - Price formats: "$500–800" (one $), "Quoted with partner" instead of "To be discussed".
  - **Data shape changed:** each item now has `short`, `detail?`, `price`, `unit`, `recommended?`, `wide?`. The old `.lcp-menu` / `.lcp-row*` CSS was removed.
  - Bundle tag reads "Where I'd start" (not "Most clients start here", which would claim a track record).
- **Proposal "What I noticed" reframed and simplified** (Hunter: still cluttered, no hierarchy):
  - Heading changed from "Small things that cost you walk-ins." to **"Four fixes, already built in."**, with the subline "Small things on your current site that cost you walk-ins. The new site handles each one."
  - Each card now has **two elements**: a ~5-word Bebas problem title (the glance layer) and one fix line with an orange check (detail). The repeated "Right now / The fix" labels and the two-tone split are gone.
  - Layout: 4 across above 1100px, 2×2 below, stacked under 600px. Subgrid keeps the fix lines aligned.
  - Content lives in the `fixes` array.
  - "An expired holiday banner", not "last year's": Labor Day 2026 was Sep 7, so the banner is from this year.
  - Before/after screenshot crops were offered; Hunter chose text-only.
- **Proposal: six fixes, three per row** (2 on tablets, 1 on phones). Heading is now "Six fixes, already built in."
  - New: "A goodbye where a welcome should be". Their copy leads with Dr. Allen stepping away; the new site leads with Dr. Miles and still honors Dr. Allen.
  - New: "Extra pages that go stale". Multiple pages mean more to keep updated; the concept is one page.
- **New "On a phone" section right after the hero:** Hunter's own before/after phone screenshots in matching phone frames, captioned "Today" and "New site".
  - Images: `public/assets/projects/lehi-chiropractic/mobile-before.webp` (cropped to the same aspect as the after shot) and `mobile-after.webp`.
  - Originals are kept in the Spec Work project's `reference/`.
- **Proposal "What I noticed" now follows Hunter's Figma (2026-10-01):**
  - Heading "Issues costing you customers", with the subline "When people look online for a chiropractor, little things will cost you their business."
  - A semantic `<table class="lcp-issues">` with "Problem:" / "Solution:" column labels outside the box, banded rows (surface / surface-elevated) with 1px borders, Bebas problem titles and white Grotesk solutions. On phones each row stacks.
  - Copy follows the Figma, with fixes: row 1 title "Outdated holiday banner" (the Figma had "Inconsistent pricing" twice); "dont" → "don't"; "Review that name Dr Allen" → "Reviews that name Dr. Allen"; "AI's" → "AI tools".
  - **Dev-server gotcha:** after large edits to this page's `<style is:global>`, `astro dev` kept serving stale CSS (the rules were missing in the browser while `npm run build` output was correct). Restarting `npm run dev` fixes it.
- **Section header pattern applied across the whole proposal and documented in DESIGN.md → "Section headers".**
  - Every section now opens with the same structure: label → one big Bebas line → optional subline (`.lcp-head__*`).
  - Titles rewritten to fit one line on desktop: "What people see on their phones", "Add what's useful, skip what isn't", "The busywork, handled", "Three steps to launch".
  - The phones section gained a subline.
  - Removed the one-off `.lcp-h2`, `.lcp-sub`, `.lcp-noticed__*`, `.lcp-ai__label` and `.lcp-ai__title` sizing.
  - Responsive: `clamp(2.5rem, 6.5vw, 4.5rem)`, so 72px on wide screens and 40px with a two-line wrap on phones (Hunter: "on a phone they should shrink down"). On phones the table row titles drop to 24px to stay below the section title.
  - The hero h1 is unchanged.
- Bundle panel: each item now has a one-sentence description under its name (same small gray style as the "one time" unit, left-aligned). Item dividers changed from `--color-border` to `rgba(255,255,255,0.28)`, since the gray vanished on the accent-tinted panel. Row padding went from 8px to 16px.
- Bundle items rebuilt as a 2×2 grid per row (name | price, then description | unit) with `align-items: baseline`. The description and unit share one class, `.lcp-bundle__meta` (14px, secondary), so they match exactly and sit on the same baseline. Verified: both 14px, identical top offset in all three rows.
- Bundle total: the big "$800–1,000" and "to start, then $25/mo" now share a baseline (flex, `align-items: baseline`, replacing a nudged `vertical-align`). Verified 0px baseline difference.
- Tiles: the "What's included +" toggle no longer has an underline (it clashed with the price divider below it).
- **Live wait indicator** copy now explains that it **fails open**: by default the site says walk right in. One tap from a phone marks it busy, and it resets after an hour or two. Possible reverse use: text opted-in patients when there's no wait (talking point).
- **Signage:** removed "Production is quoted by your sign shop". The copy now says Hunter handles production (cutting, printing, or a local print shop), "Nothing for you to manage." The unit went from "+ production" to "+ materials at cost". Hunter to confirm whether materials are separate or included in the price.
- **Next steps:** dropped the centered `.big-cta` / `.container--narrow` treatment. The section is now a normal `.section` with the standard container, so the label, title, steps and buttons all start on the same left edge as every other section (verified: all at x=32). Step numbers sit in a fixed 2.5rem left column (left-justified, tabular) on a shared baseline with the text. Added 96px (`--space-4xl`) under the buttons before the footer.
- **Proposal CSS moved out of the page** into `src/styles/proposals/lehi-chiropractic.css`, imported in the frontmatter. This fixes the recurring stale-CSS problem in `astro dev`: the already-running dev server picked up the new file and every pending fix with no restart. CLAUDE.md now documents this as an exception to the `<style is:global>` convention, plus the `/proposals/` and prototype-link conventions and a pointer to DESIGN.md's section-header rule.
- **Next steps is now a full-width surface band** (`--color-surface` with top and bottom borders), matching the $500 offer section.
- Issues table: now full container width (the 860px cap is gone). Problem column 38%. The Solution label and text share a 64px (`--space-3xl`) left inset as the gap between columns. Row titles went from 32px to 28px Bebas; solutions from 14px to 16px for the longer line. Row padding is now `--space-xl`.
- **Page rhythm tightened** (Hunter: sections up to a third of a phone screen apart):
  - All proposal content is wrapped in `.lcp-page`. Sections there use 64px top/bottom on desktop and 40px on phones, instead of the shared `.section`'s 96px.
  - The hero hands off with almost no bottom padding. Hero button → next section label is now 80px on desktop and 40px on phones.
  - Smaller inner margins on phones (bundle, groups, tables, steps).
- **Phones section:** the two figures share a subgrid (captions row, frames row), so the frames always start on the same line (verified, same top). The caption `min-height` hack is gone.
- **Mobile type:** body copy steps down to 16px (subs and ledes 17px, table solutions 15px, small meta 14px), scoped to `.lcp-page` under 600px.
- **Mobile table:** stacked rows' title and text now share one 24px inset (the title was indented 8px further).
- **Optional upgrades:** the big title is now "Optional upgrades" with the subline "Add what's useful, skip what isn't." The small label and the "Ballpark prices. You get a fixed quote before any work starts." line were removed, per Hunter.

## 2026-10-01 — Sitewide: section headers, rhythm, mobile type (uncommitted, on main)
Hunter liked the proposal's changes and asked for them on the main site (all of them, every page).

**Shared CSS (`public/css/styles.css`)**
- New `.section-label` / `.section-title` / `.section-sub` (the proposal's header pattern, promoted). `.section-title` uses a doubled class to beat page-scoped `X h2` rules.
- `.section`: 96 → 64px desktop, 40px phones. `.section--sm`: 64 → 48 (32 phones). `.contact-section`: 96 → 64. Closing CTAs are 48px on phones.
- Phones: `p` steps down to 16px.
- A plain `<p>` directly after a section title gets `--space-md`.

**Pages**
- 37 section-opening h2s converted on home, /build, /about, Super.com, Game UI, Mutual, Tava, Tree Service:
  - added `section-title`; dropped `display-lg` / `display-md` / `section-intro` and inline `margin-top` / `font-size`;
  - the label right before each one changed from `.label` to `.section-label`.
  - **Copy unchanged.**
- Not touched: page heroes (h1), blog post body headings, blog card titles, h3 card titles.
- Closing sections (home, /build, Mutual, Tree Service, Super.com) widened from `container--narrow` to `container` so titles fit on one line. Their paragraphs already cap their own width.
- Section paddings: `.big-cta` / `.home-closing` 128 → 64px; `.sc-closing` 96 → 64px.
- Tree Service: `.ts-section-head` lost its 38ch max-width and its extra 96px top margin; the `--left` variant lost its own clamp/nowrap sizing.
- **Pre-existing bug fixed:** the homepage "Four things I do at depth" grid kept 12 columns with 48px gaps on phones, so it was 544px wide on a 375px screen and clipped (the body hides x-overflow). It's now one column under 480px.
- Proposal switched from `.lcp-head__*` to the shared classes; its `.section` overrides were removed (now global).

**Verified** (1280px and 375px, all pages): every section title is 72px on desktop and 40px on phones; no horizontal overflow except a pre-existing 13px overhang from a `.ts-frame--landscape` screenshot on Tree Service (not fixed).

**Titles that still wrap to two lines on desktop** (copy longer than one line; Hunter to decide):
- /build: "You didn't start a business to manage software." (47 chars)
- Super.com: "Deep systems craft, at the moment Atlas goes AI-native." (55)
- Tree Service: "Your business has its own Tupperware of receipts." (49); "One tool, four subscriptions retired." (in the 800px reading column)
- Tava: "And if you do want someone new."; "Motion, because it's the whole question." (both in the 800px reading column)

**Docs:** DESIGN.md "Section headers" rewritten for the shared classes, plus a new "Section rhythm" section.
**Backups** of pre-change `src/` and `styles.css` are in the Lehi session scratchpad (temporary). Git also has the last committed state.

## 2026-10-01 — Committed sitewide design (75f72e9), proposal compare slider
- **Committed on main, not pushed:** `75f72e9 style: one big section header and tighter rhythm sitewide` (styles.css, 8 pages, DESIGN.md). Left uncommitted: CLAUDE.md (references the uncommitted pitch files), WORK_STATUS.md (had Hunter's own pending edits), and all Lehi pitch files.
- **Proposal: the "On a phone" section is replaced by a before/after compare slider** ("Same clinic, new first impression") using Hunter's matching device screenshots (2 phones + desktop):
  - Images: `public/assets/projects/lehi-chiropractic/compare-before.webp` and `compare-after.webp`, 1878×994, identical framing.
  - The after image is clipped with `clip-path: inset(0 0 0 var(--pos))`. An invisible full-size `<input type="range">` drives `--pos`, so drag, click-to-jump and arrow keys all work, with a focus ring on the stage.
  - "Today" / "New site" tags in the corners.
  - The old `mobile-before/after.webp` and the `.lcp-phone*` CSS were removed.
- **Link preview:** Open Graph and Twitter meta on the proposal. `og-proposal.jpg` (1200×630, cropped from the "after" shot) makes a texted or emailed link show the new site. It only resolves once deployed (absolute paramore.design URL).
- **Pitch URLs simplified:**
  - Concept: `paramore.design/lehichiropractic`, rendered raw from `src/pitches/lehichiropractic/concept.html` by `src/pages/lehichiropractic/index.astro`.
  - Proposal: `paramore.design/lehichiropractic/pricing` (moved from `src/pages/proposals/lehi-chiropractic.astro`).
  - Concept images moved to `public/assets/projects/lehi-chiropractic/site/`. The old `public/prototypes/lehi-chiropractic/` was removed (never deployed, so no redirects needed).
  - The concept's source of truth stays in the Spec Work project. Its `sync-to-portfolio.sh` copies it in and rewrites links and image paths.
  - CLAUDE.md documents the `/<client>` + `/<client>/pricing` convention.
- Dev-server note: the long-running `astro dev` (started 12:40) 404s on the new `/lehichiropractic` route after the HMR route errors. The production build serves both routes. Restart the dev server to see it locally.

## 2026-10-01 — Live fixes (cache bust + contact email)
- The live site showed old header styles because browsers cached `styles.css?v=8` from before today. Bumped to `v=9` in Base.astro. CLAUDE.md now says to bump it whenever styles.css changes.
- Every mailto now goes to hparamore@gmail.com (changed /build "Book a Call", /about "Email Me" (was hello@), and the Lehi pricing "Email Hunter"). Recorded in CLAUDE.md.
- Pricing next steps gained a visible "Or write to hparamore@gmail.com" line, because a mailto button does nothing without a configured mail app.
- Noticed, not fixed: /about LinkedIn button links to the generic linkedin.com.

## 2026-10-23 — GoatCounter analytics (wired, off until code is set)
- `public/js/analytics.js`: one shared loader. It injects GoatCounter count.js only when `GOATCOUNTER_CODE` is set, the host is paramore.design (so local dev and previews never count), and this browser has not opted out.
- **Skip your own visits:** open any page with `#toggle-goatcounter` once per browser. This sets localStorage `skipgc=t`; repeat it to turn counting back on.
- Included on every page: Base.astro (all Astro pages), the Lehi concept wrapper (`src/pages/lehichiropractic/index.astro`, so the concept source and artifact stay clean), and the standalone pages resume, clozd, veras, Venture-Generator, mutual-design-system and prototypes/tava (one `<script>` line each).
- Not included: `/paramorerealestate/` (35 pages; Hunter confirmed it already runs its own Google Analytics, so leave it out), the old `.html` redirect stubs, and og-cards.
- Note: the repo tracks both `public/Venture-Generator.html` and `public/venture-generator.html`. On macOS they are the same file, so edits show up on both paths. This predates today.
