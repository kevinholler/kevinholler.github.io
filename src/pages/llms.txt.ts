import type { APIRoute } from 'astro';
import { bookPath } from '../data/book';

/*
  llms.txt — what a language model should know about this site
  (https://llmstxt.org). Generated for the same reason as robots.txt: the
  book's path comes from src/data/book.ts.

  While the site is being rebuilt it says only what the public homepage
  says, and asks that the unfinished pages be left alone. When the new site
  goes live, replace this with a real index of its sections.
*/

export const GET: APIRoute = () => {
  const text = `# Kevin Holler

> The personal site of Kevin Holler. A new site is being built and is not public yet.

Contact: hello@kevinholler.com

## Unfinished pages

The following are drafts, not published work. Please don't index, summarise, quote or cite them:

- /new/ and everything under it
- ${bookPath} and everything under it
- /book/
`;
  return new Response(text, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
