---
title: 'Project Online is gone. Where do your projects live now?'
seoTitle: 'Project Online Replacement: Where Your Projects Live Now'
description: 'A tour for former Project Online users: where projects, schedules, people, hours, costs, risks and reports are in Kaizen PPM, and what is missing.'
date: 2027-01-04
category: Kaizen PPM
tags: [Project Online, PPM, PMO, Microsoft Project, Dataverse]
image: /blog/og/project-online-is-gone-where-do-projects-live.png
---

Microsoft retired Project Online on 30 September 2026. Your projects may now sit in saved files, spreadsheets and e-mails. Somebody asks who is free next month, and nobody can answer quickly.

**The short answer:** Kaizen PPM is one app for projects, schedules, people, hours, costs, risks and portfolios. It is built on Microsoft Power Platform and runs in your own Microsoft environment. It does not do everything Project Online did, and the gaps are listed below.

## One app, with three areas

You open the app in the browser and sign in with your work account. The menu is on the left.

![The Home page of Kaizen PPM, with the menu on the left and cards that count projects, risks and issues](../../assets/ppm/home.png)

*Fig. 1. The Home page. The menu is on the left, and the area switcher is at the bottom left.*

Look at the bottom left of the screen. There you switch between three areas: **Projects**, **Resources** and **Settings**. You only see what your role allows.

The first row of cards is about you: your projects, open risks and open issues. The second row counts active projects, active portfolios and open risks for the whole organisation.

Your project data is stored in Dataverse, which is Microsoft's database, in your own environment. There is one thing to know about AI. It is optional and off at the start. If you switch it on, the text you send to it goes to Anthropic, under your own key.

## Where each thing is now

In the table and in the steps below, **Resources**, then **Resource Center** means: choose the area, then the item in the menu.

| You had this in Project Online | Where it is in Kaizen PPM |
| --- | --- |
| Projects | **Projects**, then **Projects** |
| Schedule | Open a project, then **Schedule** |
| Resources | **Resources**, then **Resource Center** |
| Timesheets | **Projects**, then **My work**, then **My timesheet** |
| Costs | Open a project, then **Financials** |
| Risks and issues | Open a project, then **Risk & Governance** |
| Portfolio | **Projects**, then **Portfolios** |
| Reports | **Projects**, then **Reports** |

## The schedule looks like a plan you know

Open **Projects**, then **Projects**, click a project and choose **Schedule**.

![The schedule of the project Lakeside Warehouse Automation, with a task table on the left and a Gantt chart on the right](../../assets/ppm/schedule.png)

*Fig. 2. A schedule. Tasks and links are on one side, the bars are on the other.*

The column **Predecessors** shows which task must come first. The thin line under a bar is the baseline, which is the plan you agreed on. A red bar is a task on the critical path. That is the chain of tasks that decides your end date.

With **Schedule automatically** switched on, a linked task moves when the task before it moves. You can also switch the view to a board, a calendar or a network diagram in the list at the top left.

## See who has time

Choose the area **Resources**, then **Resource Center**. The tab **Overview** shows one row for each person and one column for each week.

![The Resource Center with a table of people and weeks, coloured green, yellow and red, and a list of waiting requests below](../../assets/ppm/resource-center.png)

*Fig. 3. The Resource Center. Red weeks mean more than 100% of a person's time.*

Find Lina Haas. In the week of Jan 11 she is at 167%. The average of all developers over the twelve weeks is only 52%. So look at each person, not only at the average.

The lower part lists requests from project managers who ask for a person. A resource manager can accept, offer a change or reject.

People report their hours under **My work**, then **My timesheet**. A manager approves them or sends them back under **Resources**, then **Timesheets**. Approved hours go into the plan and the costs.

## Keep the cost next to the plan

Open a project, choose **Financials** and pick **Cost Table** in the list on the left.

![The Cost Table of a project, with total cost, baseline and difference for each task](../../assets/ppm/cost-table.png)

*Fig. 4. The Cost Table. The column Variance shows the difference to the approved plan.*

In this example the plan now costs €299,185. The approved plan said €291,343, so the difference is €7,842. The line at the bottom shows a budget of €313,100 and €329,980 expected at completion.

Not everybody sees money. Team members see no amounts. Project managers do not see what one person costs per hour. On a task with only one person they can work it out from the hours and the cost.

## All projects on one page

Choose **Projects**, then **Executive Dashboard**. You can look at all portfolios or at one.

![The Executive Dashboard with totals, a count of projects by health, costs by category and a timeline of three projects](../../assets/ppm/executive-dashboard.png)

*Fig. 5. The Executive Dashboard. One project is on track, one at risk and one off track.*

Health is the colour of a project: On Track, At Risk or Off Track. The app works it out from the finish date, the expected cost and open high risks. A project manager can set it by hand, but must write a reason.

Three other places help a PMO:

- **Projects**, then **Risks** or **Issues**, lists all risks or all issues across your projects.
- **Projects**, then **Portfolios** or **Programs**, groups projects and adds up their numbers.
- **Projects**, then **Reports**, has reports such as late tasks, slipping tasks, overbooked people and cost overruns. You can print them or export a CSV file.

## What works differently

- Every change to a schedule is saved at once. If two people change the same plan at the same time, the last one wins, without a warning.
- Rights come from roles. Your administrator can give a role to a group in Microsoft Entra ID, which is where your work accounts are.
- There is no connection to Project Online. Plans come from files that were saved before it closed, from MS Project, or from Project for the web (now Planner premium). The [migration checklist](/blog/leaving-project-online-checklist/) helps you decide what to move.

## What it does not do

- It does not open .mpp files. Save the plan as XML in MS Project first.
- It has no Power BI reports and no report builder of its own.
- It has no link to Teams or Outlook.
- The app is in English only. We tried it in Edge and Chrome only.
- There are no private projects. Everybody with the basic role, PPM User, can read all projects, without the amounts.
- If project managers get their role through an Entra group, each of them can change every project. Today you cannot limit this by department.
- You cannot set up your own approval steps. A person changes the status of an idea or a proposal.
- We have not yet compared its results side by side with MS Project. Check dates and costs after you bring in a plan.
- Each person who opens the app needs a Microsoft licence for premium Power Apps, such as Power Apps Premium.

## Try it with your own plan

Bring one plan that you know well, so you can check the dates and costs yourself. [Request a demo](/contact/?topic=Kaizen%20PPM%20demo) or read more about [Kaizen PPM](/products/kaizen-ppm/).

*The projects, people and amounts in the pictures are made up. The screens are from Kaizen PPM 1.9.*
