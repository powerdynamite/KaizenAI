import type { Faq } from './services';

// Shown on the home page and published as FAQPage structured data.
export const homeFaqs: Faq[] = [
  { q: 'What does KaizenAI do?', a: 'We make Kaizen PPM, a project and portfolio management app that runs in your own Microsoft environment. The same team also builds AI agents, rolls out Microsoft 365 Copilot, Copilot Studio and Cowork, implements Dynamics 365 CRM and the Power Platform, and sets up secure Azure infrastructure.' },
  { q: 'What can we use now that Project Online is closed?', a: 'Microsoft closed Project Online on 30 September 2026. Kaizen PPM is one alternative: schedules with links and baselines, resources and requests, timesheets, costs, risks and portfolios. Plans that you saved before that day can be brought in, best as XML from Microsoft Project.' },
  { q: 'What does Kaizen PPM cost?', a: 'You pay once for the deployment in your own environment, at a fixed price that starts at the amount on our Packages page. There is no per-user fee from us. Each person who opens the app needs a Microsoft licence for premium Power Apps, and a monthly support plan covers updates and help after go-live.' },
  { q: 'Where is KaizenAI based, and who do you work with?', a: 'We are a remote-first team working with organisations worldwide. Engagements are run in English and delivered remotely, across time zones. Our home base is Lahore, Pakistan.' },
  { q: 'How do you use AI safely in business systems?', a: 'Every AI agent we build for a client is grounded in your own data, security-trimmed to the user it acts for, cites its sources, logs its actions and asks a person before it does anything consequential. We call this keeping a human in the loop.' },
  { q: 'Do we need Microsoft 365 Copilot licences to work with you?', a: 'No. Many of our AI agents run on Azure AI Foundry, Azure OpenAI, Claude or Copilot Studio without per-user Copilot licences. We will recommend whichever option gives the best value for your use case.' },
  { q: 'How does an engagement start?', a: 'With a free consultation. We discuss what you want to improve, then propose a small first step that can be delivered in weeks, not months, and improve from there. That is the kaizen way.' },
];
