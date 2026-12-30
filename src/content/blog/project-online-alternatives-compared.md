---
title: 'Project Online alternatives: five options compared'
description: 'Project Online is closed. Compare Planner, Project desktop, Project Server, Project Operations and a PPM app on Power Platform, limits included.'
date: 2026-12-30
category: Kaizen PPM
tags: [Project Online, Microsoft Planner, Project Server, Dynamics 365, PPM, PMO]
image: /blog/og/project-online-alternatives-compared.png
---

Your company used Project Online, and it is closed. Plans may now sit in saved files and spreadsheets. Somebody must decide what comes next, and each option does a different job.

**The short answer:** Choose Planner for team planning, Project desktop for detailed schedules, Project Server to stay on your own servers, and Dynamics 365 Project Operations when you bill customers for projects. A PPM app on Power Platform, such as our Kaizen PPM, puts projects, people, hours and costs in one app. Do not expect a one-to-one copy of Project Online. Microsoft says that a destination [is not necessarily a replacement for every feature](https://learn.microsoft.com/en-us/planner/prepare-for-project-online-retirement).

Microsoft [retired Project Online on 30 September 2026](https://techcommunity.microsoft.com/blog/plannerblog/microsoft-project-online-is-retiring-what-you-need-to-know/4450558). Project desktop, Project Server and Planner are not part of that retirement.

## The five options side by side

We make Kaizen PPM, so read its row with that in mind. "Check with Microsoft" means we found no clear Microsoft source.

| Option | What it is | Good for |
| --- | --- | --- |
| Planner | [Work and project planning in Microsoft 365](https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-planner-service-description) | Team tasks, and more structured projects with premium plans |
| Project desktop | [A scheduling program](https://learn.microsoft.com/en-us/office365/servicedescriptions/project-online-service-description/project-online-desktop-client-service-description) | Project managers who [write detailed schedules](https://learn.microsoft.com/en-us/planner/prepare-for-project-online-retirement) |
| Project Server Subscription Edition | [Project Server on your own servers](https://learn.microsoft.com/en-us/planner/prepare-for-project-online-retirement) | Portfolio and capacity management on premises |
| Dynamics 365 Project Operations | [An app for sales, resourcing, projects and finance](https://learn.microsoft.com/en-us/dynamics365/project-operations/welcome-to-project-operations) | Companies that sell and bill projects |
| Kaizen PPM (ours) | A PPM app on Power Platform | One app for plans, people, hours, costs and portfolios |

| Option | Portfolio view | Resource view | Timesheets | Where the data lives | How you pay |
| --- | --- | --- | --- | --- | --- |
| Planner | [Portfolios of premium plans](https://support.microsoft.com/planner/manage-multiple-plans-with-portfolios-in-microsoft-planner) | [People and capacity views](https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-planner-service-description), by licence | [Not in Microsoft's feature list](https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-planner-service-description) | [Azure (basic), Dataverse (premium)](https://learn.microsoft.com/en-us/planner/planner-security-privacy-compliance) | [Microsoft 365, plus subscriptions for premium](https://learn.microsoft.com/en-us/planner/planner-for-admins) |
| Project desktop | [Master projects that group smaller projects](https://learn.microsoft.com/en-us/office365/servicedescriptions/project-online-service-description/project-online-desktop-client-service-description) | [Team planner in the program](https://learn.microsoft.com/en-us/office365/servicedescriptions/project-online-service-description/project-online-desktop-client-service-description) | [Not in Microsoft's feature list](https://learn.microsoft.com/en-us/office365/servicedescriptions/project-online-service-description/project-online-desktop-client-service-description) | [Your .mpp files](https://learn.microsoft.com/en-us/planner/prepare-for-project-online-retirement) | [Subscription or one-time purchase](https://learn.microsoft.com/en-us/microsoft-365-apps/deploy/deployment-guide-for-project) |
| Project Server | [Portfolio analysis](https://learn.microsoft.com/en-us/project/analyzing-portfolios) | [Capacity management](https://learn.microsoft.com/en-us/planner/prepare-for-project-online-retirement) | [Yes](https://learn.microsoft.com/en-us/project/delete-timesheets-in-project-server) | [SharePoint databases on your servers](https://learn.microsoft.com/en-us/project/project-server-subscription-edition-architecture) | [SharePoint Server Enterprise licence](https://learn.microsoft.com/en-us/project/software-requirements-project-server-subscription-edition); check the other licences with Microsoft |
| Project Operations | Check with Microsoft | [Billable utilisation by person and period](https://learn.microsoft.com/en-us/dynamics365/project-operations/resource-management/resource-utilization-overview) | [Yes, with approval](https://learn.microsoft.com/en-us/dynamics365/project-operations/time/time-entry-overview) | [Dataverse, and Dynamics 365 Finance if connected](https://learn.microsoft.com/en-us/dynamics365/project-operations/environment/resource-dual-write-overview) | [User licences](https://learn.microsoft.com/en-us/dynamics365/project-operations/team-member/project-operations-team-member) |
| Kaizen PPM | Portfolios and a dashboard | People by week, month or quarter | Yes, with approval | Your own Dataverse environment | One-time set-up price, monthly support, Microsoft licences |

## Microsoft Planner, basic and premium

Planner comes [with many Microsoft 365 subscriptions](https://learn.microsoft.com/en-us/planner/planner-for-admins). Microsoft now calls basic plans "unified plans". Premium plans add [a timeline (Gantt) view, task links and a people view](https://support.microsoft.com/planner/compare-microsoft-planner-basic-vs-premium-plans).

Check the licence behind each feature. Critical path and baselines (the plan you agreed on) [need Planner and Project Plan 3](https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-planner-service-description). The same plan is needed to edit portfolios, and [only premium plans can be added to them](https://support.microsoft.com/planner/manage-multiple-plans-with-portfolios-in-microsoft-planner).

**Choose it when** your teams already work in Microsoft 365 and mostly need clear tasks, dates and owners.

**Look elsewhere when** you need timesheets with approval, which we did not find in Microsoft's feature list. Also check the size of your plans: a premium plan has [a limit of 3,000 tasks](https://support.microsoft.com/planner/compare-microsoft-planner-basic-vs-premium-plans). Our app has the same limit.

## Project desktop

Project desktop [continues as a standalone program](https://learn.microsoft.com/en-us/planner/prepare-for-project-online-retirement), but it can no longer connect to Project Online. You can get it [as a subscription with Planner and Project Plan 3, or as Project 2024 bought once through volume licensing](https://learn.microsoft.com/en-us/microsoft-365-apps/deploy/deployment-guide-for-project). Project 2024 [retires on 9 October 2029](https://learn.microsoft.com/en-us/lifecycle/end-of-support/end-of-support-2029).

**Choose it when** a few project managers build detailed schedules and you want to keep working with .mpp files.

**Look elsewhere when** team members must report hours, or managers want to see all projects in one place without opening files.

## Project Server Subscription Edition

If you know Project Web App from Project Online, you find it here again, but you run it yourself. It [works only with the Enterprise edition of SharePoint Server Subscription Edition](https://learn.microsoft.com/en-us/project/software-requirements-project-server-subscription-edition). Microsoft lists [no major new features in Project Web App](https://learn.microsoft.com/en-us/project/new-features-capabilities-project-server-subscription-edition) for this edition. It is supported [at least until 31 December 2031](https://learn.microsoft.com/en-us/lifecycle/additional-support-server-modern-lifecycle-policy).

**Choose it when** your data must stay on your own servers, or your processes depend on Project Server features.

**Look elsewhere when** nobody in your company wants to run SharePoint and database servers.

## Dynamics 365 Project Operations

Project Operations connects sales, resourcing, project management and finance. It covers [quotes, resourcing, time and expenses, project accounting and invoicing](https://learn.microsoft.com/en-us/dynamics365/project-operations/welcome-to-project-operations).

**Choose it when** sales, delivery and finance must work on the same project data.

**Look elsewhere when** your projects are internal and you do not need quotes or invoices.

## A PPM app on Power Platform, such as Kaizen PPM

Kaizen PPM is installed in your own Dataverse environment. Dataverse is Microsoft's database for business apps. Choose **Projects**, then **Executive Dashboard**. It shows budget, forecast, actual cost and health for all portfolios or one.

![The Executive Dashboard of Kaizen PPM with three projects, a total budget of 708,900 euros, and one project each on track, at risk and off track](../../assets/ppm/executive-dashboard.png)

*Fig. 1. The Executive Dashboard. Health is the colour of a project.*

Choose the area **Resources**, then **Resource Center**, to see each person week by week. In the picture, the average of the developers over twelve weeks is 52%, but Lina Haas is at 167% in the week of Jan 11.

![The Resource Center of Kaizen PPM with people in rows, weeks in columns, red cells above 100 percent, and three waiting resource requests below](../../assets/ppm/resource-center.png)

*Fig. 2. The Resource Center. Red means more than 100% of a person's time.*

People enter hours under **My work**, then **My timesheet**, and press **Submit**. A manager approves the week or sends it back.

![A draft weekly timesheet in Kaizen PPM with hours per task and day, a total of 29 hours and a Submit button](../../assets/ppm/timesheet.png)

*Fig. 3. A timesheet for one week. Thursday shows only 5 hours so far.*

**Choose it when** you want schedules, resources, timesheets, costs and portfolios together, without a per-user fee from us. You pay once for the set-up. After that, a monthly support plan covers updates and help. See [Packages](/packages/).

**Look elsewhere when** one of these limits matters to you:

- It is a new product.
- It does not open .mpp files. Save them as XML in MS Project first. We have tried moving plans with made-up files only.
- It has no Power BI reports, no report builder and no link to Teams or Outlook.
- It is in English only, tried in Edge and Chrome.
- There are no private projects. Everybody with the basic role can read all projects, without the amounts.
- If project managers get their role through a Microsoft Entra group, each of them can change every project.
- Real sign-ins were tried for a project manager and a team member, not yet for the PMO and the administrator role.
- You cannot set up your own approval steps.
- One plan can hold up to 3,000 tasks, in whole days.
- If two people change the same plan at the same time, the last change wins without a warning.
- We have not compared its results side by side with MS Project.

Microsoft licences are extra. Each person who opens the app [needs a licence with Power Apps premium rights](https://learn.microsoft.com/en-us/power-platform/admin/powerapps-licensing-faq). AI is optional and off at the start. If you switch it on, the text you send goes to Anthropic, under your own key. Some steps also send names from your draft plan, such as tasks, roles and skills, and your program and portfolio names if your administrator allows it.

Read more about [Kaizen PPM](/products/kaizen-ppm/).

## Your data

Since 30 September 2026, [projects and data are no longer accessible through Project Online](https://learn.microsoft.com/en-us/planner/prepare-for-project-online-retirement). You can still use what you saved, such as .mpp files, exported data and spreadsheets.

Also look at your SharePoint sites. Content that does not depend on Project Online [can have its own lifecycle](https://learn.microsoft.com/en-us/planner/prepare-for-project-online-retirement), so some documents may still be there.

Collect these files in one place before you choose. Then test one real plan in the option you prefer. Kaizen PPM can bring in MS Project XML, saved Project Online exports (which have no task links) and spreadsheets. Our [migration checklist](/blog/leaving-project-online-checklist/) helps you decide what to move.

## Five questions to decide

1. **Do people report hours that a manager approves?** If yes, check timesheets first.
2. **Who must see all projects at once?** That is your portfolio view.
3. **Do you bill customers for projects?** If yes, look at Project Operations.
4. **Must the data stay on your own servers?** If yes, look at Project Server.
5. **How many people will open the tool, and what licences do they already have?** This decides much of the cost.

Want to see Kaizen PPM with your own work? Bring one plan that you know well. [Request a demo](/contact/?topic=Kaizen%20PPM%20demo).

## Questions people ask

### What is the official Project Online replacement?

There is no single one. Microsoft names [Planner, Project desktop, Project Server Subscription Edition and Dynamics 365 Project Operations](https://techcommunity.microsoft.com/blog/plannerblog/microsoft-project-online-is-retiring-what-you-need-to-know/4450558), depending on your needs.

### Can I use more than one option?

Yes. Microsoft notes that [some organisations might use more than one destination](https://learn.microsoft.com/en-us/planner/prepare-for-project-online-retirement) for different kinds of work.

*The projects, people and amounts in the pictures are made up. The screens are from Kaizen PPM 1.9.*
