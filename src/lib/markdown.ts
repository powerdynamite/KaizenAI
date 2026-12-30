// Markdown versions of each page, for AI agents and LLM tools. Each one is
// content-equivalent to its HTML page and is linked from it with
// <link rel="alternate" type="text/markdown">. They are also combined into /llms-full.txt.
import { getCollection } from 'astro:content';
import { certifications } from '../data/certifications';
import { SITE } from '../config';
import { services, type Faq, type Service } from '../data/services';
import { PPM, questions, capabilities, aiToday, aiLater, aiNever, ownership, migrationSources, migrationNotes, knowFirst, ppmFaqs } from '../data/ppm';
import { homeFaqs } from '../data/faq';
import { steps, principles } from '../data/home';
import { kits, kitSteps, kitFaqs } from '../data/tools';
import { useCases, capabilities as techAreas, experienceIntro } from '../data/experience';
import { packages, packageGroups, packageTerms, packageFaqs, packagesForService, formatPrice, serviceHref } from '../data/packages';

const u = (path: string) => `${SITE.url}${path}`;
const faqMd = (faqs: Faq[]) => faqs.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n');
const contactLine = `Contact: ${SITE.email} · ${SITE.phones.map((p) => p.display).join(' · ')} · ${u('/contact/')}`;

export const homeMd = () => `# ${PPM.name}: project and portfolio management in your own Microsoft environment

> ${PPM.definition}

${PPM.name} is made by ${SITE.name}. ${PPM.intro} [Everything about ${PPM.name}](${u(PPM.path)}).

- Founder: ${SITE.founder}
- Works: ${SITE.workMode} (home base: ${SITE.location})
- ${contactLine}

## Questions ${PPM.name} answers

${questions.map((x) => `- **${x.q}** ${x.a} (${x.where})`).join('\n')}

## ${ownership.title}

${ownership.lead}

${ownership.points.map((o) => `- **${o.title}.** ${o.body}`).join('\n')}

${ownership.note}

## Microsoft and AI services

${services.map((s) => `- [${s.title}](${u(`/services/${s.slug}/`)}): ${s.short}`).join('\n')}

## How we work

${steps.map((s) => `${s.n}. **${s.title}**: ${s.body}`).join('\n')}

## Principles

${principles.map((p) => `- **${p.title}**: ${p.body}`).join('\n')}

## Frequently asked questions

${faqMd(homeFaqs)}
`;

export const servicesIndexMd = () => `# KaizenAI services

AI and Microsoft services, end to end. Use one practice or combine several; they share the same Dataverse and Azure foundations.

${services.map((s) => `## [${s.title}](${u(`/services/${s.slug}/`)})\n\n${s.summary}\n\nTechnology: ${s.stack.join(', ')}.`).join('\n\n')}
`;

export const packagesMd = () => `# KaizenAI fixed-price packages

Fixed scope. Fixed price. Weeks, not months. The price is agreed before we start, and if we miss the agreed scope, we fix it at no extra cost. Prices are in US dollars and exclude Microsoft licences and tax.

${packageGroups.map((g) => `## ${g.title}

${g.intro}

${packages.filter((p) => p.group === g.id).map((p) => `### ${p.name}: ${formatPrice(p)}

${p.summary}${p.group !== 'monthly' ? ` Typical duration: ${p.duration}.` : ''}

${p.includes.map((x) => `- ${x}`).join('\n')}${serviceHref(p) ? `\n\nRelated: ${u(serviceHref(p)!)}` : ''}`).join('\n\n')}`).join('\n\n')}

## How fixed price works

${packageTerms.map((t) => `- **${t.title}**: ${t.body}`).join('\n')}

## Before you book

${faqMd(packageFaqs)}

To get a quote: ${u('/contact/')} or ${SITE.email}.
`;

export const serviceMd = (s: Service) => `# ${s.title}

> ${s.definition}

${s.summary}

## What you get

${s.outcomes.map((o) => `- ${o}`).join('\n')}

## How we help

${s.offerings.map((o) => `### ${o.title}\n\n${o.body}`).join('\n\n')}

## Example use cases

${s.useCases.map((c) => `- **${c.title}**: ${c.body}`).join('\n')}

## Tools we use

${s.stack.join(', ')}.

