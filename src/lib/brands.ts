/**
 * Brands & Logos (streaming theme). One entry per identity Hunter designed.
 * Files live in public/assets/brands/<slug>/. Copy uses only facts already on
 * the site; Hunter fills in anything more. `bg` is the tile color behind the
 * logo on the home row, so each card reads like a show's title card.
 *
 * Fitting a logo: crop the file to the logo's visible edges (no built-in
 * margin), then the tile adds the same breathing room to every one. If the
 * logo has its own background, either match `bg` to it so no box shows, or use
 * `fill` for art made to run to the edges. `size` nudges a logo that looks
 * bigger or smaller than its neighbors (1 is normal).
 */
export interface LogoArt { src: string; bg: string; fill?: boolean; size?: number }
/** `full` spans the whole row, `wide` two columns, `tall` two rows, `icon` rounds a square app icon. */
export interface BrandShot extends LogoArt { alt: string; full?: boolean; wide?: boolean; tall?: boolean; icon?: boolean }
export interface Brand {
  slug: string;
  name: string;
  meta: string;
  blurb: string;
  about: string[];
  cover: LogoArt;
  shots: BrandShot[];
  link?: { label: string; href: string };
}

const B = '/assets/brands';
const LIGHT = '#F4F1EC';
const DARK = '#1F1F1F';
const BLACK = '#000000';
const PEACH = '#F4E0D4'; // Tain's icon background
const MINT = '#D1E3CE'; // Fresh Start Sourdough's background

