// English lives at the root, Indonesian under /id/. Only exact translations are paired: the pairs feed the hreflang
// tags, the sitemap-visible pages and the language switch. Add a pair here when a page gets a translation.
import { services, servicePath } from '../data/services';

export type Lang = 'en' | 'id';

const pairs: [en: string, id: string][] = [
  ['/', '/id/'],
  ['/projects/', '/id/proyek/'],
  ['/services/', '/id/jasa/'],
  ['/pricing/', '/id/harga/'],
  ['/about/', '/id/tentang/'],
  ...services.map((s): [string, string] => [servicePath(s, 'en'), servicePath(s, 'id')]),
];
const toId = new Map(pairs);
const toEn = new Map(pairs.map(([en, id]) => [id, en]));

/** Closest page for the switch when there is no exact translation (no hreflang for these). */
const nearest: Record<string, string> = { '/hire-me/': '/id/jasa/', '/blog/': '/id/artikel/', '/id/artikel/': '/blog/' };

export const langOf = (path: string): Lang => (path === '/id' || path.startsWith('/id/') ? 'id' : 'en');

export function alternates(path: string): { en: string; id: string } | undefined {
  if (toId.has(path)) return { en: path, id: toId.get(path)! };
  if (toEn.has(path)) return { en: toEn.get(path)!, id: path };
  return undefined;
}

export function switchHref(path: string): string {
  const alt = alternates(path);
  const home = langOf(path) === 'id' ? (path.startsWith('/id/artikel/') ? '/blog/' : '/') : path.startsWith('/blog/') ? '/id/artikel/' : '/id/';
  return (langOf(path) === 'id' ? alt?.en : alt?.id) ?? nearest[path] ?? home;
}

/** Internal link in the reader's language: the translation when it exists, otherwise the English page. */
export function localize(href: string, lang: Lang): string {
  if (lang === 'en' || !href.startsWith('/')) return href;
  const [path, hash] = href.split('#');
  const id = toId.get(path);
  return id ? id + (hash ? `#${hash}` : '') : href;
}
