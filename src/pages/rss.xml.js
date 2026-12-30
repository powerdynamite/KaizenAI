import rss from '@astrojs/rss';
import { SITE } from '../config';
import { publishedPosts } from '../lib/markdown';

export async function GET(context) {
  const posts = await publishedPosts();
  return rss({
    title: `${SITE.name} Blog`,
    description: 'How Kaizen PPM works, with screenshots, and practical notes on Power Platform, Dynamics 365, Copilot and AI agents.',
    site: context.site,
    items: posts.map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: `/blog/${p.id}/` })),
  });
}