${packagesForService(s.slug).length ? `## Fixed-price packages\n\n${packagesForService(s.slug).map((p) => `- **${p.name}**: ${formatPrice(p)}, ${p.duration}. ${p.summary} (${u(`/packages/#${p.id}`)})`).join('\n')}\n\n` : ''}## Frequently asked questions

${faqMd(s.faqs)}

---

Provider: ${SITE.name}, ${SITE.workMode.toLowerCase()}. ${contactLine}
Page: ${u(`/services/${s.slug}/`)}
`;

export const ppmMd = () => `# ${PPM.name}: project and portfolio management on Microsoft Dataverse

> ${PPM.definition}

${PPM.intro}

## What does Kaizen PPM include?

${capabilities.map((c) => `- **${c.title}**: ${c.body}`).join('\n')}

## Coming from Microsoft Project or Project Online?

The Migration Tool reads your plans and shows what it found before anything is saved.

${migrationSources.map((m) => `- **${m.name}**: ${m.how}`).join('\n')}

What comes along: ${migrationNotes.comes}

What does not: ${migrationNotes.stays}

## How does Kaizen PPM use AI?

The AI takes typing away from you. It is off until you switch it on, and the app works without it.

${aiToday.map((l) => `- **${l.title}** (${l.who}): ${l.body}`).join('\n')}

### What the AI does not do

${aiNever.map((n) => `- ${n}`).join('\n')}

### Ideas for later

Not built, not promised, no dates.

${aiLater.map((n) => `- ${n}`).join('\n')}

## ${ownership.title}

${ownership.lead}

${ownership.points.map((o) => `- **${o.title}.** ${o.body}`).join('\n')}

${ownership.note}

## What you should know first

${knowFirst.map((k) => `- **${k.title}**: ${k.body}`).join('\n')}

## Frequently asked questions

${faqMd(ppmFaqs)}

---

Request a demo: ${u('/contact/?topic=Kaizen%20PPM%20demo')}
`;

export const aboutMd = () => `# About KaizenAI

KaizenAI is a remote-first, AI-first Microsoft-ecosystem services and product company, working with clients worldwide (home base: ${SITE.location}). We combine hands-on Dynamics 365 and Power Platform engineering with AI agents that handle the repetitive work.

## Why "Kaizen"?

Kaizen (改善) is the Japanese idea of continuous improvement. It means making things a little better every day, involving the people who do the work, and treating each improvement as the starting point for the next. That is how we approach technology: ship something useful early, measure it, and keep improving it.

## Founder

**${SITE.founder}**, Founder & Principal Consultant. Abdul is a Power Platform and AI solutions architect with eight years of consulting experience, delivering remotely for Microsoft partners across Europe, Australia and the Middle East. He works across Dynamics 365 CE, Dataverse, Copilot Studio and agentic AI, and is the architect behind Kaizen PPM. He also builds AI-ready Power Platform starter kits (${u('/starter-kits/')}) and Claude Code skills.

Microsoft certifications: ${certifications.map((c) => `${c.name} (${c.code})`).join(', ')}.

Profiles: ${Object.entries(SITE.founderProfiles).map(([k, v]) => `[${k}](${v})`).join(' · ')}

## What we value

- **Kaizen: change for the better**: small, steady improvements that compound.
- **Honest advice**: if a standard feature, a spreadsheet or doing nothing is the right answer, we say so.
- **Built to hand over**: you own the source, the documentation and your data, in your own tenant.
- **AI with a human in charge**: a person stays accountable for decisions.

${contactLine}
`;

export const starterKitsMd = () => `# AI-ready starter kits from KaizenAI

Starter kits, not finished products: working foundations from our Dynamics 365 and Power Platform delivery. Each one shows the approach and saves weeks of set-up. We then plan each organisation's specific requirements with them and adapt the kit to fit.

## How it works

${kitSteps.map((s, i) => `${i + 1}. **${s.title}**: ${s.body}`).join('\n')}

${kits.map((k) => `## ${k.name}

> ${k.tagline}

Maturity: ${k.maturity}${k.repo ? ` · Code: ${k.repo}` : ''}

**The problem.** ${k.problem}

What you start with:
${k.startWith.map((f) => `- ${f}`).join('\n')}

What we tailor for you:
${k.customise.map((f) => `- ${f}`).join('\n')}

AI-ready: ${k.ai}

Built with: ${k.stack.join(', ')}.`).join('\n\n')}

