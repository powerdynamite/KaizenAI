---
title: 'Hundreds of old plans. Do you start again?'
seoTitle: 'Import Microsoft Project Plans in Bulk: XML and Excel'
description: 'Move plans from MS Project, Project Online files or Project for the web into Kaizen PPM: the steps, the check before the move, and what stays behind.'
date: 2027-01-20
category: Kaizen PPM
tags: [Project Online, MS Project, migration, PPM, PMO]
image: /blog/og/hundreds-of-old-plans-how-to-bring-them-along.png
---

Your company has years of project plans in files. They hold tasks, links, people and agreed dates. Nobody wants to type all of that again.

**The short answer:** you do not have to start again. The Migration Tool in Kaizen PPM reads saved plans from MS Project, Project Online and Project for the web, and each plan becomes a new project. Before the move it shows what it found and what will not come across.

## Before you start

Only an administrator of the app (role PPM Administrator) can move plans. A project manager can prepare the files and hand them over.

Do these things first:

- **E-mail addresses.** Fill in the address of each person in MS Project. The app uses it to find their account.
- **Rates.** Put the hourly rates into the app first. If a plan has automatic scheduling, its unfinished tasks use the rates in the app, not the cost in the file.
- **The day of the move.** Move a plan on the day from which people report their hours here. Hours already done in the file count as done, and new approved hours come on top.
- **A backup.** Before a large import, your administrator makes a manual backup of the environment.

## Step 1: say where your plans are

Switch to the area **Settings** at the bottom left. Then choose **Migration Tool** and the tab **Move plans**.

![The Move plans page with three boxes to choose from, MS Project, Project Online and Project for the web, and a button to choose files](../../assets/ppm/move-plans.png)

*Fig. 1. Move plans. First you choose where the plans are now, then you add them.*

Click one of the three boxes. The steps under **2. Add the plans** then fit your choice.

## Step 2: add the plans

**MS Project.** Open a plan, choose **File**, then **Save As**, and pick **XML Format (*.xml)**. The app cannot open the .mpp file itself. Then click **Choose Files**. You can add many files at once. Plan time for this: each plan is saved by hand.

**Project Online.** Microsoft closed it on 30 September 2026, so you can only use files that you saved before then. The best file is a saved .mpp copy: open it in MS Project and save it as XML.

You can also use data exported from its reporting service (Tasks, Assignments, Resources) as JSON, Excel or CSV. Add those files together. This kind of data holds no links between tasks. Resource requests, risks, issues and your own tables come from their own export files.

**Project for the web**, now called Planner premium. If the plans are in the same environment as Kaizen PPM, you see a list. Tick the plans and click **Read**. Reading them also needs a right that PPM Administrator does not have. A System Administrator has it. If there is no list, open the plan in Planner, click the three dots, choose **Export to Excel**, and add that file. For many plans at once, an administrator can run an export script.

## Step 3: check before anything is saved

Each plan now has its own card under **3. Check and move**.

![The check of the plan Online Shop Launch, with its numbers of tasks, people and links, one item that will not come across, and two own fields](../../assets/ppm/move-plans-check.png)

*Fig. 2. The check. Counts and dates at the top, then what stays behind, then your own fields.*

Look at the grey line under the name. This plan has 17 tasks, 4 people and resources, 10 assignments and 15 links. It runs from 2027-02-01 to 2027-04-09. Compare that with your file.

Then read **Will not come across**. Here the file has more than one baseline, which is a saved copy of the agreed plan. Only the first one comes in.

The card also lists problems in the file. It warns you when a project with the same name exists already. Clear the box of any plan you do not want to move.

## Step 4: choose where your own fields go

Many companies add their own fields to a plan. This example has two, **Cost centre** and **Supplier**. Both say **Leave out**, so their values would stay behind.

For each field, pick a column that exists, a new column, or **Leave out**. **Keep all: add a new place for each** does it for all of them. The app remembers your choices for the next plans.

Adding a new column also needs the Microsoft role System Administrator or System Customizer. New columns are visible to everybody. You see the values on the page of each task, not as columns in the schedule.

## Step 5: move, then compare

Click **Move 1 plan** (the button shows the number). Keep the page open until every plan is listed under **Result**. Then click **Open project**.

We measured these times for one plan in a test environment:

| Tasks in the plan | Time to move |
| --- | --- |
| 1,000 | about 3 minutes |
| 2,000 | about 5 and a half minutes |
| 3,000 | about 9 and a half minutes |

The app then works out the costs, which takes about 5 more minutes for a large plan. With hundreds of plans, move them in groups and start with a few.

![A project schedule with a task table on the left and a Gantt chart on the right](../../assets/ppm/schedule.png)

*Fig. 3. A schedule, here of another example project. After a move, check your own plan on this page.*

Compare four things with the old file: the finish date, the total cost, the number of tasks and the people. Then open **Details**. The move does not fill in the project manager or the **Program**. Add them and save. If the plan has no baseline, open **Schedule** and choose **Project**, then **Set baseline**.

## What comes along and what does not

| What | MS Project (XML) | Project Online (data export) | Project for the web |
| --- | --- | --- | --- |
| Tasks, progress, people | Yes | Yes (add the assignments file) | Yes |
| Links between tasks | Yes | No | Yes, without waiting time |
| Calendars and leave | Yes | No | No |
| Baseline | First one only | No | No |
| Own fields | Yes, if you choose a place | Yes, if you choose a place | Yes, if you choose a place |
| Risks and issues | Not in the file | From their own export files | Only from own tables linked to a plan or task |

Some details behind the table:

- From MS Project you also get rates, costs and the pauses in split tasks.
- From Project for the web, buckets, labels, checklists, goals, attachments and comments stay behind.
- Web links on tasks and formulas in own fields do not come in.
- A recurring task keeps each single date as a task below it. The repeat rule does not come in.
- Notes longer than 2,000 characters are cut off.
- People who are already in the app keep their own name, rate, maximum units and calendar. When rates or units differ, the result names the person.

## What it does not do

- It does not read anything from Project Online itself.
- It does not turn old hours into timesheets.
- It does not move documents. It reads plan and data files only.
- There is no choice for basic Microsoft Planner plans.
- One plan can have up to 3,000 tasks. Split a larger one into two projects and link them. An Excel or CSV file can have up to 10 MB and 20,000 rows for each sheet.
- So far we have tried the move with made-up files only. Do your first real plan together with our engineer.

To decide what to move at all, read the [migration checklist](/blog/leaving-project-online-checklist/). For a tour of the app, see [where your projects live now](/blog/project-online-is-gone-where-do-projects-live/).

## Try it with your own plan

Pick one plan that you know well, save it as XML, and compare the result with the original. [Request a demo](/contact/?topic=Kaizen%20PPM%20demo) or read more about [Kaizen PPM](/products/kaizen-ppm/).

*The projects, people and amounts in the pictures are made up. The screens are from Kaizen PPM 1.9.*