export const brands: Brand[] = [
  {
    slug: 'mutual',
    name: 'Mutual',
    meta: 'Dating app · Brand identity',
    blurb: 'The identity for the #1 LDS dating app, refreshed in 2024.',
    about: [
      'As Mutual’s only designer for ten years, I designed its brand identity, from the logo to the screens it lives on. These marks are from the 2024 brand update.',
      'The marks come in color, black and white, with horizontal and stacked lockups so they hold up from an app icon to a banner.',
    ],
    cover: { src: `${B}/mutual/horizontal-color.svg`, bg: LIGHT },
    shots: [
      { src: `${B}/mutual/horizontal-color.svg`, alt: 'Mutual horizontal logo in color', bg: LIGHT, wide: true },
      { src: `${B}/mutual/horizontal-white.svg`, alt: 'Mutual horizontal logo in white', bg: DARK, wide: true },
      { src: `${B}/mutual/vertical-color.svg`, alt: 'Mutual stacked logo in color', bg: LIGHT },
      { src: `${B}/mutual/mark-color.svg`, alt: 'Mutual mark in color', bg: '#FFFFFF', size: 0.85 },
      { src: `${B}/mutual/heart-pink.png`, alt: 'Mutual heart icon, pink', bg: LIGHT },
      { src: `${B}/mutual/heart-blue.png`, alt: 'Mutual heart icon, blue', bg: LIGHT },
      { src: `${B}/mutual/heart-yellow.png`, alt: 'Mutual heart icon, yellow', bg: DARK },
      { src: `${B}/mutual/social.png`, alt: 'Mutual mark on dark', bg: DARK, wide: true },
      { src: `${B}/mutual/heart-black.png`, alt: 'Mutual heart icon, black', bg: LIGHT },
    ],
    link: { label: 'See the Mutual story', href: '/projects/mutual' },
  },
  {
    slug: 'ark',
    name: 'Ark',
    meta: 'Dating app · Brand identity',
    blurb: 'Mutual’s sister app, a dating app for Christians.',
    about: [
      'Ark is the second dating app we built off the same product as Mutual, now one of the top Christian dating apps in the App Store. I designed its brand alongside Mutual’s and ran both from one design system.',
      'The set includes mark-only, horizontal, stacked and wordmark lockups in color, black and white.',
    ],
    cover: { src: `${B}/ark/horizontal-tagline-color.png`, bg: LIGHT, size: 0.84 },
    shots: [
      { src: `${B}/ark/horizontal-tagline-color.png`, alt: 'Ark horizontal logo with tagline, color', bg: LIGHT, wide: true },
      { src: `${B}/ark/horizontal-white.png`, alt: 'Ark horizontal logo in white', bg: DARK, wide: true },
      { src: `${B}/ark/vertical-color.png`, alt: 'Ark stacked logo in color', bg: LIGHT },
      { src: `${B}/ark/mark-color.png`, alt: 'Ark mark in color', bg: '#FFFFFF', size: 0.85 },
    ],
  },
  {
    slug: 'checkin',
    name: 'Checkin',
    meta: 'Social app · Logo & icon',
    blurb: 'A campfire flame for an app where friends check in when they’re free.',
    about: [
      'Checkin replaces “anyone free?” texts with a campfire you check in at. The flame is the whole brand: the logo, the app icon and the splash screen all grow from it.',
      'I designed and built Checkin, from first sketch to launch on iOS and Android.',
    ],
    cover: { src: `${B}/checkin/flame.svg`, bg: '#1B1210', size: 1.12 },
    shots: [
      { src: `${B}/checkin/flame.svg`, alt: 'Checkin flame logo', bg: '#1B1210', wide: true },
      { src: `${B}/checkin/splash.jpg`, alt: 'Checkin splash screen with the logo', bg: DARK, tall: true, fill: true },
      { src: `${B}/checkin/app-icon.jpg`, alt: 'Checkin app icon', bg: DARK, icon: true },
      { src: `${B}/checkin/social.jpg`, alt: 'Checkin social logo', bg: DARK, fill: true },
    ],
    link: { label: 'Visit checkinapp.app', href: 'https://checkinapp.app' },
  },
  {
    slug: 'paramore-design',
    name: 'Paramore Design',
    meta: 'My studio · Brand identity',
    blurb: 'The mark for my studio, and this site.',
    about: [
      'Paramore Design is the name I work under for client and personal projects, including this site.',
    ],
    cover: { src: `${B}/paramore-design/wordmark.png`, bg: BLACK },
    shots: [
      { src: `${B}/paramore-design/wide.png`, alt: 'Paramore Design wide logo', bg: DARK, wide: true },
      { src: `${B}/paramore-design/mark.png`, alt: 'Paramore Design square logo', bg: BLACK, fill: true },
      { src: `${B}/paramore-design/wide-solo.png`, alt: 'Paramore Design wordmark', bg: DARK, full: true },
    ],
  },
  {
    slug: 'the-tree-service',
    name: 'The Tree Service',
    meta: 'Client · Logo',
    blurb: 'The mark for a tree crew’s field app and admin tools.',
    about: [
      'The Tree Service is a tree crew I built field and office software for. This is the mark that sits on the app and its tools.',
    ],
    cover: { src: `${B}/tree-service/scene.svg`, bg: '#2F673D', fill: true },
    shots: [
      { src: `${B}/tree-service/scene.svg`, alt: 'The Tree Service logo', bg: '#2F673D', wide: true, fill: true },
      { src: `${B}/tree-service/logo.svg`, alt: 'The Tree Service app icon', bg: LIGHT, icon: true },
    ],
    link: { label: 'See the project', href: '/projects/the-tree-service' },
  },
  {
    slug: 'airsoft-allstars',
    name: 'Airsoft Allstars',
    meta: 'Logo & icon',
    blurb: 'A bold wordmark and badge icon for Airsoft Allstars.',
    about: [
      'The logo pairs a heavy wordmark with an orange badge icon that can stand on its own.',
    ],
    cover: { src: `${B}/airsoft-allstars/cover.jpg`, bg: '#1A1A1A', fill: true },
    shots: [
      { src: `${B}/airsoft-allstars/cover.jpg`, alt: 'Airsoft Allstars logo on a textured background', bg: '#1A1A1A', wide: true, fill: true },
      { src: `${B}/airsoft-allstars/logo-dark-text.png`, alt: 'Airsoft Allstars logo with dark text', bg: LIGHT, wide: true },
      { src: `${B}/airsoft-allstars/icon.png`, alt: 'Airsoft Allstars badge icon', bg: LIGHT },
      { src: `${B}/airsoft-allstars/icon-texture.png`, alt: 'Airsoft Allstars icon on a textured background', bg: '#1A1A1A', fill: true },
    ],
  },
  {
    slug: 'paramore-real-estate',
    name: 'Paramore Real Estate',
    meta: 'Family business · Brand identity',
    blurb: 'A rebrand for my father’s real estate business in Burns, Oregon.',
    about: [
      'The old black and red vanished into the high-desert landscape. The orange that replaced it is visible from down the street, on signs, the website and everything in between.',
      'The set covers horizontal, stacked and mark-only lockups in color, black and white.',
    ],
    cover: { src: `${B}/paramore-real-estate/horizontal-white.svg`, bg: BLACK },
    shots: [
      { src: `${B}/paramore-real-estate/horizontal-white.svg`, alt: 'Paramore Real Estate horizontal logo, orange and white on black', bg: BLACK, wide: true },
      { src: `${B}/paramore-real-estate/horizontal-color.svg`, alt: 'Paramore Real Estate horizontal logo in color', bg: LIGHT, wide: true },
      { src: `${B}/paramore-real-estate/vertical-color.svg`, alt: 'Paramore Real Estate stacked logo', bg: LIGHT },
      { src: `${B}/paramore-real-estate/mark-color.svg`, alt: 'Paramore Real Estate mark', bg: '#FFFFFF', size: 0.85 },
    ],
    link: { label: 'See the project', href: '/projects/paramore-real-estate' },
  },
  {
    slug: 'harney-county',
    name: 'Harney County',
    meta: 'County · Logo & icons',
    blurb: 'A county logo for Harney County, Oregon, with a matching icon set.',
    about: [
      'The badge puts the county’s cattle, timber and wagon-wheel history into one round badge, with a ribbon for the name. A set of simple icons carries the same wildlife and landscape onto smaller pieces.',
    ],
    cover: { src: `${B}/harney-county/logo.png`, bg: LIGHT, size: 1.16 },
    shots: [
      { src: `${B}/harney-county/logo.png`, alt: 'Harney County logo in color', bg: LIGHT, wide: true, size: 1.2 },
      { src: `${B}/harney-county/logo-bw.png`, alt: 'Harney County logo in black and white', bg: '#FFFFFF' },
      { src: `${B}/harney-county/icons.jpg`, alt: 'Harney County icon set: cattle, quail, trees, hawk and grass', bg: '#FFFFFF', full: true, size: 1.3 },
    ],
  },
  {
    slug: 'tain',
    name: 'Tain',
    meta: 'Web app · App icon',
    blurb: 'The icon for a diary of everything you’ve loved.',
    about: [
      'Tain is a personal diary of everything you loved, from books and games to hiking trails, ranked by comparison instead of star ratings. I designed and built it, icon included.',
    ],
    cover: { src: `${B}/tain/wordmark.png`, bg: PEACH },
    shots: [
      { src: `${B}/tain/wordmark.png`, alt: 'Tain logo', bg: PEACH, wide: true },
      { src: `${B}/tain/icon.png`, alt: 'Tain app icon', bg: DARK, icon: true },
    ],
    link: { label: 'Read about building Tain', href: '/blog/posts/building-tain' },
  },
  {
    slug: 'fresh-start-sourdough',
    name: 'Fresh Start Sourdough',
    meta: 'Sourdough bakery · Logo',
    blurb: 'A loaf drawn in one line, inside a round badge.',
    about: [
      'The badge centers on a scored loaf drawn as one continuous line, with the name set around it and a sprig of wheat on each side.',
      'A horizontal version keeps the wheat and the lettering for headers and other narrow spaces.',
    ],
    cover: { src: `${B}/fresh-start-sourdough/badge.svg`, bg: MINT, size: 1.3 },
    shots: [
      { src: `${B}/fresh-start-sourdough/horizontal.svg`, alt: 'Fresh Start Sourdough horizontal logo', bg: MINT, wide: true },
      { src: `${B}/fresh-start-sourdough/badge.svg`, alt: 'Fresh Start Sourdough badge', bg: MINT, size: 1.1 },
      { src: `${B}/fresh-start-sourdough/horizontal-white.svg`, alt: 'Fresh Start Sourdough horizontal logo in white', bg: DARK, wide: true },
      { src: `${B}/fresh-start-sourdough/badge-light.svg`, alt: 'Fresh Start Sourdough badge on black', bg: BLACK, size: 1.1 },
    ],
  },
  {
    slug: 'paramore-art-works',
    name: 'Paramore Art Works',
    meta: 'Art business · Logo',
    blurb: 'A leafy sprig over a wide serif wordmark.',
    about: [
      'A single sprig sits above the name in a widely spaced serif. It works in one color, so it holds up as a rubber stamp as well as it does in print.',
    ],
    cover: { src: `${B}/paramore-art-works/logo-dark.svg`, bg: LIGHT, size: 1.12 },
    shots: [
      { src: `${B}/paramore-art-works/logo-dark.svg`, alt: 'Paramore Art Works logo', bg: LIGHT, wide: true, size: 1.2 },
      { src: `${B}/paramore-art-works/logo-white.svg`, alt: 'Paramore Art Works logo in white', bg: DARK },
    ],
  },
];

// Order follows Hunter's list (2026-12-19). Golden Tavern goes after Paramore
// Real Estate once its logo file turns up.
const ORDER = ['mutual', 'ark', 'airsoft-allstars', 'paramore-real-estate', 'the-tree-service',
  'harney-county', 'paramore-design', 'fresh-start-sourdough', 'paramore-art-works', 'tain', 'checkin'];
brands.sort((a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug));

/** Inline style for a logo's box: its color, plus its size when adjusted. */
export const artStyle = (a: LogoArt) => `background:${a.bg}${a.size ? `;--logo-size:${a.size}` : ''}`;

export const brandItems = () =>
  brands.map((b) => ({
    title: b.name,
    href: `/brands/${b.slug}`,
    logo: b.cover,
    imageAlt: `${b.name} logo`,
    meta: b.meta,
    blurb: b.blurb,
  }));
