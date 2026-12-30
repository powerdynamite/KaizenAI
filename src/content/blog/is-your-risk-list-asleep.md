---
title: 'Is your risk list asleep?'
seoTitle: 'Project Risk Register: Keep It Alive With a Risk Map'
description: 'How Kaizen PPM sorts risks by score, shows them on a map, and turns open high risks into a project health that explains itself.'
date: 2027-01-13
category: Kaizen PPM
tags: [Kaizen PPM, risk management, project health, risk matrix, PMO]
image: /blog/og/is-your-risk-list-asleep.png
---

You wrote the risk list when the project started. Since then, nobody has opened it. Then one of the risks happens, and someone says: we knew that.

A risk list stays awake when it changes something that people look at. In Kaizen PPM, each risk gets a score from how likely it is and how bad it would be. Open high risks change the health of the project, and the app says why.

## Where the risks of a project are

Click **Projects** in the menu, then the name of your project, then **Risk & Governance**. You see the **Project log**. It holds risks, issues, change requests, decisions and more in one list.

![The project log of a warehouse project, with entries grouped by type and the health Off Track at the top](../../assets/ppm/project-log.png)

*Fig. 1. The project log. The health of the project, here Off Track, is in the bar at the top.*

In the picture, the group **Risks (5)** is at the top. Each line shows a name, a status, an owner and a date.

## See the highest risk first

Open the list of types. At the start it says **All types**. Choose **Risks**.

Now the table shows likelihood (how likely), consequence (how bad), score, status, owner and due date. The highest score is at the top.

You choose likelihood from Rare to Almost Certain, and consequence from Insignificant to Catastrophic. The app counts each from 1 to 5 and multiplies them. "Robots arrive late" is Likely (4) and Major (4), so its score is 16.

| Score | Priority |
|---|---|
| 15 or more | High |
| 6 to 14 | Medium |
| 5 or less | Low |

Below the list is a map of the same risks.

![A list of five risks sorted by score, and below it a five by five map with each risk in a coloured square](../../assets/ppm/project-log-risks.png)

*Fig. 2. Risks sorted by score, and the map of likelihood by consequence.*

The red squares hold scores of 15 and more. Talk about these risks first. In the picture these are "Robots arrive late" and "Test interface differs from the real robots".

Has something changed? Drag the risk to another square, and the app changes its score. Click a risk to open it. Above the map you can filter by status and owner, or use **Export CSV** to get the list as a file.

## Write down who does what

Click **New Risk** at the top, beside the list of types. In the risk you can give it an owner and a due date. There are two text fields for your answer:

- **Mitigation Plan:** what you do so that it is less likely or less bad.
- **Contingency Plan:** what you do if it happens anyway.

When you give a risk to another person, they get a notice in the app. There is no notice for a project that is on hold or closed. When the due date has passed and the risk is not closed, the list says **(late)** in red.

A team member does not need to open the project log. They click **Projects**, then **Risks**, then **+ New**.

## How a risk changes the project health

The health in the top bar is On Track, At Risk (orange) or Off Track (red). The app works it out from three things:

| What the app checks | At Risk | Off Track |
|---|---|---|
| Finish date against the baseline (the plan you agreed on) | Later | Later by more than 10% of the planned length |
| Cost so far, or expected final cost, against the budget | Above the budget | More than 10% above |
| Open high risks | 1 | 2 or more |

The worst of the three decides. A very small cost difference of up to 0.5% does not count. A project without a baseline is compared with its target finish date.

A risk with the status **Mitigating** still counts as open. It stops counting when you close it, or when its score drops below 15. Issues do not change the health.

## Ask the app why

Click the health in the bar, for example **Off Track**. A box called **Why** opens.

![The Why box under Off Track lists two open high risks, a finish 11 days late and a cost 5 percent above budget](../../assets/ppm/why-off-track-close.png)

*Fig. 3. The reasons for the health, in plain sentences.*

This project has three reasons:

- 2 high risks are open.
- It finishes on 13 April 2027, 11 days later than the baseline.
- The expected final cost is 5% above the budget.

The two risks make it red. The delay and the cost alone would make it At Risk. So in your next meeting, start with the two risks.

## Set the health by hand, with a reason

Sometimes you know better than the figures. If you have the right to change the project, the same box has the button **Set by hand**. Click it, choose the health, write a reason and click **Save**. Without a reason, the app does not save it.

From then on, the app shows your choice everywhere. The box still shows your reason, and also what the app worked out. **Back to automatic** removes your choice.

A status report is different. It is your own view of one day, and it does not change the health in the bar.

## See the worst risks of all projects

For one long list, click **Projects**, then **Risks**. A portfolio (a group of projects that you look at together) and a program each have a section **Risks & Dates**. It lists their open risks, highest score first. For a short view, click **Projects**, then **Executive Dashboard**, and scroll down.

![The Executive Dashboard shows a coloured timeline of three projects and the five open risks with the highest scores](../../assets/ppm/executive-dashboard-risks.png)

*Fig. 4. Project health on a timeline, and the open risks of all projects below it.*

Under **Risk concentration** you see 12 risks that are open or mitigating: 3 High, 7 Medium and 2 Low. Below that are the five with the highest scores. At the top of the page you can choose one portfolio.

## What it does not do

- It does not judge a risk for you. The score is only as good as the likelihood and consequence that somebody chose.
- It does not remind you to review your risks. There is no notice when the due date of a risk passes.
- The installation does not switch on a change history for risks. So do not expect to see who changed a score last month.
- The mitigation plan is a text field. It is not a list of actions with their own dates. For that, add an **Action Plan** to the project log.
- There are no private risks. Everybody with the basic role of the app, PPM User, can read them.
- With only this role, people do not see portfolios, programs or the Executive Dashboard.
- The limits for High, Medium and Low are fixed.

## Try it with your own plan

Take one running project and its five biggest risks, and see what the health and the **Why** box say. [Request a demo](/contact/?topic=Kaizen%20PPM%20demo) or read more about [Kaizen PPM](/products/kaizen-ppm/).

*The projects, people and amounts in the pictures are made up. The screens are from Kaizen PPM 1.9.*
