// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

// Last change of each article, from its front matter, for <lastmod> in the sitemap.
const posts = new URL('./src/content/blog/', import.meta.url);
const lastmod = new Map(
  readdirSync(posts).filter((f) => f.endsWith('.md')).map((f) => {
    const head = readFileSync(new URL(f, posts), 'utf8').split(/^---$/m)[1] ?? '';
    const day = head.match(/^updated:\s*(\S+)/m)?.[1] ?? head.match(/^date:\s*(\S+)/m)?.[1];
    return [`/blog/${f.replace(/\.md$/, '')}/`, day];
  }),
);

// Deployed to GitHub Pages on the custom domain (see public/CNAME).
export default defineConfig({
  site: 'https://kaizenai.systems',
  integrations: [
    sitemap({
      // Keep thin/legal pages out of the sitemap; give key pages a priority hint.
      filter: (page) => !page.endsWith('/privacy/') && !page.endsWith('/open-source/'),
      serialize(item) {
        if (item.url === 'https://kaizenai.systems/') item.priority = 1.0;
        else if (/\/(services|products)\//.test(item.url)) item.priority = 0.9;
        else if (/\/blog\/.+/.test(item.url)) item.priority = 0.7;
        const day = lastmod.get(new URL(item.url).pathname);
        if (day) item.lastmod = new Date(day).toISOString();
        return item;
      },
    }),
  ],
  // Pictures in articles get several sizes, so phones do not load the large one.
  image: { layout: 'constrained', responsiveStyles: false },
  build: { inlineStylesheets: 'always' },
  trailingSlash: 'ignore',
});
