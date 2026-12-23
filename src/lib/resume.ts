/**
 * Hunter's résumé, as data. Wording is the December 2026 résumé, unchanged.
 *
 * Used by the streaming /resume page and the printable page that the PDF is
 * made from (src/pages/resume/print.astro → scripts/build-resume-pdf.mjs).
 * public/resume.html is a passthrough page and keeps its own copy of the same
 * text: if you change wording here, change it there too, and rebuild the PDF.
 */
export interface Bullet { lead?: string; text: string }
export interface Role {
  org: string;
  title: string;
  dates: string;
  bullets: Bullet[];
  image?: string;
}

export const resume = {
  name: 'Hunter Paramore',
  headline: 'Founding Product Designer · Consumer Mobile & Social · AI-Native Prototyping',
  location: 'Lehi, UT · US remote, Pacific hours',
  phone: { label: '541.589.0294', href: 'tel:+15415890294' },
  email: 'hparamore@gmail.com',
  links: [
    { label: 'paramore.design', href: 'https://paramore.design' },
    { label: 'figma.com/@hparamore', href: 'https://www.figma.com/@hparamore' },
    { label: 'github.com/hparamore', href: 'https://github.com/hparamore' },
  ],
  updated: 'December 2026',
  summary:
    'I have been the founding designer on two consumer social apps. Mutual became the #1 LDS dating app and is behind more than 40,000 marriages, and I was its only designer for ten years. I designed the screens people spent their time in: sign-up, profiles, matching, identity verification and the paid upgrades. We did it again with Ark in 2023, now a top 5 Christian dating app. These days I design and build consumer apps and ship AI features inside them, where the design problem I care about is trust: showing someone what the model did before it counts for anything.',
  experience: [
    {
      org: 'Mutual & Ark',
      title: 'Co-Founder · Founding Designer · Director of UI/UX Design · Nights and weekends until 2021, full time after',
      dates: '2015 – 2026',
      image: '/assets/projects/mutual/MutualHero-wide.jpg',
      bullets: [
        { lead: 'Rebuilt sign-up, the flow everything else depends on.', text: 'It was one long form and plenty of people quit partway. I researched it by sitting with members while they filled it out, then prototyped two competing flows and tested them head to head. The version that shipped got 97% of people to a complete profile and about 80% through identity verification, the heaviest thing we ever asked of anyone.' },
        { lead: 'Made the app explain itself.', text: 'Members who were not matching assumed it was broken, and it was usually something fixable about their own profile. I shipped the diagnostic first, each photo’s up and down swipe counts reordered by what actually performed, then a paid Boost that fixes the problem before it charges anyone, with a refund and a free retry when results fall short. Complaints stayed near zero on a feature people normally resent.' },
        { lead: 'Designed and shipped core iOS and Android flows', text: 'on a two-week release train, working in the repo and opening pull requests against shipped builds so what launched matched what was tested. Rebuilt the interface for Liquid Glass across iOS, iPadOS and macOS in 2026.' },
        { lead: 'Took Ark from zero to one in 2023.', text: 'It started as a question about whether the product could serve a second audience. I researched the audience, designed the brand and the product end to end, and we launched it on Mutual’s existing build.' },
        { text: 'Ten years of weekly user research, most of it in person. One study ran out of a waffle place, trading free waffles for honest conversations. I brought what members actually said into the room and argued for it.' },
      ],
    },
    {
      org: 'Paramore.Design',
      title: 'Product Designer, independent · consumer apps and client product work',
      dates: '2025 – Present',
      image: '/assets/projects/hex-quest/hero.jpg',
      bullets: [
        { lead: 'Checkin,', text: 'a social app built on low-pressure presence. Friends signal that they are free instead of making plans, and there are no streaks, no nudges and nothing that makes you feel bad for missing one. I designed it, wrote it natively in Swift and Jetpack Compose, and shipped it to both stores.' },
        { lead: 'Hex Quest,', text: 'an original puzzle game on the App Store and in closed beta on Google Play. I drew the art, designed the modes and the rules, animated the gems in Rive, and wrote the game. The modes changed across 1,500+ playtests.' },
        { lead: 'I work in deep Figma and in real code, and move between them.', text: 'Claude Code, Cursor, the Anthropic and OpenAI APIs, tool use and MCP, across Swift, Kotlin and React. An idea is usually on a device the same day, which is the only way I have found to tell whether something feels good in the hand.' },
      ],
    },
    {
      org: 'Earlier',
      title: 'Senior UI/UX Designer · Nu Skin, Stotion · Day jobs while Mutual was getting off the ground',
      dates: '2014 – 2021',
      bullets: [
        { text: 'Consumer storefront at Nu Skin: checkout, discount codes and the analytics around them, measured on order completion. Before that, product work for clients at a UX studio.' },
      ],
    },
  ] as Role[],
  madeForFun: [
    {
      name: 'Zelda: Breath of the Wild UI Kit',
      text: 'A full game interface rebuilt from scratch in Figma and released free. Figma featured it on the Community homepage: 300,000+ views and 17,000+ downloads. I rebuild a complete game UI kit every year, for fun.',
      image: '/assets/images/projects/GameDesignSystem.jpg',
      href: '/projects/game-ui',
    },
    {
      name: 'SPNKr',
      text: 'A self-hosted game-server manager running eight multiplayer games off one machine, controlled entirely from Discord.',
      image: '/assets/projects/spnkr/hero.jpg',
      href: '/projects/spnkr',
    },
  ],
  skills: [
    { group: 'Consumer Mobile', items: 'Native iOS (Swift, SwiftUI) · Native Android (Kotlin, Jetpack Compose) · Core flows: onboarding, profiles, social, purchase · App Store and Play releases, review and closed beta · 0 to 1 and end to end' },
    { group: 'Design & Motion', items: 'Figma, expert: components, variables, prototyping · Interaction and visual craft · Motion in Rive, including writing the markup directly · Typography and composition · Accessibility (WCAG)' },
    { group: 'AI & Prototyping', items: 'Claude Code and Cursor daily · Anthropic and OpenAI APIs · Tool use, agents and MCP · Shipping AI features with a person in the loop · Real-code prototypes on a device the same day' },
    { group: 'Research & People', items: 'In-person user research and usability testing · A/B and concept testing · Funnel analysis · 25+ designers and engineers mentored · Guest lecturer at BYU and UVU' },
  ],
  education:
    'BFA in Graphic Design, BYU-Idaho. Certificates in Product Psychology (Growth.Design), Interaction Design Foundation and Google Analytics. Guest lecturer at BYU and UVU, and the annual UVU capstone mentor.',
};
