/**
 * Brands & Logos (streaming theme). One entry per identity Hunter designed.
 * Files live in public/assets/brands/<slug>/. Copy uses only facts already on
 * the site; Hunter fills in anything more. `bg` is the tile color behind the
 * logo on the home row, so each card reads like a show's title card.
 */
export interface BrandShot { src: string; alt: string; bg: string; wide?: boolean }
export interface Brand {
  slug: string;
  name: string;
  meta: string;
  blurb: string;
  about: string[];
  cover: { src: string; bg: string };
  shots: BrandShot[];
  link?: { label: string; href: string };
}

const B = '/assets/brands';
const LIGHT = '#F4F1EC';
const DARK = '#1F1F1F';

export const brands: Brand[] = [
  {
    slug: 'mutual',
    name: 'Mutual',
    meta: 'Dating app · Brand identity',
    blurb: 'The identity for the #1 LDS dating app, refreshed in 2024.',
    about: [
      'I owned Mutual’s brand identity for ten years as its only designer, from the logo to every screen it lives on. These marks are from the 2024 brand update.',
      'The marks come in color, black and white, with horizontal and stacked lockups so they hold up from an app icon to a banner.',
    ],
    cover: { src: `${B}/mutual/horizontal-color.svg`, bg: LIGHT },
    shots: [
      { src: `${B}/mutual/horizontal-color.svg`, alt: 'Mutual horizontal logo in color', bg: LIGHT, wide: true },
      { src: `${B}/mutual/horizontal-white.svg`, alt: 'Mutual horizontal logo in white', bg: DARK, wide: true },
      { src: `${B}/mutual/vertical-color.svg`, alt: 'Mutual stacked logo in color', bg: LIGHT },
      { src: `${B}/mutual/mark-color.svg`, alt: 'Mutual mark in color', bg: '#FFFFFF' },
      { src: `${B}/mutual/heart-pink.png`, alt: 'Mutual heart icon, pink', bg: LIGHT },
      { src: `${B}/mutual/heart-blue.png`, alt: 'Mutual heart icon, blue', bg: LIGHT },
      { src: `${B}/mutual/heart-yellow.png`, alt: 'Mutual heart icon, yellow', bg: DARK },
      { src: `${B}/mutual/social.png`, alt: 'Mutual social profile logo', bg: DARK },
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
    cover: { src: `${B}/ark/horizontal-tagline-color.png`, bg: LIGHT },
    shots: [
      { src: `${B}/ark/horizontal-tagline-color.png`, alt: 'Ark horizontal logo with tagline, color', bg: LIGHT, wide: true },
      { src: `${B}/ark/horizontal-white.png`, alt: 'Ark horizontal logo in white', bg: DARK, wide: true },
      { src: `${B}/ark/vertical-color.png`, alt: 'Ark stacked logo in color', bg: LIGHT },
      { src: `${B}/ark/mark-color.png`, alt: 'Ark mark in color', bg: '#FFFFFF' },
    ],
  },
  {
    slug: 'checkin',
    name: 'Checkin',
    meta: 'Social app · Logo & icon',
    blurb: 'A campfire flame for an app where friends check in when they’re free.',
    about: [
      'Checkin replaces “anyone free?” texts with a campfire you check in at. The flame is the whole brand: the logo, the app icon and the splash screen all grow from it.',
      'I designed and built Checkin myself, from first sketch to launch on iOS and Android.',
    ],
    cover: { src: `${B}/checkin/flame.svg`, bg: '#1B1210' },
    shots: [
      { src: `${B}/checkin/flame.svg`, alt: 'Checkin flame logo', bg: '#1B1210' },
      { src: `${B}/checkin/app-icon.jpg`, alt: 'Checkin app icon', bg: DARK },
      { src: `${B}/checkin/social.jpg`, alt: 'Checkin social logo', bg: DARK },
      { src: `${B}/checkin/splash.jpg`, alt: 'Checkin splash screen with the logo', bg: DARK },
    ],
    link: { label: 'Visit checkinapp.app', href: 'https://checkinapp.app' },
  },
  {
    slug: 'paramore-design',
    name: 'Paramore Design',
    meta: 'My studio · Brand identity',
    blurb: 'The mark for my own studio, and this site.',
    about: [
      'Paramore Design is the name I work under for client and personal projects, including this site.',
    ],
    cover: { src: `${B}/paramore-design/wide-solo.png`, bg: DARK },
    shots: [
      { src: `${B}/paramore-design/wide.png`, alt: 'Paramore Design wide logo', bg: DARK, wide: true },
      { src: `${B}/paramore-design/wide-solo.png`, alt: 'Paramore Design wordmark', bg: DARK, wide: true },
      { src: `${B}/paramore-design/mark.png`, alt: 'Paramore Design square logo', bg: DARK },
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
    cover: { src: `${B}/tree-service/logo.svg`, bg: LIGHT },
    shots: [
      { src: `${B}/tree-service/logo.svg`, alt: 'The Tree Service logo', bg: LIGHT },
      { src: `${B}/tree-service/logo.svg`, alt: 'The Tree Service logo on dark', bg: '#1F2A1E' },
    ],
    link: { label: 'See the project', href: '/projects/the-tree-service' },
  },
];

export const brandItems = () =>
  brands.map((b) => ({
    title: b.name,
    href: `/brands/${b.slug}`,
    logo: b.cover,
    imageAlt: `${b.name} logo`,
    meta: b.meta,
    blurb: b.blurb,
  }));
