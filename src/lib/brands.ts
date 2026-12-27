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
/** One picture inside a shelf tile. Boxes are [x, y, width, height] on the 280 x 172 artboards in Figma. */
export interface TileLayer {
  src: string;
  rest: Box;
  /** Where the layer grows to on hover. Leave out for a layer that stays still. */
  hover?: Box;
  /** The same picture in its hover colors; fades in over `src`. */
  hoverSrc?: string;
  /** Runs to the tile's edges, so it is cropped to fit instead of shown whole. */
  fill?: boolean;
}
export type Box = [number, number, number, number];
/** Shelf tile art, copied from the "Website Tiles" page in Hunter's Figma file (Rest and Hover artboards). */
export interface TileArt { bg: string; bgHover?: string; layers: TileLayer[] }
/** `full` spans the whole row, `wide` two columns, `tall` two rows, `icon` rounds a square app icon. */
export interface BrandShot extends LogoArt { alt: string; full?: boolean; wide?: boolean; tall?: boolean; icon?: boolean }
export interface Brand {
  slug: string;
  name: string;
  meta: string;
  blurb: string;
  about: string[];
  /** The logo on the brand's own page. The shelf uses `tile`. */
  cover: LogoArt;
  tile: TileArt;
  shots: BrandShot[];
  link?: { label: string; href: string };
}

const B = '/assets/brands';
const LIGHT = '#F4F1EC';
const DARK = '#1F1F1F';
const BLACK = '#000000';
const FULL: Box = [0, 0, 280, 172];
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
    tile: { bg: LIGHT, layers: [
      { src: `${B}/mutual/tile-bg.webp`, rest: FULL, fill: true },
      { src: `${B}/mutual/horizontal-color.svg`, rest: [53.2, 66.96, 173.59, 38.09], hover: [39.73, 64, 200.53, 44] },
    ] },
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
    tile: { bg: LIGHT, layers: [
      { src: `${B}/ark/tile-bg.webp`, rest: FULL, fill: true },
      { src: `${B}/ark/horizontal-color.svg`, rest: [61.29, 39.51, 157.42, 62.97], hover: [56.5, 37.6, 167, 66.8] },
    ] },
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
    tile: { bg: '#1B1210', layers: [
      { src: `${B}/checkin/tile-bg.webp`, rest: FULL, hover: [-11.5, -7.14, 303.25, 186.28], fill: true },
      { src: `${B}/checkin/horizontal.svg`, rest: [31.98, 49, 216.02, 74.16], hover: [23.24, 46, 233.5, 80.16] },
    ] },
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
    tile: { bg: BLACK, layers: [
      { src: `${B}/paramore-design/wordmark.png`, rest: [53.2, 74.79, 173.59, 22.42], hover: [47.99, 74.12, 184.01, 23.77] },
    ] },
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
    tile: { bg: '#2F673D', bgHover: '#256A36', layers: [
      { src: `${B}/tree-service/tile.svg`, hoverSrc: `${B}/tree-service/tile-hover.svg`, rest: [0, -1.52, 280, 175.04], hover: [-33, -31, 346, 216], fill: true },
    ] },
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
    tile: { bg: '#1A1A1A', layers: [
      { src: `${B}/airsoft-allstars/cover.jpg`, rest: [0, -1.5, 280, 175], hover: [-26, -17.75, 332, 207.5], fill: true },
    ] },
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
    tile: { bg: '#1A1A1A', layers: [
      { src: `${B}/paramore-real-estate/tile-bg.webp`, rest: FULL, fill: true },
      { src: `${B}/paramore-real-estate/horizontal-white.svg`, rest: [44, 62, 192, 48], hover: [32, 59, 216, 54] },
    ] },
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
    tile: { bg: '#92897A', bgHover: '#A1947E', layers: [
      { src: `${B}/harney-county/logo.png`, rest: [49, 23, 182, 126], hover: [45, 20, 190, 132] },
    ] },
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
    tile: { bg: PEACH, bgHover: '#F5DACA', layers: [
      { src: `${B}/tain/tile-logo.webp`, rest: FULL, hover: [-16.54, -13.25, 313.1, 192.33] },
    ] },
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
    tile: { bg: '#D7E8D4', bgHover: '#C6E4C1', layers: [
      { src: `${B}/fresh-start-sourdough/badge.svg`, rest: [82.34, 27.86, 115.3, 116.27], hover: [75, 20, 130, 132] },
    ] },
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
    tile: { bg: LIGHT, layers: [
      { src: `${B}/paramore-art-works/logo-dark.svg`, rest: [71.05, 35.91, 137.89, 100.17], hover: [53, 23, 174, 126] },
    ] },
    shots: [
      { src: `${B}/paramore-art-works/logo-dark.svg`, alt: 'Paramore Art Works logo', bg: LIGHT, wide: true, size: 1.2 },
      { src: `${B}/paramore-art-works/logo-white.svg`, alt: 'Paramore Art Works logo in white', bg: DARK },
    ],
  },
  {
    slug: 'golden-tavern',
    name: 'Golden Tavern',
    meta: 'Logo',
    blurb: 'Chunky golden lettering beside a full, frothy mug.',
    about: [
      'The Golden Tavern logo sets chunky golden lettering beside a full, frothy mug, over the line “Where adventures begin.”',
    ],
    cover: { src: `${B}/golden-tavern/logo.webp`, bg: '#2B2924', size: 1.2 },
    tile: { bg: '#2B2924', bgHover: '#3F3A30', layers: [
      { src: `${B}/golden-tavern/tile-bg.webp`, hoverSrc: `${B}/golden-tavern/tile-bg-hover.webp`, rest: FULL, fill: true },
      { src: `${B}/golden-tavern/logo.webp`, rest: [36.5, 44, 208.5, 76.75], hover: [29.11, 41, 224.81, 82.75] },
    ] },
    shots: [
      { src: `${B}/golden-tavern/logo.webp`, alt: 'The Golden Tavern logo with a beer mug', bg: '#2B2924', full: true },
    ],
  },
];

