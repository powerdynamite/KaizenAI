---
title: 'One supplier is late. What else just moved?'
seoTitle: 'Gantt Chart Dependencies: See What One Delay Moves'
description: 'How linked tasks, the baseline line, red critical bars and the Slipping tasks report show what one late supplier does to your plan.'
date: 2027-01-05
category: Kaizen PPM
tags: [Kaizen PPM, scheduling, baseline, critical path, MS Project]
image: /blog/og/one-supplier-is-late-what-else-moved.png
---

A supplier calls and says the work will take longer. You know one task is now late. You do not yet know which other tasks move with it. Your manager wants to know if the go-live date still holds.

**The short answer:** link your tasks and save the agreed plan before work starts. When you enter the delay, Kaizen PPM moves the tasks that wait for it. You see the difference to the agreed plan in the schedule and in a report.

## Link the tasks once

Choose **Projects** in the menu, open your project and select **Schedule**. In the column **Predecessors**, type the row number of the task that must come first. Leave the switch **Schedule automatically** on. The app then works out the dates and skips days off and holidays.

![The schedule of a warehouse project, with a task table on the left and linked bars on the right, each with a thin line below it](../../assets/ppm/schedule.png)

*Fig. 1. The schedule. Arrows show which task waits for which. The thin line under a bar is the agreed plan.*

Look at rows 17 to 19. Row 18, **Network and Wi-Fi**, waits for row 13 and row 17. The entry **17FS-3d** means that it can start three days before row 17 is finished. Row 19, **Site ready**, waits for rows 16 and 18. It is a milestone: an important date with no work of its own.

So think of row 17, **Electrical supply**, as your supplier. If it ends later, the network work moves. Then Site ready moves too.

## Enter the delay

The app cannot know what your supplier said on the phone. You enter it. Project managers and the PMO can change a plan, team members can only read it. In **Schedule**, type the longer time in the column **Duration**, for example 15d instead of 10d. If the supplier can only start later, type the new date in **Start**. A typed start date means "not earlier than this day".

The linked tasks move by themselves, and the change is saved at once. If you made a mistake, press **Ctrl+Z**.

But note: the app does not move unfinished work by itself. In the picture, **Clear hall B** should have ended on 18 December. It stands at 81%. To move the unfinished work to a later date, choose **Project**, then **Update progress to the status date…**. Tick **Move work that is not done to after this date**. The window shows every change before you apply it.

## Read the line under the bar

A baseline is a copy of the plan on the day you agreed it. To save one, choose **Project**, then **Set baseline**. Give it a name, such as "Approved by the board".

After that, each task in the baseline has a thin line under its bar. A milestone has no line. The line is grey when the task is on time or early. It is red when the task now finishes later than agreed. In row 17, the red line stops well before the blue bar ends. That gap is the delay.

To see the old plan more clearly, choose **View**, then **Tracking view (plan against baseline)**.

## Red bars show what moves the end

Not every delay moves the end of the project. Many tasks have some spare time. This spare time is called slack.

A task with no slack is critical. If it takes one day longer, the project ends later. The chain of these tasks is the critical path. In the schedule, critical tasks have red bars. Row 12, **Conveyor and robot manufacture**, is one of them. The blue bars of rows 16 to 18 are not critical today.

To see how much slack a task has, choose **View**, then **Slack line**. For a list of critical tasks, choose **Reports** in the menu, then **Critical tasks**.

## Get the list: Slipping tasks

You do not want to scroll through a long plan to find every change. Open **Reports**, then **Slipping tasks**. It lists unfinished tasks that are now due later than in the baseline. Under **Show**, pick all projects, a portfolio, a program or one project.

![The Slipping tasks report, with a summary sentence and a table of tasks with their baseline finish, finish now and working days slipped](../../assets/ppm/slipping-tasks.png)

*Fig. 2. Slipping tasks. The sentence at the top names the task that has slipped the most.*

In this example, 19 unfinished tasks are due later than the baseline. **Robot control integration** has slipped by 7 working days. **Full go-live** has moved from 16 March to 25 March 2027. So in this project the go-live date did not hold. The report shows how far a task has slipped, not why.

Use **Export CSV** to take the list into Excel, or **Print** for the meeting.

## Check what is already overdue

Slipping and late are not the same.

| Word | What it means | Where to look |
| --- | --- | --- |
| Slipping | Not finished, and now due later than in the baseline | **Reports**, then **Slipping tasks** |
| Late | Not finished and past its finish date, or planned to finish after its deadline | **Reports**, then **Late tasks** |

![The Late tasks report, with four late tasks from two projects and the number of working days each one is late](../../assets/ppm/late-tasks.png)

*Fig. 3. Late tasks. The column "Working days late" shows where to call first.*

Here, **Clear hall B** is 6 working days late. The worst one, in another project, is 13 working days late.

## What it does not do

- It does not know about a delay until somebody enters it.
- It does not move unfinished work by itself. Use **Update progress to the status date…**.
- Without a baseline there is no line under the bar and no slipping list.
- Tasks that you add after the baseline are not in the Slipping tasks report.
- A task that you set to manual keeps its dates. So does a finished task.
- Plans are in whole days. There are no times of day.
- The scheduling follows MS Project, but the results have not yet been compared side by side. If you bring in a plan, compare its finish date with the original.

## Try it with your own plan

Take one plan where a supplier date often changes, and watch what moves when you change it. Set a baseline first, so the app can show you the difference.

[Request a demo](/contact/?topic=Kaizen%20PPM%20demo) or read more about [Kaizen PPM](/products/kaizen-ppm/).

*The projects, people and amounts in the pictures are made up. The screens are from Kaizen PPM 1.9.*
