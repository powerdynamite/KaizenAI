---
title: 'Where does your project data live?'
seoTitle: 'Project Data in Dataverse: Where It Lives, Who Sees It'
description: 'In Kaizen PPM your projects stay in your own Microsoft environment. See who reads what, how money is hidden and what leaves when AI is on.'
date: 2027-01-21
category: Kaizen PPM
tags: [Kaizen PPM, Dataverse, Security roles, Data protection, AI, PMO]
image: /blog/og/where-does-your-project-data-live.png
---

Your IT lead asks where the project data will be stored. Your finance colleague asks who can see the budgets. Your data protection officer asks what an AI gets to read. You need clear answers before you move your first plan.

With Kaizen PPM, your project data stays in the database of your own Microsoft environment. We at KaizenAI run no server for it and keep no copy. The main exception is AI. If you switch it on with your own key, some text goes to Anthropic, the company that makes the Claude AI.

## Your data stays in your Microsoft environment

An environment is your own space in Microsoft's cloud. It has its own database, called Dataverse. Kaizen PPM is installed there, and your administrator manages it.

You choose the region when the environment is created. If your data must stay in Europe, decide this before that step. Microsoft offers the choice "European Union (EU) and European Free Trade Association (EFTA)". Normally you choose such a large area, and Microsoft picks the data centre inside it. Microsoft encrypts the stored data and the connection.

Our engineer can see your data only while you give him or her an account. You can remove that account at any time. Your users can save plans and reports as files on their own computers, with only what they are allowed to read.

To set up the app, choose the area **Settings** at the bottom left of the menu, then click **Set up**. You need the role PPM Administrator. What you type here goes into your database, like your projects.

![The Set up page of Kaizen PPM with five finished steps on the left and the working week with hours per day and public holidays on the right](../../assets/ppm/setup-working-week.png)

*Fig. 1. The Set up page. The five steps are on the left. Access is the fourth.*

## People sign in with their work account

Kaizen PPM has no passwords of its own. Your people sign in with their work account in Microsoft Entra ID, Microsoft's sign-in service. Your own rules apply, for example a second step to prove who you are. A person whose account is blocked cannot sign in.

## Who sees what depends on the role

A person can open the app only with one of its security roles. A role is a set of rights. A Microsoft administrator in your company gives the roles in the Power Platform admin center. A role can go to a person, a team or an Entra ID group.

In the app, click **Settings**, **Set up**, then **Access**. The list shows who can open the app and with which role. **Open the admin center** takes you to the place where roles are given. **Which role for whom?** explains the roles.

![The Access step lists one person, Viktor Dahl, who can open the app with the security role System Administrator](../../assets/ppm/setup-access.png)

*Fig. 2. The Access step. People in a group count here after their first sign-in.*

The app has four main roles.

| Role | For whom | What they can change | Money they see |
|---|---|---|---|
| PPM User | Team members | Only what is their own | No amounts |
| PM | Project managers | Projects of their department and the ones below | Project amounts, not internal cost rates |
| PMO | Project office | Projects, people and portfolios of the whole company | Amounts and internal cost rates |
| PPM Administrator | Who runs the app | Everything in the app, also settings and imports | Amounts and internal cost rates |

System Administrator is Microsoft's own role. It can see and change everything, so give it to very few people.

Money is locked field by field. A team member can open a project but gets no budget and no cost. Where a list would show an amount that you may not see, it says "Not available". An internal cost rate is what one hour of a person costs your company.

Dataverse checks these rights on the server. It also refuses a missing right when somebody uses Excel or another app.

## A history shows who changed what

The installation switches on a history in Dataverse, kept for 365 days. It covers people, projects, tasks, amounts, cost rates, baselines (the plans you agreed on), timesheets, change requests and resource requests.

Only a System Administrator can open it. In the admin center, open your environment, then **Settings**, **Audit and logs**, **Audit summary view**.

Be careful when you delete. A large project cannot be brought back as a whole, and we have not yet tried to bring back a small one. Make a backup first, or close the project instead.

## Licences come from Microsoft

Each person who opens the app needs a Microsoft licence for premium Power Apps, usually Power Apps Premium. You buy it from Microsoft or your Microsoft partner. It is not part of our price. From February 2027, people without such a licence cannot open the app. People who only appear in a plan and never sign in need none.

## What leaves when you switch AI on

As installed, AI is off. To use it, an administrator saves your own Anthropic key under **Settings**, **AI connection**. Without a key, nothing goes to Anthropic. Anthropic sends the bill to you. At the start only the PMO and administrators may use it for plans.

With a key, choose the area **Projects**, click **Plan assistant** under Overview and describe your project. Before the text is sent, you see it in a box called **What is sent**.

![The box What is sent shows a project description in which two names and one amount are marked and replaced by Person 1, Person 2 and Amount 1, with the buttons Send and Cancel](../../assets/ppm/plan-assistant-what-is-sent.png)

*Fig. 3. The marked names and the amount stay in the app. The rest of the text goes to Anthropic, also the dates.*

Look at the marked words. The AI gets [Person 1] instead of Clara Lindqvist, and [Amount 1] instead of 48,000 EUR. If you still see something that must not leave, type it under **Hide more words** and click **Hide**. The text goes only when you click **Send**.

The app also hides email addresses, phone numbers and bank accounts. Later steps send more than your first description:

| Where | What goes to Anthropic |
|---|---|
| First draft of a plan | Your description, with personal data hidden, and the wished size |
| Project logs (risks, decisions and so on) | Also the project title and the drafted tasks |
| Team | The drafted tasks and your lists of roles and skills |
| Program and portfolio | Project title and description, and names and descriptions of programs and portfolios, only if your administrator allows it |
| **Tell the app** (one sentence becomes a risk or issue) | That sentence, with personal data hidden. To see it first, click **Show what is sent** before you click **Read** |

The app also sends fixed instructions, the name of the AI model and your key. Your list of people and your cost rates are not sent.

There is also an older way through Microsoft's own AI service. It is off until your administrator sets it up. It does not hide names or amounts.

## What it does not do

- There are no private projects. Everybody with the role PPM User can read all projects, tasks, risks, issues, comments and files.
- If you give roles through Entra ID groups, every project manager can change every project today.
- A project manager can work out a person's cost rate when only that person works on a task.
- The history does not cover risks, issues, decisions, status updates or who is assigned to a task. It does not record who read something.
- Hiding is not complete. A stranger's name or an amount written in words can get through, so read the text first.
- Replacing names is not full anonymisation. You need a data processing contract with Anthropic. Check what they keep and where they process it; the app does not choose a region there.
- A Microsoft system administrator of your environment can read the AI key.
- The app switches on some Microsoft settings for form filling and Copilot. We built nothing on them and did not try them. Ask your administrator to check them.
- The app has a switch for e-mail notices. It is off, and we have not tried it with a real mailbox.
- The roles have automatic tests. We also tried a real project manager and a real team member in our test environment, but not yet the PMO and the administrator role. Try all four with test users before real work starts.
- No outside company has tested the security, and the app has no certificate of its own.

## Try it with your own plan

Bring one of your plans and your questions about data to a demo. Your IT lead is welcome to join.

[Request a demo](/contact/?topic=Kaizen%20PPM%20demo) or read more about [Kaizen PPM](/products/kaizen-ppm/).

*The projects, people and amounts in the pictures are made up. The screens are from Kaizen PPM 1.9.*
