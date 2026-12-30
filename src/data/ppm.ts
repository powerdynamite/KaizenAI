import type { Faq } from './services';

// Every statement here was checked against version 1.9.0.0 of the app (December 2026).
// When the app changes, change it here: pages, Markdown versions and structured data follow.
export const PPM = {
  name: 'Kaizen PPM',
  path: '/products/kaizen-ppm/',
  seoTitle: 'Kaizen PPM: Project Portfolio Management on Power Platform',
  metaDescription:
    'Plans, people, costs, risks and portfolios in one app, in your own Microsoft environment. For teams that used Microsoft Project or Project Online.',
  definition:
    'Kaizen PPM is a project and portfolio management app on Microsoft Power Platform and Dataverse. Plans, people, hours, costs and risks are in one place, and that place is your own Microsoft environment.',
  intro:
    'It works the way people know from Microsoft Project and Project Online: linked tasks, an agreed plan to compare with, resources, timesheets and portfolios. You pay once for the deployment, not per user.',
};

/** What a visitor asks, and where the app answers it. `post` is linked once that article is published. */
export const questions = [
  { q: 'One supplier is late. What else just moved?', a: 'Tasks are linked, so the next ones move too. The thin line under each bar is the plan you agreed on.', where: 'Project, Schedule', post: 'one-supplier-is-late-what-else-moved' },
  { q: 'Who has too much work?', a: 'Every person, week by week. One list shows who is overbooked and by how many hours.', where: 'Resource Center', post: 'team-is-35-percent-busy-one-person-at-145' },
  { q: 'Over budget. Since when?', a: 'The cost of every task next to the plan you agreed on, and budget, forecast and actual cost month by month.', where: 'Project, Financials', post: 'over-budget-since-when' },
  { q: 'Where did the week go?', a: 'People see their tasks from all projects, enter their hours and send the week. A manager approves it.', where: 'My work, timesheets', post: 'friday-4-pm-where-did-the-week-go' },
  { q: 'Is a risk about to hurt us?', a: 'Risks, issues, changes and decisions in one project log. High open risks change the health of the project, and it tells you why.', where: 'Project, Risk & Governance', post: 'is-your-risk-list-asleep' },
  { q: 'Which project needs you today?', a: 'All projects on one page with health, end date, cost and the highest open risks.', where: 'Executive Dashboard', post: 'which-project-needs-you-today' },
];

export const capabilities = [
  { title: 'Schedule', body: 'Gantt chart with task levels, four kinds of links, critical tasks, automatic dates and baselines. Move bars with the mouse. Also as a board, timeline, network diagram and calendar.' },
  { title: 'People', body: 'Workload by week, month or quarter, a team planner across projects, and requests that a resource manager accepts, changes or rejects.' },
  { title: 'Timesheets', body: 'People enter hours by day and send the week. Approved hours become actual work and actual cost in the project.' },
  { title: 'Costs', body: 'Cost per task from hours and rates, fixed costs, budget, forecast and actual cost by month, and earned value.' },
  { title: 'Risks and project log', body: 'Risks with a 5×5 map, issues, change requests, decisions, deliverables and lessons learned in one list per project.' },
  { title: 'Project health', body: 'Rules look at the end date, the cost and the open high risks, and give the reasons in words. A project manager can set the health by hand, with a reason.' },
  { title: 'Ideas and proposals', body: 'An idea becomes a proposal with costs, benefits and dates. When it is approved, the project is created from it.' },
  { title: 'Programs and portfolios', body: 'Group projects and see health, progress and cost together. Compare proposals by value within a budget.' },
  { title: 'Reports', body: 'Late and slipping tasks, milestones, overbooked people, cash flow, cost overruns and more. Print them or save them as CSV.' },
  { title: 'Boards and sprints', body: 'Buckets, sprints with a backlog column, and labels for teams that work in short cycles.' },
];

/** The AI that is built and tested today. */
export const aiToday = [
  { title: 'Tell the app', who: 'One sentence, one card', body: 'Write a new risk or issue the way you would say it. The app fills in the form. You check it, and only then you save it.' },
  { title: 'Plan assistant', who: 'A description, a draft plan', body: 'Describe the project. The AI drafts tasks, days, order and roles, and the app works out the dates. You change what you like before anything is saved.' },
  { title: 'You see what is sent', who: 'Before it is sent', body: 'Names of people the app knows, e-mail addresses, phone numbers and amounts are hidden first. You can hide more words. No filter is perfect, so read the text before you send it.' },
  { title: 'Your key, your limit', who: 'Off until you switch it on', body: 'The AI is Claude from Anthropic, with your own key. You decide who may use it and how many dollars a person and the company may spend.' },
];

/** Ideas we have for later. Not built, not promised, no dates. */
export const aiLater = [
  'Ask a question about your projects in plain language, such as “which projects are late and over budget?”',
  'A first draft of the status report from what changed since the last one, with your own key',
  'Notice when a new idea is almost the same as an older one',
  'A range for how long a task may take, from similar work you have finished',
];

