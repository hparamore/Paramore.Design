# Work Status — Paramore.Design Streaming Portfolio Wireframes

## 2026-12-16 — Initial Concept Evaluation & Interactive HTML Wireframes

### Summary
Evaluated Hunter's streaming-platform portfolio concept (Netflix / Hulu / Disney+ browse pattern with an audience-filtering "Who's Watching?" switcher) against his three audiences (Hiring Managers/Design Leads, Small Business AI/Build Clients, and Curious/Fun Maker Journal readers). Pulled live content, images, and brand tokens from `paramore.design` (home, `/work`, `/blog/`, and `/resume`) and built two interactive HTML wireframes plus a shared catalog dataset with proposed content gap placeholders.

### What Was Added
- `catalog-data.js` — Shared data layer containing 14 real `paramore.design` projects/articles (using live asset URLs) and 8 clickable `[CONTENT GAP]` placeholder cards with rationales and suggested case-study outlines.
- `wireframe-a-netflix-catalog.html` — Concept A: Full-bleed adaptive billboard with subtle ambient SVG motion, inline "Who's Watching?" 4-profile selector directly underneath, horizontal scrollable shelves, tag filtering, and Netflix-style center preview modal with multi-slide media/metric tabs and "More Like This."
- `wireframe-b-appletv-editorial.html` — Concept B: Persistent left rail with always-accessible profile switcher + instant search, split editorial hero, 4 Disney+-style craft pillar channel tiles, mixed card formats (ranked Top 5, 16:9 case studies, 4:5 vertical Maker Journal row), and right slide-over detail drawer.
- `index.html` — Comparison hub linking both wireframes and summarizing the 8 recommended content gaps.

### Decisions Made & Reasoning
- **Kept existing `paramore.design` tokens (`#000000`, `#FF6B00`, `Bebas Neue`, `Space Grotesk`)** with a one-click **Wireframe Mode** toggle (grayscale blueprint + structural zone annotations) so Hunter can evaluate both raw information architecture and brand fit.
- **No full-screen "Who's Watching?" gate:** Placed the audience selector inline (Wireframe A) and in a persistent dock (Wireframe B) so first-time visitors see immediate proof above the fold without friction.
- **Re-order rather than hard-hide:** Selecting an audience profile re-ranks the hero, shelves, and primary CTA while keeping the rest of Hunter's range discoverable.
- **Promoted hidden gems from `/resume` and homepage into clickable Gap cards** (e.g., existing Hairline real-estate AI workflow animation, Ark Dating dual-brand system, GolfSheds fractional ops, Utah Valley Bride 138-vendor portal, and a flagship "Teaching AI to Follow a Design System" piece).

### Connections
- Both wireframes import `catalog-data.js` so copy, tags, shelves, and images stay in sync across variants.
- External links point to live case studies and `/resume` on `https://paramore.design`.

### Open Questions / Next Steps
- Decide between **Concept A** (Netflix billboard + inline switcher + center modal), **Concept B** (Editorial rail + pillar channels + slide-over drawer), or a hybrid (e.g., Concept A's top billboard + inline "Who's Watching?" combined with Concept B's mixed card rhythm and 4:5 Maker Journal row).
- Confirm which `[GAP IDEA]` cards Hunter wants to flesh out first (especially promoting the existing Real Estate AI animation and writing the "Teaching AI to Follow a Design System" flagship).
- Decide whether to integrate the winning direction directly into the existing Astro codebase behind `paramore.design`.

## 2026-12-16 (Round 2) — True Apple TV (tvOS) & Netflix TV (2025 Redesign) Pass

### Summary
Addressed Hunter's critique that v1 felt cluttered and still read like a standard portfolio. Researched actual Apple TV app (tvOS HIG) and Netflix 2025/2026 Apple TV redesign patterns, then built two dramatically cleaner, cinema-first interactive concepts.

### What Was Added / Changed
- `concept-appletv.html` — Apple TV app (tvOS) concept: pure `#000000` canvas, SF Pro / Plus Jakarta Sans typography, centered Liquid Glass floating pill nav over an `82vh` seamless-fade hero, airy circular "Who's Watching?" avatar strip with zero card boxes, generous `56px` row spacing, borderless 16:9 / Top-5 / 3:4 artwork tiles with interactive 3D tvOS tilt + specular sheen on hover, spotlight search overlay, and translucent blurred detail modal.
- `concept-netflix-tv.html` — Netflix 2025 TV redesign concept: minimal top-aligned nav, pure borderless poster rows with ZERO text underneath cards, signature **in-place expanding focus tile** (hover widens the poster smoothly to unfold metadata and 2-line blurb inside the frame), and cinema preview modal with *More Like This*.
- `index.html` — Updated hub to spotlight the two Round 2 concepts while keeping v1 wireframes linked for before/after comparison.

### Key Design Shifts
- Removed all card borders, dark footer boxes, chip piles, eyebrow stacks, and 2-line card descriptions from the browse grid.
- Replaced loud condensed display type with clean Apple/modern sans (`SF Pro Display` / `Plus Jakarta Sans` / `Outfit`) with crisp weight contrast and tight negative tracking.
- Restyled Content Gap placeholders as quiet "In Development / Coming Soon" studio slates instead of bright dashed wireframe boxes.
- Moved prototype switcher controls into an unobtrusive low-opacity dock in the bottom-right corner so top navigation stays 100% pure.

## 2026-12-16 (Round 3) — Added "About Hunter" Creator Layer to Netflix TV Concept

### Summary
Hunter chose the Netflix TV 2025 concept (`concept-netflix-tv.html`) and flagged that it needed personal context about who he is and what he does without re-introducing clutter. Pulled real copy and brand history from `paramore.design/about` and integrated an adaptive "About Hunter" layer native to the Netflix TV idiom.

### What Was Added to `concept-netflix-tv.html`
- **Quiet one-line creator intro** beside the "Who's Watching?" pill bar (`Hunter Paramore · Founding designer & finish carpenter for apps & AI` + clickable `About me` link) so new visitors know who the site belongs to within two seconds.
- **Top-nav `About` tab** that scrolls smoothly straight to the Creator Spotlight.
- **Adaptive "Creator Spotlight" interstitial band** nested cleanly between Row 2 and Row 3 (headshot portrait slot ready for `/assets/images/headshot.jpg`, lens-adaptive quote & bio using Hunter's real `/about` voice, quiet 3-column *Design / Systems & AI / 0→1 Build* summary, and key proof stats).
- **Full Creator Profile modal** (`▶ Full Story & Background`) with Hunter's full story, skills, availability, and brand roster (`Mutual`, `Ark Dating`, `Nu Skin`, `Angel Studios`, `Tech 9`, `Stotion`, `Paramore Real Estate`).
