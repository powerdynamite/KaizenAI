---
title: 'Over budget. Since when?'
seoTitle: 'Project Budget vs Actual Cost: Find When It Slipped'
description: 'Find the task and the month where a project went over budget: cost table, budget by month, earned value and cost reports.'
date: 2027-01-07
category: Kaizen PPM
tags: ['Kaizen PPM', 'project costs', 'budget', 'earned value', 'PMO']
image: /blog/og/over-budget-since-when.png
---

The steering meeting asks about money. You know the project is over budget. Then somebody asks when it started, and which task did it. You open three spreadsheets and start to search.

**The short answer:** compare the cost of each task with the plan you agreed on, then read the budget month by month. Kaizen PPM shows both inside the project. It also shows what the project is likely to cost at the end if spending goes on in the same way.

## Start with the plan you agreed on

A baseline is the plan you agreed on. The app keeps a copy of it, with its dates and costs. In our example it has the name Approved plan. Without a baseline you have nothing to compare with.

To set one, open the project and choose **Schedule**, then **Project**, then **Set baseline**. Leave **Use this baseline for project health and earned value** ticked if this is the plan to measure against.

## Find the tasks that cost more

Open the project, then **Financials**, then **Cost Table**. At the top right, choose your plan in **Compare with**.

![The Cost Table of a warehouse project lists each task with its total cost, its baseline cost, the difference and the cost by month.](../../assets/ppm/cost-table.png)

*Fig. 1. The Cost Table, compared with the approved plan. Read the column Variance.*

Read the columns like this:

- **Total Cost** is what the task costs in today's plan.
- **Baseline** is what it cost in the plan you agreed on.
- **Variance** is the difference. A plus means more expensive.
- **Actual** is the cost of the work done. **Remaining** is what is still to come.
- The month columns show in which month the cost falls.

The whole project is €7,842 above the approved plan. Now look at line 5, Automation concept and layout. The agreed cost was €8,400. It is €10,080 now, and it falls in Oct 2026. That is your first answer: a design task in October.

Line 16, Floor repair and marking, is €2,700 above the plan. Its actual cost is still €0. You see this one before the money is spent.

The cost of people comes from the hours in the schedule and their rates. You type a fixed cost for things that are not hours. Actual cost of people comes from approved timesheets or from progress in the schedule.

## Read the budget month by month

In the list at the left of the toolbar, choose **Budget by Month**. Each category has three lines. Budget is what you planned to spend. Forecast is what you now expect. Actual is what was posted, which means booked on the project.

![Budget by Month shows budget, forecast and actual amounts for labor, hardware, software, services and contingency from October 2026 to April 2027.](../../assets/ppm/budget-by-month.png)

*Fig. 2. Budget by Month. The last column shows the difference to the budget.*

Read from left to right. Look for the first month where Actual or Forecast is higher than Budget.

| Month | Line | Budget | Amount | Too much |
| --- | --- | --- | --- | --- |
| Oct 2026 | Labor, actual | €21,000 | €21,450 | €450 |
| Nov 2026 | Labor, actual | €25,000 | €25,180 | €180 |
| Nov 2026 | Services, actual | €3,500 | €3,700 | €200 |
| Dec 2026 | Hardware, actual | €47,000 | €47,300 | €300 |
| Dec 2026 | Services, forecast | €14,200 | €16,900 | €2,700 |

So it started in October, in small steps. The month shows where the cost falls, not the day when somebody noticed it. The big step is in Services in December. The Software forecast is also €200 too high in each month from November. December is not over in this example. So the low actual for Labor in December is not money saved.

## Say which budget you mean

This project has more than one number that people call "the budget".

| Number | Amount | What it is |
| --- | --- | --- |
| Approved plan | €291,343 | Cost of the tasks as agreed |
| Budget by Month, total | €313,100 | Amounts typed by category and month, with €12,000 contingency (a reserve) |
| Today's plan | €299,185 | Cost of the tasks now |
| Expected at completion | €329,980 | Likely final cost |

