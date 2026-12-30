---
title: 'The team is 35% busy. Why is one person at 145%?'
seoTitle: 'Resource Capacity Planning: Find Overbooked People'
description: 'An average can hide a person with far too much work. See who is overbooked, in which week, by how many hours, and how to move the work.'
date: 2027-01-06
category: Kaizen PPM
tags: [Kaizen PPM, resource management, capacity planning, PMO, Microsoft Project]
image: /blog/og/team-is-35-percent-busy-one-person-at-145.png
---

Your report says that the team is 35% busy. That sounds like a lot of free time. At the same time, one developer says she cannot finish her work. Both can be true.

The short answer: an average adds busy people and free people together. To find the problem, you have to look at each person, week by week, and sometimes day by day. In Kaizen PPM you do this in the **Resource Center**, in the report **Overbooked people** and in the **Team planner**.

## See every person, week by week

At the bottom of the menu, switch from **Projects** to **Resources**. Then open **Resource Center** and the tab **Overview**. It is made for resource managers and the PMO (project management office).

![The Resource Center with a coloured table of people by week, and below it a list of resources and waiting requests.](../../assets/ppm/resource-center.png)

*Fig. 1. The Resource Center. Each row is a person or a role, and each column is a week.*

The upper part is called the heatmap. It is a table with colours. Each cell shows how much of a person's working time is booked, over all projects.

| Colour | The person is booked |
| --- | --- |
| Grey | 0% |
| Green | up to 80% |
| Yellow | more than 80%, up to 100% |
| Red | more than 100%: too much |
| Striped, N/A | no working hours are known |

The top line of the table is **Total**. In our example, it shows 35% for 25 people in the week of 1 February.

![The top of the heatmap. The Total line for 25 people shows 35% in the week of Feb 1, in green.](../../assets/ppm/resource-center-total.png)

*Fig. 2. The top of the same table. The whole team looks relaxed.*

## Why the average hides the problem

![A close view of the heatmap. Daniela Rossi is at 145% in the week of Feb 1, while the Developer line shows 63%.](../../assets/ppm/resource-heatmap-close.png)

*Fig. 3. The developers. Look at the column Feb 1.*

Look at the column **Feb 1**. Daniela Rossi is at 145%, in red. Lina Haas and Noah Petit are at 0% in the same week. The line **Developer** adds the five developers together and shows 63%, in green.

| What you look at, week of 1 February | Booked |
| --- | --- |
| All 25 people | 35% |
| The 5 developers | 63% |
| Daniela Rossi | 145% |

The column **Avg %** is an average too. It shows the average over all weeks on the screen. For Daniela it says 73%. So do not stop at a total or an average. Open the role and read the names.

Point at a cell to see where the hours come from. To see only the people with too much work, open the menu with three dots (**⋯**) and choose **Over-allocated only**.

## Get a list of who has too much, and by how many hours

In the area **Projects**, open **Reports**, then **Overbooked people**.

![The report Overbooked people, with a bar for each person and a table with days, hours and tasks.](../../assets/ppm/overbooked-people.png)

*Fig. 4. The report Overbooked people. The person with the most extra hours is at the top.*

The first sentence gives you the answer: 10 people are overbooked, and Daniela Rossi the most, with 48 hours too many over 10 days.

The table below says more. Her highest day is 160%. The first day with too much work is 13 January 2027 and the last is 3 February 2027. The tasks on those days are **Appointment calendar** and **Clinician schedules**.

The report looks at single days. If you give no dates, it looks one year ahead. You can also choose one portfolio, program or project under **Show**, and save the list with **Export CSV**.

The report and the heatmap can show different figures. The report counts the hours of tasks, day by day. The heatmap counts a whole week. It also counts hours that were agreed in a request. For each project, it takes the larger of the two.

## Move some of the work

Go back to the **Resource Center** and open the tab **Team planner**. Each person has a row, and each task is a bar.

![The Team planner for six weeks. Chen Wei and Daniela Rossi have red marks above their tasks on the days with too much work.](../../assets/ppm/team-planner-close.png)

*Fig. 5. The Team planner. A red mark shows the days with too much work.*

Look at Daniela's row. On 13 and 14 January she is at 160%. In Fig. 3, the same week shows 88%, in yellow. So even one week can hide two heavy days. You also see her leave from 18 to 20 January.

The top left corner of the table says **4 with too much work**, but the report says 10 people. The planner counts only the weeks on the screen. The report looks one year ahead.

To move work:

1. Tick **Only people with too much work** if you want a short list.
2. Drag a bar to another person, or to another week.
3. If something needs your attention, a window called **Before this changes** opens. It can say, for example, that the project will now finish later. Choose **Change it** or **Leave it as it was**.
4. Not happy with the result? Choose **Undo**.

The task keeps its hours when you give it to somebody else. A task with hours already done cannot be moved to another person here. Do that in the project's schedule, where the done hours stay with the first person.

## Agree on people before you plan them

A project manager can also ask for a person first. Open the project, then **Resources**, choose **Resource Requests** in the list of views, and then **New request**. You can ask for a role or for a person. The list of persons shows only people of your project team.

The resource manager finds it in the **Resource Center**, under **Resource request approvals**, tab **Waiting**. The column **Busiest week** shows how full the person's fullest week would be after a yes. Then choose **Answer**. Named resource managers, the PMO and administrators can answer, but nobody answers their own request.

![The panel Answer request, with the choices Accept, Offer a change and Reject, and fields for person, dates and percentage.](../../assets/ppm/answer-request.png)

*Fig. 6. Answering a request. Here the resource manager offers a change.*

You have three answers: **Accept**, **Offer a change** (another person, other dates or another percentage) or **Reject** with a reason. After a yes, the hours are booked and the person joins the project team. The project manager still has to give the person tasks in the schedule.

## What it does not do

- It does not stop you from booking too much. When you accept a request, the app warns you about a week over 100%, and you decide.
- It does not solve the overload over all projects by itself. In a project's **Schedule**, **Project**, then **Resolve overbooked people…** delays tasks of that project only.
- A task without a person counts for nobody. The Team planner lists such tasks in the row **Unassigned**.
- The figures need correct working hours and leave. Only an administrator can change them.

## Try it with your own plan

Bring one plan where you think somebody has too much to do. We can look at it week by week: [Request a demo](/contact/?topic=Kaizen%20PPM%20demo) or read more about [Kaizen PPM](/products/kaizen-ppm/).

*The projects, people and amounts in the pictures are made up. The screens are from Kaizen PPM 1.9.*
