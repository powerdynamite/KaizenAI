// /llms.txt: a curated map of the site for LLMs and AI agents (llmstxt.org community spec).
import { SITE } from '../config';
import { services } from '../data/services';
import { PPM } from '../data/ppm';
import { publishedPosts } from '../lib/markdown';

export async function GET() {
  const u = (p: string) => `${SITE.url}${p}`;
  const posts = await publishedPosts();
  const body = `# ${SITE.name}

> ${SITE.name} makes ${PPM.name}, a project and portfolio management app that runs in the customer's own Microsoft environment (Power Platform and Dataverse), for teams that used Microsoft Project or Project Online. It is also a remote-first Microsoft and AI services company working with clients worldwide. It builds AI agents, rolls out Microsoft 365 Copilot, Copilot Studio and Cowork, implements Dynamics 365 CRM and the Power Platform, builds Power BI and Microsoft Fabric analytics, and provides Azure infrastructure and DevSecOps. Work is sold as Results as a Service: an agreed result at a fixed price, deployed once and then kept running on a monthly managed plan, with no per-user fees.

Key facts:
- Founder: ${SITE.founder}, Microsoft Certified Power Platform Solution Architect Expert (PL-600), also PL-400, PL-200, PL-100, PL-900, MB-910 and DP-900
- Works: ${SITE.workMode} (home base: ${SITE.location})
- Email: ${SITE.email}
${SITE.emails.sales ? `- Sales & proposals: ${SITE.emails.sales}\n` : ''}${SITE.emails.support ? `- Kaizen PPM support: ${SITE.emails.support}\n` : ''}${SITE.emails.careers ? `- Careers: ${SITE.emails.careers}\n` : ''}- Phone: ${SITE.phones.map((p) => p.display).join(', ')}
- Website: ${SITE.url}
- LinkedIn: ${SITE.social.linkedin}
- YouTube: ${SITE.social.youtube}

Every page below has a Markdown version (the same URL path ending in \`.md\`). The complete site text is at ${u('/llms-full.txt')}.

## Product

- [${PPM.name}](${u('/products/kaizen-ppm.md')}): ${PPM.definition}

## Services

${services.map((s) => `- [${s.title}](${u(`/services/${s.slug}.md`)}): ${s.short}`).join('\n')}

## Fixed-price packages

- [Packages and prices](${u('/packages.md')}): fixed-price entry packages (from $750), projects and monthly support plans for Copilot, Dynamics 365, Power Platform, AI agents, Power BI and Kaizen PPM

## Experience

- [Delivered use cases and technologies](${u('/experience.md')}): AI agents in Teams, Copilot Cowork plugins, custom MCP connectors for Jira and Tempo, Entra ID sync, Dataverse discovery

## Starter kits

- [AI-ready starter kits](${u('/starter-kits.md')}): foundations (not finished products) that KaizenAI adapts to each organisation: configurable form engine, Dataverse audit insights, Power Platform governance hub

## Company

- [Home](${u('/index.md')}): overview, approach, principles and FAQs
- [About](${u('/about.md')}): the company and its founder
- [Contact](${u('/contact.md')}): email, phone, WhatsApp and contact form

## Blog

${posts.map((p) => `- [${p.data.title}](${u(`/blog/${p.id}.md`)}): ${p.data.description}`).join('\n')}

## Optional

- [All services overview](${u('/services.md')})
- [Blog index](${u('/blog.md')})
- [RSS feed](${u('/rss.xml')})
- [Sitemap](${u('/sitemap-index.xml')})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
