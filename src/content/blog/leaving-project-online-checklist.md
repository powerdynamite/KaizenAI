---
title: 'Leaving Project Online: a practical migration checklist'
description: 'Project Online migration checklist: what your saved files still hold, what is lost, what to clean up, and how to check every plan after the move.'
date: 2026-10-28
updated: 2026-12-30
category: Kaizen PPM
tags: [Project Online, migration, PPM, MS Project, Dataverse]
image: /blog/og/leaving-project-online-checklist.png
---

Microsoft retired **Project Online** on 30 September 2026. Your portfolio may now sit in plan files, exports and spreadsheets. You want to move it to a new tool without losing what still matters.

**The short answer:** first find out what your saved files really hold. Then move only what you need, in small groups, and compare each plan with its old file. This checklist works with any tool, and it also shows how [Kaizen PPM](/products/kaizen-ppm/) reads plans. It helps if you move from Project for the web or spreadsheets, too.

## 1. Find out what your files still hold

Microsoft said that [projects and their data can no longer be opened after that date](https://techcommunity.microsoft.com/blog/plannerblog/microsoft-project-online-is-retiring-what-you-need-to-know/4450558). So you work with what somebody saved before. Collect it all in one place.

| What you have | What you can still use | What is missing |
| --- | --- | --- |
| Plan files (.mpp, or XML saved by MS Project) | Tasks, links, people, rates, calendars, baselines, own fields | Risks, issues, resource requests, your own tables |
| Data exported from Project Online (JSON, Excel, CSV) | Tasks, progress, people, own fields | Links between tasks. Kaizen PPM also takes no calendars, baselines or constraints from these files |
| Your own spreadsheets | What is in their columns | Everything that has no column |
| Only printouts or PDF files | Names and dates that you type again | Almost everything else |

A baseline is a saved copy of the agreed plan. A constraint is a fixed rule for a date, such as "start no earlier than".

To show who works on which task, data exports also need the assignments file. Risks, issues and resource requests may exist in separate export files, so search for those too.

## 2. List what you actually have

- **Projects:** active, on hold and closed.
- **Own fields and lookup lists:** what each one means, and who uses it.
- **People:** names, e-mail addresses, cost rates and working calendars.
- **Hours:** how far back you really need them.
- **Reports:** every report that read from Project Online, and who reads it.

## 3. Decide what not to move

A move is a good moment to clean up. Leave closed projects in the old files. Drop fields that nobody fills in. Merge people who appear twice.

> Rule of thumb: if nobody can tell you what a field is for, it does not move.

## 4. Keep the old files and note the source

Some day somebody will ask where a number came from. You can answer this with any tool:

- Keep the old files unchanged, in a folder that few people can edit.
- Keep one list: old project name, old ID if you have it, file name, date of the file, date of the move and new project.
- For each plan, write down the number of tasks, the start date, the finish date and the total cost.
- Compare these with the new project before people start to work in it.

Do not expect the tool to do all of this for you. Kaizen PPM does not keep the old project ID, and its project page does not show which file a plan came from.

## 5. How Kaizen PPM reads plans

An administrator of the app (role PPM Administrator) opens **Settings**, then **Migration Tool**, then the tab **Move plans**.

![The Move plans page with three boxes to choose from, MS Project, Project Online and Project for the web, and a button to choose files](../../assets/ppm/move-plans.png)

*Fig. 1. You choose where the plans are now, then you add the files.*

- **MS Project:** the box says .mpp, but Kaizen PPM does not open .mpp files itself. Open each one in MS Project, choose **File**, then **Save As**, and pick **XML Format (\*.xml)**. Then add the XML file.
- **Project Online:** files saved before it closed. A saved .mpp copy, saved as XML, is the best source. Data exports in JSON, Excel or CSV also work, with the gaps shown above.
- **Project for the web** (now Planner premium): plans in the same environment as Kaizen PPM, or the Excel files that Planner exports. To read plans from the environment, you also need more rights than PPM Administrator has, for example System Administrator.
- **Spreadsheets:** .xlsx and .csv files, under the tab **Import one file**, where you match the columns. Write dates as 2027-04-03, or use date cells.

Under **Move plans**, each plan gets a check before anything is saved.

![The check of the plan Online Shop Launch, with its numbers of tasks, people and links, one item that will not come across, and two own fields](../../assets/ppm/move-plans-check.png)

*Fig. 2. Counts and dates first, then what stays behind, then your own fields.*

This example has 17 tasks, 10 assignments and 15 links, from 2027-02-01 to 2027-04-09. Compare such numbers with your list. **Cost centre** and **Supplier** are set to **Leave out** here. Choose a place for each field that you want to keep. Adding a new place also needs the Microsoft role System Administrator or System Customizer.

## 6. What does not come along

- Only the first baseline of a file comes in.
- Web links on tasks and formulas in own fields do not come in.
- A recurring task keeps each single date, but not the repeat rule.
- Notes longer than 2,000 characters are cut off.
- Old hours do not become timesheets.
- Documents are not moved.
- From Project for the web, buckets, labels, checklists, goals, attachments and comments stay behind.

A plan can have up to 3,000 tasks. The move has been tried with made-up files only, and the results have not been compared side by side with MS Project. So check dates and costs yourself.

## 7. Move in groups

1. Set up people, working calendars and cost rates. In a plan with automatic scheduling, unfinished tasks use the rates in the app, not the cost in the file.
2. Move a few live projects as a test, and compare them.
3. Move the other active projects in groups.
4. Add older history only if somebody needs it.

## 8. Rebuild reports and show people

Start with the reports that somebody reads every week. Kaizen PPM has its own reports, which you can print or export as CSV. It has no Power BI reports and no report builder.

Then show project managers, resource managers and leaders the screens for their own role.

Do you want to see this with one of your own plans? [Request a demo](/contact/?topic=Kaizen%20PPM%20demo).

## The checklist to copy

- [ ] Collect all plan files, exports and spreadsheets in one folder.
- [ ] Note for each project what is complete and what is lost.
- [ ] Decide which projects and fields move.
- [ ] Save each .mpp file as XML.
- [ ] Add missing e-mail addresses and cost rates.
- [ ] Write down tasks, dates and cost for each plan.
- [ ] Move a test group and compare.
- [ ] Move the rest in groups and compare again.
- [ ] Rebuild the reports you need.
- [ ] Show each role its screens.
- [ ] Keep the old files and your list.

*The projects, people and amounts in the pictures are made up. The screens are from Kaizen PPM 1.9.*