export const aiNever = [
  'AI does not set the health of a project. Rules do, or a person with a reason.',
  'AI does not save anything by itself. A person checks it and presses the button.',
  'AI does not choose people. It suggests roles, and a person picks who does the work.',
  'Kaizen PPM has no chatbot of its own. Every AI step has one fixed job.',
];

/** How Kaizen PPM is sold: deployed once into the customer's tenant, not rented per user. */
export const ownership = {
  title: 'Pay once, not per user',
  lead: 'Most project tools rent you seats: per user, per month, for as long as you use them. With Kaizen PPM you buy a result: a working app in your own environment, fitted to the way you work, at a fixed price.',
  points: [
    { title: 'It runs in your environment', body: 'Kaizen PPM is installed in your own Power Platform environment. We run no server for it, and your people sign in with their work account.' },
    { title: 'One price to deploy', body: 'A one-time fixed price, with set-up, training and, if you need it, bringing your plans across. No per-user fee from us, however many people use it.' },
    { title: 'Then a managed plan', body: 'After go-live, a monthly support plan covers updates, fixes and help. Month to month, cancel with 30 days’ notice.' },
    { title: 'Changes at a fixed price', body: 'You have a wish? You get one page that says what it does and what it does not do, and a fixed price, before any work starts.' },
  ],
  note: 'Microsoft licences are extra: each person who opens the app needs a licence for premium Power Apps, usually Power Apps Premium, bought from Microsoft or your reseller. People who are only planned and never sign in need none.',
};

export const migrationSources = [
  { name: 'Microsoft Project', how: 'Save the plan as XML in Microsoft Project, then add it. You can add many plans at once.' },
  { name: 'Project Online', how: 'Microsoft closed it on 30 September 2026. Plans that you saved before that day can be brought in.' },
  { name: 'Project for the web (Planner premium)', how: 'Choose the plans from a list, if they are in the same environment, or add the Excel export.' },
  { name: 'Excel and CSV', how: 'One row per task. You choose which column is what and see problems before anything is saved.' },
];

export const migrationNotes = {
  comes: 'Tasks, links, people, assignments, calendars, rates and the first baseline of a Microsoft Project file. Your own fields too: you choose where they go.',
  stays: 'Baselines 1 to 10, and the links in files that were exported from Project Online as data. Before anything is saved you see what was found and what will not come across.',
};

/** Said openly, so nobody finds out after the contract. */
export const knowFirst = [
  { title: 'New product', body: 'Kaizen PPM is new. We fit it to each client and show it with your own plans before you decide.' },
  { title: 'Plan size', body: 'Up to 3,000 tasks in one plan. Plans are in whole days, without times of day.' },
  { title: 'Language and browser', body: 'The app is in English, for Edge and Chrome.' },
  { title: 'Not included', body: 'No .mpp files (save them as XML first), no Teams or Outlook add-in, no Power BI reports. Your data is in Dataverse, so your own team can build on it.' },
  { title: 'Who can read', body: 'Everybody with access can read all projects, but not the money. Amounts are shown only to project managers, the PMO and administrators.' },
];

export const ppmFaqs: Faq[] = [
  { q: 'What is Kaizen PPM?', a: 'Kaizen PPM is a project and portfolio management app on Microsoft Power Platform and Dataverse. It covers ideas, proposals, projects, programs and portfolios, with schedules, people, timesheets, costs, risks and reports.' },
  { q: 'Is Kaizen PPM an alternative to Microsoft Project Online?', a: 'Yes. It has schedules with links and baselines, resources and resource requests, timesheets, costs and portfolios. Microsoft closed Project Online on 30 September 2026, so we bring in the plans you saved before that day, best as XML from Microsoft Project. There are no Power BI reports and no private projects in Kaizen PPM.' },
  { q: 'Can we bring our Microsoft Project plans?', a: 'Yes. Save each plan as XML in Microsoft Project and add the files, many at once. Before anything is saved you see how many tasks, people and links were found and what will not come across. Files in the .mpp format cannot be opened directly.' },
  { q: 'Where is our project data stored?', a: 'In your own Microsoft Dataverse environment, in the region you chose for it. There is one exception, and only if you switch it on: the optional AI sends the text you type to Anthropic, with your own key. Some steps of the Plan assistant also send names from the draft plan, such as tasks, roles and skills, and your program and portfolio names if your administrator allows it. Names the app knows, e-mail addresses, phone numbers and amounts are hidden first, and you see the text before it is sent.' },
  { q: 'Who can see what?', a: 'The app brings four roles: user, project manager, PMO and administrator. You give them to people or to groups from Microsoft Entra ID. Everybody with access can read the projects. Amounts are hidden from team members, and the internal rate of a person is hidden from project managers too.' },
  { q: 'What licences do users need?', a: 'Each person who opens the app needs a Microsoft licence for premium Power Apps, usually Power Apps Premium. People who are only planned and never sign in need none. There is no per-user fee from us: you pay once for the deployment (see Packages), then a monthly support plan.' },
  { q: 'Does Kaizen PPM use AI?', a: 'Only if you want it. With your own Anthropic key you can write a new risk or issue as one sentence, or get a draft plan from a description. A person checks everything before it is saved. Without a key the AI is off, and the rest of the app works the same.' },
];
