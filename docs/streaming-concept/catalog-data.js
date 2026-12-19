// Shared catalog data for Paramore.Design streaming-style wireframes
// Combines real projects from https://paramore.design with clearly marked [CONTENT GAP] proposals.

window.PARAMORE_CATALOG = {
  brand: {
    name: "PARAMORE.DESIGN",
    tagline: "Design Director · Finish Carpenter for Apps & AI · Builder",
    email: "hparamore@gmail.com",
    site: "https://paramore.design",
    resumeUrl: "https://paramore.design/resume",
    stats: [
      { value: "13 yrs", label: "Shipping products" },
      { value: "40k+", label: "Marriages via Mutual" },
      { value: "9", label: "Solo-shipped apps" },
      { value: "300k+", label: "Figma kit views" }
    ]
  },

  // "Who's Watching?" audience lenses
  profiles: [
    {
      id: "all",
      label: "All Work",
      shortLabel: "Everyone",
      avatar: "HP",
      avatarColor: "#FF6B00",
      subtitle: "The full catalog — flagship products, AI tools, design systems & experiments.",
      heroId: "mutual",
      ctaPrimary: { label: "Explore Featured", action: "openHero" },
      ctaSecondary: { label: "Get in Touch", href: "mailto:hparamore@gmail.com" },
      badgeText: "Featured Original"
    },
    {
      id: "employer",
      label: "Hiring / Design Team",
      shortLabel: "Hiring",
      avatar: "HD",
      avatarColor: "#2563EB",
      subtitle: "Staff & Director-level product design, AI-ready design systems, 0→1 leadership.",
      heroId: "mutual-design-system",
      ctaPrimary: { label: "Read Case Study", action: "openHero" },
      ctaSecondary: { label: "View Résumé (PDF)", href: "https://paramore.design/resume" },
      badgeText: "Top Pick for Hiring Teams"
    },
    {
      id: "client",
      label: "Business / AI & Build",
      shortLabel: "Business",
      avatar: "AI",
      avatarColor: "#10B981",
      subtitle: "Custom AI tools, workflow automation & apps that replace bloated SaaS stacks.",
      heroId: "the-tree-service",
      ctaPrimary: { label: "See How It Works", action: "openHero" },
      ctaSecondary: { label: "What's Slowing You Down?", href: "mailto:hparamore@gmail.com?subject=Here's%20what's%20slowing%20us%20down" },
      badgeText: "Client ROI Spotlight"
    },
    {
      id: "fun",
      label: "Just Browsing / Lab",
      shortLabel: "Maker Lab",
      avatar: "⚡",
      avatarColor: "#A855F7",
      subtitle: "Games, weekend builds, UI kits, and a running journal of things I make for fun.",
      heroId: "hex-quest",
      ctaPrimary: { label: "Preview Hex Quest", action: "openHero" },
      ctaSecondary: { label: "Read the Journal", action: "scrollJournal" },
      badgeText: "Interactive Lab Pick"
    }
  ],

  // Pillar channels (used in Wireframe B Disney+/Apple TV+ style brand tiles)
  pillars: [
    {
      id: "systems",
      title: "Design Systems & AI",
      subtitle: "Tokens, craft enforcement & agent-ready UI",
      tagMatch: ["Design Systems", "AI Craft", "Accessibility"],
      accent: "#FF6B00"
    },
    {
      id: "products",
      title: "0→1 Products",
      subtitle: "Consumer apps, founding design & scale",
      tagMatch: ["0→1 Founder", "Product Design", "iOS & Android"],
      accent: "#3B82F6"
    },
    {
      id: "automation",
      title: "Business AI & Tools",
      subtitle: "Custom ops software replacing 4–6 SaaS tools",
      tagMatch: ["Client Build", "AI Automation", "Field Ops"],
      accent: "#10B981"
    },
    {
      id: "lab",
      title: "Games & Maker Journal",
      subtitle: "Hex Quest, indie apps, Figma kits & notes",
      tagMatch: ["Game Dev", "Maker Journal", "Open Source", "Personal App"],
      accent: "#A855F7"
    }
  ],

  // All catalog titles (real + clearly flagged gaps)
  items: [
    {
      id: "hex-quest",
      title: "Hex Quest",
      eyebrow: "Mobile Game · iOS & Android",
      year: "2026",
      runtime: "9 Modes · Solo Build",
      audiences: ["all", "fun", "employer"],
      rank: 1,
      format: "wide",
      animatedPreview: "hex",
      image: "https://paramore.design/assets/projects/hex-quest/hero.jpg",
      gallery: [
        { label: "Game Modes & Logo", image: "https://paramore.design/assets/projects/hex-quest/hero.jpg", caption: "Four live game modes with distinct world palettes and adaptive audio." },
        { label: "Animated Hex Board (Preview Concept)", type: "motion-hex", caption: "Tasteful ambient tile-pulse preview that plays gently on hover or in the modal." }
      ],
      tagline: "A hex tile-matching game with nine modes, reactive soundtracks, and live leaderboards—designed and built solo.",
      synopsis: "Hex Quest started as an itch to ship a deeply tactile puzzle game with zero visual clutter. I designed the hex board physics, nine distinct game modes, a soundtrack that shifts with every world, and live leaderboards—then built and shipped it to the App Store myself, with Android next.",
      role: "Solo Designer, Developer & Sound Director",
      impact: "Shipped on App Store · 9 playable modes · Custom motion & audio system",
      chips: ["Game Dev", "iOS & Android", "Motion & Polish", "Solo Build", "Interaction Design"],
      url: "https://paramore.design/projects/hex-quest",
      isGap: false
    },
    {
      id: "mutual",
      title: "Mutual",
      eyebrow: "Co-Founder · 10 Years · Solo Designer",
      year: "2015–2026",
      runtime: "40,000+ Marriages",
      audiences: ["all", "employer", "client"],
      rank: 2,
      format: "wide",
      animatedPreview: "pulse",
      image: "https://paramore.design/assets/projects/mutual/MutualHero-wide.jpg",
      gallery: [
        { label: "Flagship Overview", image: "https://paramore.design/assets/projects/mutual/MutualHero-wide.jpg", caption: "Ten years owning product, brand, research, and design systems as solo designer." },
        { label: "Onboarding Redesign Metric", type: "metric-card", metric: "97%", metricLabel: "Full profile completion after stepped onboarding redesign (~80% verification rate)." }
      ],
      tagline: "Co-founded the #1 LDS dating app worldwide and led every pixel of product, brand, and research for a decade.",
      synopsis: "As co-founder and sole designer for ten years, I grew Mutual from an initial sketch into a multi-million-dollar consumer product responsible for over 40,000 marriages. Highlights include redesigning onboarding from a single form into a validated stepped flow (97% profile completion, ~80% verification) and setting design direction for a ~30-person company.",
      role: "Co-Founder · Director of UI/UX Design",
      impact: "#1 LDS Dating App · 40,000+ marriages · 97% onboarding completion",
      chips: ["0→1 Founder", "Product Design", "User Research", "Brand", "iOS & Android"],
      url: "https://paramore.design/projects/mutual",
      isGap: false
    },
    {
      id: "mutual-design-system",
      title: "Mutual Design System",
      eyebrow: "Design System · Engineers & AI Agents",
      year: "2025–2026",
      runtime: "3 Brands · 6 Themes",
      audiences: ["all", "employer", "client"],
      rank: 3,
      format: "wide",
      animatedPreview: "tokens",
      image: "https://paramore.design/assets/images/projects/MutualDesignSystemHero.jpg",
      gallery: [
        { label: "Live Token Explorer", image: "https://paramore.design/assets/images/projects/MutualDesignSystemHero.jpg", caption: "Three brands, six themes, live WCAG contrast checks, and semantic token architecture." },
        { label: "AI-Ready Token Spec", type: "metric-card", metric: "3 × 6", metricLabel: "Brands × Themes structured so both engineers and AI agents generate compliant, on-brand UI." }
      ],
      tagline: "An interactive multi-brand design system with live WCAG contrast checks—built so both engineers and AI agents ship on-brand UI.",
      synopsis: "Most design systems break the moment you add a second brand or hand them to an AI coding agent. I structured Mutual's system around semantic tokens across 3 brands and 6 themes with live WCAG contrast validation—so switching themes re-skins entire surfaces cleanly and agents know the exact rules.",
      role: "Design Systems Architect",
      impact: "Powers Mutual + Ark shared codebase · Live WCAG checks · AI-consumable specs",
      chips: ["Design Systems", "AI Craft", "Accessibility", "Semantic Tokens", "Multi-Brand"],
      url: "https://paramore.design/projects/mutual-design-system.html",
      isGap: false
    },
    {
      id: "the-tree-service",
      title: "The Tree Service",
      eyebrow: "Client Project · Field Ops & AI",
      year: "2026",
      runtime: "4 Weeks · 4 SaaS Replaced",
      audiences: ["all", "client", "employer"],
      rank: 4,
      format: "wide",
      animatedPreview: "flow",
      image: "https://paramore.design/assets/images/projects/TreeServiceIpad.webp",
      gallery: [
        { label: "iPad Crew Interface", image: "https://paramore.design/assets/images/projects/TreeServiceIpad.webp", caption: "Built for gloved hands and bright sunlight—used daily in the cab for safety checklists, fuel, and receipts." },
        { label: "Business Impact", type: "metric-card", metric: "4 → 1", metricLabel: "Retired four separate monthly SaaS subscriptions in four weeks of solo design & build." }
      ],
      tagline: "Custom iPad field-ops app with AI receipt parsing, fleet logs, and crew safety checklists. Built solo in four weeks.",
      synopsis: "A local tree service was paying for four clunky SaaS tools that crews hated using in the field. I shadowed their workflow and built one tailored iPad tool covering pre-trip inspections, safety checklists, fuel logs, equipment maintenance, and snap-a-photo AI receipt parsing—shipped in four weeks.",
      role: "Product Designer & Full-Stack Builder",
      impact: "Replaced 4 SaaS subscriptions · Daily crew adoption · Shipped in 4 weeks",
      chips: ["Client Build", "Field Ops", "AI Automation", "iPad UX", "Custom Software"],
      url: "https://paramore.design/projects/the-tree-service",
      isGap: false
    },
    {
      id: "spnkr",
      title: "SPNKr",
      eyebrow: "Finish Carpentry · AI Art Direction",
      year: "2026",
      runtime: "Dashboard + Lint Script",
      audiences: ["all", "employer", "fun"],
      rank: 5,
      format: "wide",
      image: "https://paramore.design/assets/projects/spnkr/hero.jpg",
      gallery: [
        { label: "Redesigned Control Deck", image: "https://paramore.design/assets/projects/spnkr/hero.jpg", caption: "Stripped away generic 'AI purple-gradient dashboard' defaults and enforced a crisp industrial aesthetic via script." }
      ],
      tagline: "Replaced a $30/mo game server with a spare PC—then stripped out the 'default AI look' using an automated art-direction script.",
      synopsis: "Built a Discord-controlled home game server running eight games on a spare PC. The interesting design story: after getting the functionality working with AI, I deliberately redesigned the UI away from generic AI output and wrote a script that enforces the art direction automatically on future edits.",
      role: "Designer & Builder",
      impact: "$360/yr saved · Automated art-direction guardrail · 8 games controlled via Discord",
      chips: ["AI Craft", "Design Systems", "Personal App", "Art Direction", "Full-Stack"],
      url: "https://paramore.design/projects/spnkr",
      isGap: false
    },
    {
      id: "tava",
      title: "Tava Health",
      eyebrow: "Product Design · Retention Concept",
      year: "2025",
      runtime: "Design Exercise",
      audiences: ["all", "employer"],
      format: "standard",
      image: "https://paramore.design/assets/projects/tava/hero.jpg",
      gallery: [
        { label: "Post-Session Check-In Flow", image: "https://paramore.design/assets/projects/tava/hero.jpg", caption: "A low-friction pulse check that surfaces quiet therapy drop-off before a client disappears." }
      ],
      tagline: "Catching quiet therapy churn before clients ghost—a gentle post-session check-in flow.",
      synopsis: "People rarely complain when therapy isn't clicking; they simply stop booking. This product design concept introduces a brief, emotionally safe post-session check-in that gives clients an easy way to flag fit issues or switch therapists without awkward confrontation.",
      role: "Product Designer",
      impact: "End-to-end UX framing, interaction flow & clinical empathy design",
      chips: ["Product Design", "UX Strategy", "Healthcare", "Prototyping"],
      url: "https://paramore.design/projects/tava",
      isGap: false
    },
    {
      id: "paramore-real-estate",
      title: "Paramore Real Estate",
      eyebrow: "Brand Identity · Signage · Web",
      year: "2025",
      runtime: "Rebrand + 2 Web Rebuilds",
      audiences: ["all", "client", "employer"],
      format: "standard",
      image: "https://paramore.design/assets/projects/paramore-real-estate/hero.jpg",
      gallery: [
        { label: "Brand & Yard Signage", image: "https://paramore.design/assets/projects/paramore-real-estate/hero.jpg", caption: "High-visibility orange engineered to stand out against high-desert Oregon backdrops." }
      ],
      tagline: "Rebranding a family brokerage in rural Oregon so yard signs stop disappearing into the landscape.",
      synopsis: "Black and red signs vanished into the high-desert scenery of Burns, Oregon. I replaced the entire identity with a bold, unmistakable orange visible from down the street—spanning logo, physical yard signage, print collateral, and two iterations of the web experience.",
      role: "Brand & Web Designer",
      impact: "Physical + digital identity overhaul · Instant street-level visibility",
      chips: ["Brand", "Client Build", "Web Design", "Signage"],
      url: "https://paramore.design/projects/paramore-real-estate",
      isGap: false
    },
    {
      id: "checkin",
      title: "Checkin",
      eyebrow: "Personal Product · iOS & Android",
      year: "2024–2026",
      runtime: "Native + Web",
      audiences: ["all", "fun", "employer"],
      format: "standard",
      image: "https://paramore.design/assets/projects/checkin/CheckinHero.jpg",
      gallery: [
        { label: "Campfire Availability Flow", image: "https://paramore.design/assets/projects/checkin/CheckinHero.jpg", caption: "A warm, low-pressure way to let close friends know you're free to hang out." }
      ],
      tagline: "Show friends you're free by lighting a campfire—strategy, native iOS/Android & web owned end-to-end.",
      synopsis: "Group chats make spontaneous hangouts weirdly high-friction. Checkin replaces 'anyone free?' texts with a simple campfire check-in. I owned concept, product strategy, visual identity, native iOS/Android builds, and the 2026 web companion.",
      role: "Founder · Designer · Developer",
      impact: "Shipped natively on iOS & Android + Web · Full 0→1 ownership",
      chips: ["Personal App", "0→1 Founder", "iOS & Android", "Social UX"],
      url: "https://checkinapp.app",
      isGap: false
    },
    {
      id: "game-ui-kits",
      title: "Game UI Kits",
      eyebrow: "Figma Community · 300k+ Views",
      year: "2023–2025",
      runtime: "17k+ Downloads",
      audiences: ["all", "fun", "employer"],
      format: "standard",
      image: "https://paramore.design/assets/images/projects/GameDesignSystem.jpg",
      gallery: [
        { label: "Zelda, Satisfactory & Raid Rush", image: "https://paramore.design/assets/images/projects/GameDesignSystem.jpg", caption: "Componentized, auto-layout UI kits reconstructed pixel-for-pixel in Figma." }
      ],
      tagline: "Fan-made Figma design systems for Breath of the Wild, Satisfactory, and Raid Rush—featured on Figma's homepage.",
      synopsis: "Reverse-engineering great game HUDs into clean, reusable Figma component systems. The Zelda: Breath of the Wild UI Kit was featured on the Figma Community homepage, crossing 300,000+ views and 17,000+ downloads.",
      role: "Design Systems Craftsman",
      impact: "Featured on Figma Homepage · 300k+ views · 17k+ downloads",
      chips: ["Design Systems", "Game Dev", "Figma Community", "Craft"],
      url: "https://www.figma.com/@hparamore",
      isGap: false
    },
    {
      id: "screenshot-maker",
      title: "Screenshot Maker",
      eyebrow: "Open Source · Browser Tool",
      year: "2026",
      runtime: "Multi-Device & Locale",
      audiences: ["all", "fun", "employer"],
      format: "standard",
      image: "https://paramore.design/assets/projects/screenshot-maker/hero.jpg",
      gallery: [
        { label: "Batch Export Workspace", image: "https://paramore.design/assets/projects/screenshot-maker/hero.jpg", caption: "Generate App Store & Play Store screenshots across devices and languages at native resolution." }
      ],
      tagline: "Open-source browser tool to build localized App Store & Play Store screenshots at native resolution.",
      synopsis: "Exporting localized app store screenshots across iPhone, iPad, and Android sizes is tedious. I built an open-source browser studio where one project outputs every device frame, resolution, and translated copy variant in one click.",
      role: "Creator · Designer & Engineer",
      impact: "Open source on GitHub · Cuts store-release prep from hours to minutes",
      chips: ["Open Source", "Design Tooling", "Web App", "Maker Journal"],
      url: "https://github.com/hparamore/screenshot-maker",
      isGap: false
    },
    {
      id: "keeper",
      title: "Keeper",
      eyebrow: "Paramore Platform · Web App",
      year: "2026",
      runtime: "PWA · Supabase",
      audiences: ["all", "fun"],
      format: "compact",
      image: "https://paramore.design/assets/projects/keeper/hero.jpg",
      gallery: [
        { label: "Birthday Timeline", image: "https://paramore.design/assets/projects/keeper/hero.jpg", caption: "Quiet, focused personal utility—zero clutter, built on the shared Paramore Platform shell." }
      ],
      tagline: "Remember every birthday—a calm, single-purpose web app built on my shared mini-app shell.",
      synopsis: "Part of a suite of nine personal utilities sharing one Supabase sign-in and PWA shell. Keeper does one job impeccably: making sure you never miss the birthdays that matter.",
      role: "Creator",
      impact: "Live at keeper.paramore.design · Shared PWA architecture",
      chips: ["Personal App", "PWA", "Minimal UX", "Maker Journal"],
      url: "https://paramore.design/projects/keeper",
      isGap: false
    },
    {
      id: "kill-the-fish",
      title: "Kill The Fish",
      eyebrow: "Party Web Game · Just for Fun",
      year: "2026",
      runtime: "Multiplayer Canvas",
      audiences: ["all", "fun"],
      format: "compact",
      image: "https://paramore.design/assets/projects/kill-the-fish/hero.jpg",
      gallery: [
        { label: "Whiteboard Party Canvas", image: "https://paramore.design/assets/projects/kill-the-fish/hero.jpg", caption: "One person draws a fish; everyone else draws increasingly absurd ways to finish it off." }
      ],
      tagline: "A chaotic whiteboard game from school, finally brought to life in the browser.",
      synopsis: "One player draws a fish. Everyone else draws a way to finish it off, and the board decides the official cause of death. Pure proof that software can still be weird, social, and joyful.",
      role: "Designer & Developer",
      impact: "Playable multiplayer web game · Built for laughs",
      chips: ["Game Dev", "Personal App", "Maker Journal", "Playful UX"],
      url: "https://paramore.design/projects/kill-the-fish",
      isGap: false
    },
    {
      id: "journal-tain",
      title: "Building Tain: Remembering Everything I've Loved",
      eyebrow: "Maker Journal · Jul 2026",
      year: "2026",
      runtime: "6 min read",
      audiences: ["all", "fun", "employer"],
      format: "portrait",
      image: "https://paramore.design/assets/images/blog/building-tain.jpg",
      gallery: [
        { label: "Article Cover", image: "https://paramore.design/assets/images/blog/building-tain.jpg", caption: "Nine categories, comparative tier boards, and notes written from present me to future me." }
      ],
      tagline: "I kept blanking on book and movie recommendations, so I built a comparative media diary.",
      synopsis: "After hundreds of audiobooks, I still drew a blank when friends asked what to listen to next. This journal entry unpacks why I built Tain—ranking consumed media by head-to-head comparison instead of arbitrary 5-star scores, with a name twenty-five years in the making.",
      role: "Essay & Product Build",
      impact: "Live personal app + deep-dive product essay",
      chips: ["Maker Journal", "Personal App", "Product Design"],
      url: "https://paramore.design/blog/posts/building-tain",
      isGap: false
    },
    {
      id: "journal-fable",
      title: "It's Easy to Have AI Build Things That Look Finished",
      eyebrow: "Maker Journal · Jun 2026",
      year: "2026",
      runtime: "5 min read",
      audiences: ["all", "fun", "employer", "client"],
      format: "portrait",
      image: "https://paramore.design/assets/images/blog/building-with-fable-5.jpg",
      gallery: [
        { label: "Article Cover", image: "https://paramore.design/assets/images/blog/building-with-fable-5.jpg", caption: "What AI nails in 20 minutes—and the subtle craft gaps it quietly skips." }
      ],
      tagline: "I handed AI screenshots and specs for a game I'd failed to build for years—and saw what AI quietly skips.",
      synopsis: "When AI can spin up a working prototype while you grab coffee, the bottleneck shifts from 'can we build it?' to finish carpentry: edge cases, feel, hierarchy, and taste. A candid field report on building with autonomous agents.",
      role: "Essay · AI Craft",
      impact: "Directly articulates the 'finish carpenter for AI' philosophy",
      chips: ["Maker Journal", "AI Craft", "Game Dev", "Thought Leadership"],
      url: "https://paramore.design/blog/posts/building-with-fable-5",
      isGap: false
    },

    // =========================================================================
    // RECOMMENDED CONTENT GAPS (Placeholders showing what to create next)
    // =========================================================================
    {
      id: "gap-ai-finish-carpentry",
      title: "Teaching AI to Follow a Design System",
      eyebrow: "Suggested Flagship · AI & Craft",
      year: "Content Gap",
      runtime: "Recommended Case Study",
      audiences: ["all", "employer", "client"],
      format: "wide",
      animatedPreview: "tokens",
      isGap: true,
      gapReason: "You described yourself as a 'finish carpenter for apps and AI.' Right now that superpower is split across SPNKr, Mutual DS, and your Fable post. Turning it into one dedicated flagship card makes employers and clients immediately grasp your rarest skill.",
      gapOutline: [
        "Before / After slider: raw AI-generated screen vs. token-governed, craft-finished screen",
        "How you structure tokens, CLAUDE.md / rules, and automated lint checks so AI stops drifting",
        "Real time-to-ship + accessibility contrast wins across client and personal builds"
      ],
      tagline: "[GAP IDEA] Before/After playbook showing how you turn generic AI UI into craft-enforced, on-brand software.",
      synopsis: "Placeholder for a signature case study anchoring your 'finish carpenter for AI' positioning. Show side-by-side diffs of default AI output vs. your design-system-constrained output, plus the actual rules and scripts that keep agents aligned.",
      role: "Design Systems & AI Direction",
      impact: "High-leverage centerpiece for Staff/Director hiring + AI advisory",
      chips: ["AI Craft", "Design Systems", "Content Gap", "High Priority"],
      url: null
    },
    {
      id: "gap-realestate-pipeline",
      title: "1 Listing → 8 Marketing Assets (AI Pipeline)",
      eyebrow: "Suggested Client Case · Live on Homepage",
      year: "Content Gap",
      runtime: "Promote Existing Demo",
      audiences: ["all", "client"],
      format: "wide",
      animatedPreview: "flow",
      isGap: true,
      gapReason: "You ALREADY built an awesome interactive Hairline SVG animation of this real estate automation on your current homepage—it's just buried at the bottom! Promoting it to its own browsable card gives business owners an instant concrete example of AI ROI.",
      gapOutline: [
        "Embed your existing animated Hairline isometric flow right inside the card preview & modal",
        "Show the exact 1-approval workflow: Listing → Social posts, Voiceover Reels, Flyer, Email, MLS",
        "Add a simple 'Hours saved per listing' callout and a 'Want this for your business?' CTA"
      ],
      tagline: "[GAP IDEA] Promote your existing animated real-estate AI workflow into a clickable client showcase card.",
      synopsis: "You already have the interactive diagram coded on paramore.design. Giving it a dedicated slot in the Business lens lets small business owners immediately picture what 'practical AI automation' actually looks like—with one human approval step.",
      role: "AI Workflow Architecture",
      impact: "Zero-effort win: reuses your existing Hairline animation",
      chips: ["AI Automation", "Client Build", "Content Gap", "Quick Win"],
      url: null
    },
    {
      id: "gap-ark-dating",
      title: "Ark Dating: 1 Codebase, 2 Distinct Brands",
      eyebrow: "Suggested Case Study · On Your Résumé",
      year: "Content Gap",
      runtime: "Top 5 Christian App",
      audiences: ["all", "employer"],
      format: "standard",
      isGap: true,
      gapReason: "Ark Dating is one of the strongest proof points on your résumé (white-labeled Mutual into a top-5 Christian dating app with dual design systems and no second engineering team), yet it has no visual card on /work.",
      gapOutline: [
        "Side-by-side Mutual vs. Ark screens sharing one component architecture",
        "How dual token themes gave Ark an authentic brand without duplicating eng work",
        "Outcome: Top 5 Christian dating app in the App Store"
      ],
      tagline: "[GAP IDEA] Missing from /work today—proves you can scale multi-brand systems without doubling headcount.",
      synopsis: "Hiring managers for Staff/Lead Design Systems roles love seeing multi-brand architecture in production. Turning your résumé bullets for Ark Dating into a crisp 3-screen case study fills a big visual gap.",
      role: "Founding Designer · Director of UI/UX",
      impact: "Top 5 Christian dating app · Zero extra engineering headcount",
      chips: ["Design Systems", "0→1 Founder", "Multi-Brand", "Content Gap"],
      url: null
    },
    {
      id: "gap-golfsheds",
      title: "GolfSheds: Fractional AI & Ops Platform",
      eyebrow: "Suggested Client Case · On Your Résumé",
      year: "Content Gap",
      runtime: "Ongoing Advisory + Build",
      audiences: ["all", "client"],
      format: "standard",
      isGap: true,
      gapReason: "The Tree Service proves you can ship a 4-week custom tool; GolfSheds proves you can operate as a fractional AI/product partner across an entire business (knowledge base, JobTread API, dashboards, handbooks).",
      gapOutline: [
        "Architecture diagram of the connected tools (AI knowledge base + JobTread API + department dashboards)",
        "Before/After ops friction for the team",
        "Positioning for retainer / fractional engagements"
      ],
      tagline: "[GAP IDEA] Shows freelance clients you don't just build websites—you modernize whole company operations.",
      synopsis: "Already listed on your résumé. Adding even a concise overview card with 2 anonymized dashboard screenshots unlocks higher-ticket fractional product & AI consulting conversations.",
      role: "Fractional Product & AI Lead",
      impact: "Unlocks retainer & fractional advisory inquiries",
      chips: ["Client Build", "AI Automation", "Fractional", "Content Gap"],
      url: null
    },
    {
      id: "gap-utah-valley-bride",
      title: "Utah Valley Bride: 138-Vendor Portal",
      eyebrow: "Suggested Client Case · Deployed Aug 2026",
      year: "Content Gap",
      runtime: "Workflow Replacement",
      audiences: ["all", "client"],
      format: "standard",
      isGap: true,
      gapReason: "A super relatable small-business story ('replaced a spreadsheet + manual email loop for 138 vendors'). Local business owners instantly recognize their own spreadsheet pain here.",
      gapOutline: [
        "The 'Before': tangled spreadsheets and email threads",
        "The 'After': clean submission & review portal for 138 vendors",
        "Timeline & business owner quote"
      ],
      tagline: "[GAP IDEA] Relatable 'killed the spreadsheet + email chaos' story for local service businesses.",
      synopsis: "Small business owners often don't think they need 'AI'—they just hate messy spreadsheets and email chains. This card translates your skills into plain business outcomes.",
      role: "Designer & Developer",
      impact: "138 vendor submissions streamlined · Deployed Aug 2026",
      chips: ["Client Build", "Custom Software", "Web App", "Content Gap"],
      url: null
    },
    {
      id: "gap-enterprise-systems",
      title: "Nu Skin & Angel Studios: Enterprise Systems",
      eyebrow: "Suggested Snapshot · Org-Scale Proof",
      year: "Content Gap",
      runtime: "System Snapshots",
      audiences: ["all", "employer"],
      format: "standard",
      isGap: true,
      gapReason: "You have strong founder/indie energy—this card reassures larger hiring teams that you've also led Figma migrations, DevOps alignment, and cross-platform documentation inside bigger organizations.",
      gapOutline: [
        "Nu Skin: First Figma design system, Sketch migration, checkout/analytics UX",
        "Angel Studios: Unified cross-platform design system & documentation (2025)",
        "Short 'How I work inside larger teams' callout"
      ],
      tagline: "[GAP IDEA] Bridges startup-founder credibility with enterprise design-team readiness.",
      synopsis: "A tight two-part snapshot card showing your work at Nu Skin and Angel Studios so VPs of Design see you can thrive in both 1-person startups and multi-team orgs.",
      role: "Sr. Designer & Design Systems Contract",
      impact: "Closes the 'can a solo founder work on a big team?' objection",
      chips: ["Design Systems", "Enterprise", "Product Design", "Content Gap"],
      url: null
    },
    {
      id: "gap-finish-carpenter-offer",
      title: "AI Prototype → Production Polish Audit",
      eyebrow: "Suggested Service Card · Business Lens",
      year: "Service Offer",
      runtime: "1–2 Week Sprint",
      audiences: ["client"],
      format: "standard",
      isGap: true,
      gapReason: "Lots of founders and businesses now have vibe-coded / AI-built prototypes that feel rough or off-brand. Packaging your 'finish carpenter' craft as a concrete card inside the Business shelf turns browsing into leads.",
      gapOutline: [
        "Who it's for: teams with an 80%-there AI app or site that feels generic or clunky",
        "What's included: UX cleanup, design tokens, mobile polish, accessibility & subtle motion",
        "Direct CTA: Send me your link for a free 5-minute teardown"
      ],
      tagline: "[GAP IDEA] Productized 'Finish Carpenter' sprint for founders whose AI-built app needs real craft.",
      synopsis: "Instead of hiding services on a separate page, placing one crisp 'How We Can Work Together' card directly in the Business shelf fits naturally and converts curious clients.",
      role: "Productized Advisory & Craft Sprint",
      impact: "Turns portfolio browsers into booked scoping calls",
      chips: ["AI Craft", "Client Build", "Service Offer", "Content Gap"],
      url: null
    },
    {
      id: "gap-motion-micro-lab",
      title: "Craft Reel: Micro-Interactions & Studies",
      eyebrow: "Maker Journal · Motion & Feel",
      year: "Content Gap",
      runtime: "Bite-Sized Clips",
      audiences: ["all", "fun", "employer"],
      format: "portrait",
      animatedPreview: "hex",
      isGap: true,
      gapReason: "A living journal works best when adding an entry takes 5 minutes instead of writing a 2,000-word case study. A 'Quick Clips / Lab Notes' card format lets you drop short Rive/SwiftUI/SVG experiments regularly.",
      gapOutline: [
        "10-second looping clips: Hex Quest board juice, Hairline isometric diagrams, SwiftUI sheets",
        "Short 2-sentence 'why this feels right' caption per clip",
        "Easy to update weekly so repeat visitors always see fresh work"
      ],
      tagline: "[GAP IDEA] Low-friction lab log for Rive animations, SwiftUI physics, and small UI craft studies.",
      synopsis: "Keeps the site feeling alive and high-output. Visitors see fresh craft drops every few weeks without you having to produce a full case study every time.",
      role: "Craft & Motion Lab",
      impact: "Makes the site feel active, prolific, and worth revisiting",
      chips: ["Maker Journal", "Motion & Polish", "Craft", "Content Gap"],
      url: null
    }
  ],

  // Shelf configurations per active "Who's Watching?" profile
  shelvesByProfile: {
    all: [
      {
        id: "flagships",
        title: "Flagship Originals",
        subtitle: "Career-defining products, systems, and solo builds",
        itemIds: ["mutual", "hex-quest", "mutual-design-system", "the-tree-service", "gap-ai-finish-carpentry"]
      },
      {
        id: "business-ai",
        title: "AI, Automation & Client Systems",
        subtitle: "Practical tools that save hours and replace bloated SaaS stacks",
        itemIds: ["the-tree-service", "gap-realestate-pipeline", "gap-golfsheds", "gap-utah-valley-bride", "paramore-real-estate", "gap-finish-carpenter-offer"]
      },
      {
        id: "systems-craft",
        title: "Design Systems & Finish Carpentry",
        subtitle: "Teaching teams and AI agents to ship accessible, on-brand UI",
        itemIds: ["mutual-design-system", "spnkr", "gap-ai-finish-carpentry", "gap-ark-dating", "gap-enterprise-systems", "tava", "game-ui-kits"]
      },
      {
        id: "maker-journal",
        title: "Maker Lab & Journal",
        subtitle: "Games, weekend tools, essays, and things built for the joy of it",
        itemIds: ["hex-quest", "journal-tain", "journal-fable", "checkin", "kill-the-fish", "keeper", "screenshot-maker", "gap-motion-micro-lab"]
      }
    ],
    employer: [
      {
        id: "hiring-top",
        title: "Start Here · Staff & Director Proof",
        subtitle: "0→1 leadership, multi-brand systems, and measurable outcomes",
        itemIds: ["mutual", "mutual-design-system", "gap-ai-finish-carpentry", "gap-ark-dating", "tava"]
      },
      {
        id: "systems-ai-craft",
        title: "Design Systems & AI-Native Craft",
        subtitle: "Semantic tokens, WCAG automation, and keeping AI on-brand",
        itemIds: ["mutual-design-system", "spnkr", "gap-enterprise-systems", "game-ui-kits", "journal-fable"]
      },
      {
        id: "designer-builder",
        title: "End-to-End Designer Who Ships Code",
        subtitle: "SwiftUI, Kotlin, React, Supabase — from Figma to App Store",
        itemIds: ["the-tree-service", "hex-quest", "checkin", "screenshot-maker", "journal-tain"]
      }
    ],
    client: [
      {
        id: "client-roi",
        title: "Custom AI & Software That Pays for Itself",
        subtitle: "Built directly with me — faster and leaner than agencies or 5 SaaS tools",
        itemIds: ["the-tree-service", "gap-realestate-pipeline", "gap-golfsheds", "gap-utah-valley-bride", "gap-finish-carpenter-offer"]
      },
      {
        id: "brand-web",
        title: "Brands, Websites & Consumer Proof",
        subtitle: "The same product craft behind 40,000+ marriages, brought to your business",
        itemIds: ["paramore-real-estate", "mutual", "mutual-design-system", "journal-fable"]
      },
      {
        id: "how-i-build",
        title: "Also Built Solo (Proof of Speed & Range)",
        subtitle: "Mobile apps, games, and internal tools shipped end-to-end",
        itemIds: ["hex-quest", "spnkr", "screenshot-maker", "checkin"]
      }
    ],
    fun: [
      {
        id: "playable-lab",
        title: "Playable Games & Weekend Builds",
        subtitle: "Apps, games, and weird experiments shipped for fun",
        itemIds: ["hex-quest", "kill-the-fish", "checkin", "keeper", "spnkr", "screenshot-maker"]
      },
      {
        id: "maker-journal",
        title: "Journal, Notes & Craft Studies",
        subtitle: "Essays, design teardowns, and work-in-progress logs",
        itemIds: ["journal-tain", "journal-fable", "game-ui-kits", "gap-motion-micro-lab"]
      },
      {
        id: "serious-work",
        title: "The Day-Job Flagships",
        subtitle: "When you're curious about the bigger client & founder work too",
        itemIds: ["mutual", "mutual-design-system", "the-tree-service", "paramore-real-estate"]
      }
    ]
  }
};
