import type { APIRoute } from 'astro';
import { bookPath } from '../data/book';

/*
  robots.txt, generated so the book's path comes from src/data/book.ts and
  never goes stale when the working title changes.

  Everything except the placeholder homepage is unfinished and hidden: the
  rebuild under /new/, the book page and its short link. Each of those
  pages also carries a noindex tag — robots.txt asks crawlers not to fetch
  them; the tag keeps them out of results if a link leaks.

  Going public: remove a path from `hidden` (and its page's noindex).
*/

const hidden = ['/new/', bookPath, '/book/'];

export const GET: APIRoute = ({ site }) => {
  const lines = [
    'User-agent: *',
    ...hidden.map((path) => `Disallow: ${path}`),
    'Allow: /',
    '',
    `Sitemap: ${new URL('/sitemap-index.xml', site).toString()}`,
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