// Order follows the logo artboards in Hunter's Figma file (2026-12-27).
const ORDER = ['mutual', 'ark', 'airsoft-allstars', 'paramore-real-estate', 'checkin', 'tain',
  'the-tree-service', 'fresh-start-sourdough', 'harney-county', 'paramore-art-works', 'golden-tavern', 'paramore-design'];
brands.sort((a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug));

/** Inline style for a logo's box: its color, plus its size when adjusted. */
export const artStyle = (a: LogoArt) => `background:${a.bg}${a.size ? `;--logo-size:${a.size}` : ''}`;

/** Tile colors, for .nf-tile__logo. The Figma file is Display P3, so each hex also goes out as its P3 color. */
const p3 = (hex: string) => `color(display-p3 ${[1, 3, 5].map((i) => +(parseInt(hex.slice(i, i + 2), 16) / 255).toFixed(4)).join(' ')})`;
export const tileStyle = ({ bg, bgHover = bg }: TileArt) =>
  `--tile-bg:${bg};--tile-bg-hover:${bgHover};--tile-bg-p3:${p3(bg)};--tile-bg-hover-p3:${p3(bgHover)}`;
/** A layer's box as shares of the tile, plus the move and scale that take it to its hover box. */
export const layerStyle = ({ rest: [x, y, w, h], hover }: TileLayer) => {
  const pct = (n: number, of: number) => `${+((n / of) * 100).toFixed(3)}%`;
  const box = `left:${pct(x, 280)};top:${pct(y, 172)};width:${pct(w, 280)};height:${pct(h, 172)}`;
  if (!hover) return box;
  const [hx, hy, hw] = hover;
  return `${box};--grow:translate(${pct(hx - x, w)},${pct(hy - y, h)}) scale(${+(hw / w).toFixed(4)})`;
};

export const brandItems = () =>
  brands.map((b) => ({
    title: b.name,
    href: `/brands/${b.slug}`,
    tile: b.tile,
    meta: b.meta,
    blurb: b.blurb,
  }));