## Frequently asked questions

${faqMd(kitFaqs)}

Plan your version: ${u('/contact/')}
`;

export const experienceMd = () => `# KaizenAI: experience and delivered use cases

${experienceIntro}

${useCases.map((x) => `## ${x.title}

*${x.area}*

**Problem:** ${x.problem}

**Solution:** ${x.solution}

**Technologies:** ${x.tech.join(', ')}.`).join('\n\n')}

# Technologies we work with

${techAreas.map((c) => `## ${c.area}\n\n${c.items.map((i) => `- ${i}`).join('\n')}`).join('\n\n')}
`;

export const contactMd = () => `# Contact KaizenAI

We usually reply within one working day (Pakistan time, UTC+5).

- Email: ${SITE.email}
${SITE.emails.sales ? `- Sales & proposals: ${SITE.emails.sales}\n` : ''}${SITE.emails.support ? `- Kaizen PPM support: ${SITE.emails.support}\n` : ''}${SITE.emails.careers ? `- Careers: ${SITE.emails.careers}\n` : ''}${SITE.phones.map((p) => `- Phone: ${p.display}`).join('\n')}
${SITE.whatsapp ? `- WhatsApp: https://wa.me/${SITE.whatsapp}\n` : ''}- Works: ${SITE.workMode} (home base: ${SITE.location})
- Contact form: ${u('/contact/')}
- LinkedIn: ${SITE.social.linkedin}
- YouTube: ${SITE.social.youtube}

Topics we can help with: ${[...services.map((s) => s.title), 'Kaizen PPM demo'].join(', ')}.
`;

/**
 * Scheduled publishing: a post goes live at 00:00 Pakistan time (UTC+5) on its `date`,
 * unless it is a draft. The deploy workflow rebuilds the site daily so scheduled posts appear.
 */
const PKT_OFFSET_MS = 5 * 60 * 60 * 1000;
export function isPublished(data: { draft: boolean; date: Date }) {
  // PREVIEW_FUTURE=1 shows articles before their date, for a local preview only.
  if (process.env.PREVIEW_FUTURE === '1') return !data.draft;
  return !data.draft && data.date.getTime() - PKT_OFFSET_MS <= Date.now();
}

export async function publishedPosts() {
  return (await getCollection('blog', ({ data }) => isPublished(data))).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

type Post = Awaited<ReturnType<typeof publishedPosts>>[number];

/** Up to three articles to read next: same category first, then shared tags, then newest. */
export function relatedPosts(post: Post, posts: Post[], n = 3) {
  const own = new Set(post.data.tags.map((x) => x.toLowerCase()));
  const score = (p: Post) =>
    (p.data.category === post.data.category ? 10 : 0) + p.data.tags.filter((x) => own.has(x.toLowerCase())).length;
  return posts.filter((p) => p.id !== post.id && score(p) > 0).sort((a, b) => score(b) - score(a)).slice(0, n);
}

export const blogIndexMd = async () => {
  const posts = await publishedPosts();
  return `# KaizenAI Blog

How Kaizen PPM works, with screenshots, and practical notes on AI agents, Copilot, Dynamics 365, Power Platform and DevSecOps.

${posts.map((p) => `- [${p.data.title}](${u(`/blog/${p.id}/`)}) (${p.data.date.toISOString().slice(0, 10)}): ${p.data.description}`).join('\n')}
`;
};

export const postMd = (p: Awaited<ReturnType<typeof publishedPosts>>[number]) => `# ${p.data.title}

> ${p.data.description}

By ${p.data.author} · Published ${p.data.date.toISOString().slice(0, 10)}${p.data.updated ? ` · Updated ${p.data.updated.toISOString().slice(0, 10)}` : ''} · Category: ${p.data.category}
Source: ${u(`/blog/${p.id}/`)}

${(p.body ?? '').trim().replace(/!\[([^\]]*)\]\(\.\.\/\.\.\/assets\/[^)]+\)/g, '[Picture: $1]').replace(/\]\(\//g, `](${SITE.url}/`)}
`;

export const markdownResponse = (body: string) =>
  new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
