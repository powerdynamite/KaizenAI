---
title: 'Which project needs you today?'
seoTitle: 'Project Portfolio Dashboard: Which Project Needs You?'
description: 'One dashboard with health colours and their reasons, the biggest open risks, and two reports that list late and slipping tasks.'
date: 2027-01-19
category: Kaizen PPM
tags: [Kaizen PPM, PMO, project portfolio, dashboard, project health]
image: /blog/og/which-project-needs-you-today.png
---

It is Monday morning and you look after many projects. You have time to help one or two of them today. But each project manager sends news in a different way. The one who is in trouble may be the quietest.

**The short answer:** open the **Executive Dashboard** and look at the health colours. Open the red project to read why it is red. Then check its open risks and its late and slipping tasks.

## Start with one page

In the menu, choose **Projects**, then **Executive Dashboard**. At the top right you can pick one portfolio, or keep **All portfolios (org-wide)**. A portfolio is a group of programs and projects that you look at together. A program is a group of projects that belong together.

![The Executive Dashboard with totals at the top, a count of projects by health, costs by category and a timeline of three projects](../../assets/ppm/executive-dashboard.png)

*Fig. 1. The Executive Dashboard. Each bar in the timeline has the colour of the project's health.*

Here you see three projects. One is **On Track** (green), one is **At Risk** (orange) and one is **Off Track** (red). In the timeline, the blue line marks today. Select a bar to open that project.

The cards at the top show budget, forecast and cost so far. Only people whose role allows it see amounts.

Be careful with totals. Here the total forecast is below the total budget. Yet one of the projects expects to cost more than its budget. The total hides it.

## What the colours mean

The app works out the health from fixed rules. It looks at three things: the finish date, the cost and the open high risks. A high risk has a score of 15 or more. The score is likelihood (1 to 5) times consequence (1 to 5).

| What is wrong | At Risk (orange) | Off Track (red) |
| --- | --- | --- |
| The project finishes later than agreed | by up to 10% of the planned length | by more than 10% |
| Cost so far, or expected cost, is above the budget | by up to 10% | by more than 10% |
| High risks that are still open | one | two or more |

If several rows apply, the worst colour wins. "Agreed" means the baseline: the copy of the plan that you saved when it was approved. Without a baseline, the app compares with the target finish date, if there is one. Without a budget, it uses the planned cost in the baseline. A cost that is up to half a percent over the budget does not count.

You do not have to remember the rules. Open the project and select the health at the top, for example **Off Track**. A small window named **Why** gives the reasons in words.

For **Lakeside Warehouse Automation**, the red project, it gives three reasons:

- Two high risks are open.
- The project ends on 13 April 2027. That is 11 days after the baseline date.
- It is expected to cost 5% more than its budget.

In this window, days are calendar days. The reports count working days.

The delay and the cost alone would make it orange. The two high risks make it red. So your first talk today is about risks, not about dates.

Sometimes a project manager knows more than the numbers. In the same window, **Set by hand** lets you choose another colour. You must write a reason. The dashboard then shows the colour you chose. **Back to automatic** gives the colour back to the app.

## Look at the biggest risks

Scroll down on the dashboard to **Risk concentration**.

![The risk section of the dashboard, counting twelve open risks as low, medium and high and listing the five with the highest scores](../../assets/ppm/executive-dashboard-risks.png)

*Fig. 2. Open risks of all projects. The five highest scores are listed.*

In the example, 12 risks are open or being worked on, and 3 of them are high. The list starts with **Robots arrive late**, with a score of 16. Select a risk to open it. You can read more about risk lists in [Is your risk list asleep?](/blog/is-your-risk-list-asleep/)

## Then see which tasks are late

A colour tells you which project. A report tells you which task. In the menu, choose **Projects**, then **Reports**. Choose **Late tasks** on the left. The list under **Show** lets you look at all projects or only at one portfolio, program or project.

![The Late tasks report, where three of the four late tasks belong to the project Harbourview Library Refit](../../assets/ppm/late-tasks.png)

*Fig. 3. Late tasks. A sentence at the top names the worst one.*

Here four tasks are late. Three of them are in **Harbourview Library Refit**, the orange project. The worst one, **Order shelving and furniture**, is 13 working days past its finish date. That project may need you too, even though it is not red.

## And which tasks have slipped

Now choose **Slipping tasks**. These are unfinished tasks that are due later than in the baseline. Some of them are not late yet, so you still have time to act.

![The Slipping tasks report, showing for each task the baseline finish, the finish now and the working days slipped](../../assets/ppm/slipping-tasks.png)

*Fig. 4. Slipping tasks. Compare "Baseline finish" with "Finish now".*

In this list, **Full go-live** of the warehouse project has moved from 16 March to 25 March 2027. How such a move happens is shown in [One supplier is late. What else just moved?](/blog/one-supplier-is-late-what-else-moved/)

## A short morning routine

| Your question | Where to click |
| --- | --- |
| Which project is in trouble? | **Executive Dashboard** |
| Why is it red? | Open the project, then select the health |
| What is overdue? | **Reports**, then **Late tasks** |
| What has moved? | **Reports**, then **Slipping tasks** |
| How does one portfolio look over time? | **Portfolios**, open one, then **Timeline** |

A program and a portfolio take the worst health of their projects. So one red project is visible at the levels above it.

## What it does not do

- The health does not look at single late tasks. They count only when they move the finish date of the project.
- Open issues and written status updates do not change the colour.
- It does not forecast which project will get into trouble. It shows what the rules find in your data now.
- You cannot change the 10% limits in the settings.
- Without a baseline, the Slipping tasks report has nothing to compare with.
- With no baseline, target date, budget or open high risk, the health is **Not Set**.
- The dashboard is for looking only. There is no Power BI report. Reports can be printed or exported as CSV.
- With about 500 projects, some reports over all projects took up to 37 seconds in our measurement. Choose a portfolio to make them faster.

## Try it with your own plan

Bring two or three of your projects and see which colour they get, and why. A baseline and a budget for each one make the answer much clearer.

[Request a demo](/contact/?topic=Kaizen%20PPM%20demo) or read more about [Kaizen PPM](/products/kaizen-ppm/).

*The projects, people and amounts in the pictures are made up. The screens are from Kaizen PPM 1.9.*
