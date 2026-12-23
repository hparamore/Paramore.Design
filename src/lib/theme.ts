/**
 * Site theme switch. The streaming (Netflix-style) theme is opt-in at build
 * time, so the default build, and the live site, stay on the classic theme
 * even if this branch is merged:
 *
 *   npm run dev               -> classic theme
 *   npm run dev:streaming     -> streaming theme across the whole site
 *
 * Read it with `STREAMING` in a component's frontmatter.
 */
export const STREAMING = import.meta.env.PUBLIC_SITE_THEME === 'streaming';
