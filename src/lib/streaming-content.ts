/**
 * Content the streaming theme's rows draw on, kept in one place.
 *
 * Projects come straight from the `projects` content collection, so a new
 * project YAML shows up in the Work rows and "More to watch" automatically.
 * Journal posts are listed by hand because the blog has no collection yet;
 * keep this list in step with src/pages/blog/index.astro.
 */
import { getCollection } from 'astro:content';
import type { StreamItem } from '../components/streaming/StreamRow.astro';

export async function projectItems(): Promise<(StreamItem & { label: string; order: number; featured: boolean })[]> {
  return (await getCollection('projects'))
    .filter((p) => !p.data.draft)
    .sort((a, b) => a.data.order - b.data.order)
    .map((p) => ({
      title: p.data.title,
      href: p.data.href,
      image: p.data.tileImage || p.data.image,
      imageAlt: p.data.imageAlt || p.data.title,
      meta: p.data.label.replace(/\s*\/\/\s*/g, ' · '),
      blurb: p.data.description,
      label: p.data.label,
      order: p.data.order,
      featured: p.data.featured,
    }));
}

export const journalPosts: (StreamItem & { date: string; subtitle: string })[] = [
  {
    title: 'I Kept Forgetting the Things I Loved, So I Built an App to Remember Them',
    href: '/blog/posts/building-tain',
    image: '/assets/images/blog/building-tain.jpg',
    imageAlt: 'Cover for the article about building Tain',
    date: 'Jul 25, 2026',
    meta: 'Jul 25, 2026 · Product Design',
    subtitle: 'A diary of everything I\u2019ve consumed, ranked by comparison, with notes from me to future me. Meet Tain.',
    blurb: 'A diary of everything I\u2019ve consumed, ranked by comparison. Meet Tain.',
  },
  {
    title: 'It\u2019s Easy to Have AI Build Things That Look Finished',
    href: '/blog/posts/building-with-fable-5',
    image: '/assets/images/blog/building-with-fable-5.jpg',
    imageAlt: 'Cover for the article about building with Fable 5',
    date: 'Jun 16, 2026',
    meta: 'Jun 16, 2026 · AI Tools · Game Dev',
    subtitle: 'I gave Fable 5 a game I\u2019d failed to build for years, and learned what AI quietly skips.',
    blurb: 'I gave Fable 5 a game I\u2019d failed to build for years, and learned what AI quietly skips.',
  },
];
