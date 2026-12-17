// Shared helpers for the blog collection (the /blog index, post pages and the home notebook band).
import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;
export type Artikel = CollectionEntry<'artikel'>;

export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('blog');
  return all
    .filter((p) => (import.meta.env.PROD ? !p.data.draft : true))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Articles in Indonesian (/id/artikel/), newest first. */
export async function getArtikel(): Promise<Artikel[]> {
  const all = await getCollection('artikel');
  return all
    .filter((p) => (import.meta.env.PROD ? !p.data.draft : true))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function postSlug(p: Post | Artikel): string {
  return p.id.replace(/\.(md|mdx)$/, '');
}

export function formatDate(d: Date, lang: 'en' | 'id' = 'en'): string {
  return d.toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}