The expected final cost is €38,637 above the approved plan. It is €16,880 above the budget by month. Say which one you mean.

## See how it may end

Choose **Earned Value** in the same list. It compares what should be done, what is done, and what you paid. It needs automatic scheduling and a baseline.

![The Earned Value view says the project is behind schedule and over budget, and shows planned value, earned value, actual cost and the forecast to the end.](../../assets/ppm/earned-value.png)

*Fig. 3. Earned Value on 18 December 2026. The red box at the top gives the result in one sentence.*

| On the screen | In simple words | Here |
| --- | --- | --- |
| Planned value | Agreed cost of the work that should be done by now | €132,724 |
| Earned value | Agreed cost of the work that is done | €104,952 |
| Actual cost | What the work has cost so far | €118,870 |

Be careful here. You spent less than planned, which looks good. But the work you finished was agreed at only €104,952. So you spent €13,919 more than this work should cost.

Cost performance (CPI) is 0.88. For each euro spent, you got about 88 cents of agreed work. Schedule performance (SPI) is 0.79. Measured in money, the work done is only 79% of the work due by now. If spending goes on like this, the project will cost €329,980.

The box **Actual cost from** decides which costs count: **Work on the schedule** or **Posted costs**. The app never adds the two together. This example uses Posted costs.

## Look at all projects together

Choose **Projects**, then **Reports**, then **Cost overruns**.

![The Cost overruns report shows three tasks above their baseline and a table that compares three projects.](../../assets/ppm/cost-overruns.png)

*Fig. 4. Cost overruns. The largest overrun comes first.*

Three tasks cost EUR 7,900 more than the baseline. The largest is Configure warehouse system, with EUR 3,520. The Cost Table said €7,842 for the whole project, because one task, Clear hall B, is €58 cheaper than planned. Then look at the Projects table below. Clinic Booking Platform has no difference between Baseline and Planned now. Still, its Expected final cost is higher than its Budget at completion. So read that last column too.

Then choose **Cash flow** to see money over time.

![The Cash flow report draws planned, actual and forecast cost as three lines from October 2026 to April 2027, with a table by month below.](../../assets/ppm/cash-flow.png)

*Fig. 5. Cash flow for all projects. Use Show to choose one project.*

In this report, Planned means today's plan, not the approved plan. For all projects, up to December, EUR 213,100 was posted against EUR 283,303 planned. Spending less than planned does not prove that you are on budget. **Export CSV** saves the report for Excel.

## Who can see money

| Role in the app | Costs, budgets, sell rates | Cost rates (what an hour of a person costs you) |
| --- | --- | --- |
| PPM User (team member) | No | No |
| PM (project manager) | Yes | No |
| PMO (project office) | Yes | Yes |
| PPM Administrator | Yes | Yes |

A team member does not see the Financials section. A project manager reads "Not available" where the cost of one person would show. But for a task with one person, cost divided by hours gives the rate. A Microsoft System Administrator sees everything. We read these rights from the roles. A project manager and a team member have tried real sign-ins in our test environment, the other roles have not.

## What it does not do

- The **As of** date on Earned Value does not take you back in time. It changes the planned value. Work done and actual cost stay as recorded now. The date is saved on the project.
- No screen shows how the expected final cost changed from month to month. If you need that, write it down at each review.
- Earned value is for the whole project, not for each task.
- The cost posted for approved hours leaves out overtime rates and costs per use. You see those only in the schedule.
- If you change the currency of a project later, amounts are not converted.

## Try it with your own plan

Bring one project that went over budget and ask us to show where the extra cost sits. [Request a demo](/contact/?topic=Kaizen%20PPM%20demo) or read more about [Kaizen PPM](/products/kaizen-ppm/).

*The projects, people and amounts in the pictures are made up. The screens are from Kaizen PPM 1.9.*
