---
title: 'How Kaizen PPM uses AI: it drafts, you decide'
description: 'AI drafts a plan or a risk card, a person checks it, and rules set project health. Seven questions to ask any PPM vendor about AI, with our answers.'
date: 2026-11-05
updated: 2026-12-30
category: Kaizen PPM
tags: [Kaizen PPM, AI, PMO, Dataverse, Project portfolio management]
author: "Abdul Basit"
image: /blog/og/how-kaizen-ppm-uses-ai.png
draft: false
---

A status summary can read well and still not match the numbers. A draft plan can look finished when its lengths are only a guess. AI writes fluent text, so it is easy to trust it too much.

**The short answer:** In Kaizen PPM version 1.9, AI drafts and a person decides. It can draft a plan from a description, or a risk or issue card from one sentence. It never sets the health of a project, and its drafts are saved only when a person saves them. Our AI is optional and off at the start.

## What the AI drafts

There are two helpers. Both can use Claude, the AI from Anthropic. For that, your company needs its own key from Anthropic, which is a secret code linked to your paid account.

- **Projects**, then **Plan assistant**: describe a project and get a draft plan. Further steps can draft entries for the project log, such as risks, and match roles and skills. For a new project the AI can also suggest a program or portfolio, if an administrator allows their names to be sent.
- **Projects**, then **Tell the app**: type one sentence and get a card for a new risk or issue.

![A draft plan in the Plan assistant, with a note that AI wrote it, a list of what the AI assumed and a table of tasks with days and dates](../../assets/ppm/plan-assistant-draft.png)

*Fig. 1. A draft plan. The screen says that AI wrote it and that nothing is saved yet.*

Look at **What the AI assumed**. These are the points to check first. You can change, add and delete rows. The app works out the dates, but the lengths in days are the AI's guess. It does not learn them from your past projects.

![A card for a new risk with project, title, likelihood, consequence and due date filled in, a note that the score is high, and a Save button](../../assets/ppm/tell-the-app-check.png)

*Fig. 2. A risk card in Tell the app. Nothing is saved before you press Save.*

Look at the small lines that begin with **You said**. They show which of your words the app used.

## Rules and people set the health

Health is the colour of a project: On Track, At Risk or Off Track. In Kaizen PPM, fixed rules work it out from the finish date, the cost and the open high risks. Open issues do not count.

Open a project and click its health in the bar at the top. The box **Why** shows the reasons.

![The health of a project shows Off Track, and a box lists three reasons: two open high risks, a later finish date and a higher expected cost](../../assets/ppm/why-off-track-close.png)

*Fig. 3. The reasons come from the rules. No AI writes them.*

A project manager can also choose **Set by hand** and must then write a reason. That health stays until somebody chooses **Back to automatic**. AI cannot write the health. A risk that you save from an AI draft counts like any other risk, so the rules may then change the colour. The card in Fig. 2 says so before you save.

## Seven questions to ask any PPM vendor about AI

Ask every vendor these questions, and ask us too. Here are our answers.

**1. Who calculates project health: rules or the model?**
Rules, or a person by hand with a reason. The model does not calculate it or write it.

**2. Does every AI answer cite the records it used?**
No. Our AI drafts from the text you type and, in later steps, from parts of the draft and some company lists. It does not cite or link records. You also cannot ask it questions about your projects.

**3. Is AI limited by the user's rights? Could it reveal cost rates or HR data?**
The PMO and administrators may use the Plan assistant's AI, and project managers only if an administrator allows it. An administrator decides who may use **Tell the app**. With your own key, the app adds no costs, rates or lists of people to a request. Records are saved with your own rights. We have not yet tried this with a project manager's sign-in.

**4. Can AI write to records without a person approving?**
No. A person presses **Create the project**, **Save into this project** or **Save**. A new project made with AI help gets a line in its description: "Drafted with AI on", the date, "Checked by" and the name. Saved risks and issues carry no AI mark, and a draft saved into an existing project adds no such line.

**5. Where does our data go, and is it used for training?**
Without a key, nothing goes to Anthropic. With a key, the text you send to the AI leaves your Microsoft environment and goes to Anthropic. The app first hides what it can find, such as known names, email addresses and amounts of money. This is not complete, so read what will be sent. We cannot promise what Anthropic does with the text, training included. Check their terms and sign the data agreement that your company needs.

**6. Can we switch each AI feature off, per environment?**
Our two helpers send nothing to Anthropic in an environment without a key. **Tell the app** also stays off until an administrator ticks who may use it. The Plan assistant has no such tick: with a key, the PMO and administrators can use its AI. It also has an older route through Microsoft AI prompts, which can draft a plan or a status report. This route is off, it hides much less before sending, and we have not tried it with the real service. The app also switches on some Microsoft settings for form filling and Copilot. We built nothing on them, have not tried them and have not documented how to switch them off.

**7. Which features are preview, and which licences do they need?**
This is a first, small version of our AI, tried in our test environment as administrator only. Each person who opens the app needs a Microsoft licence for premium Power Apps, such as Power Apps Premium. Anthropic bills you for the AI. At the start the app allows 2 US dollars per person per week and 100 US dollars per company per month. An administrator can change these limits.

If a vendor cannot answer these clearly, wait before you rely on the AI.

## What it does not do

- It does not forecast which projects will be late.
- It does not choose people. It can suggest roles, and a person picks who does the work.
- It does not change an existing plan. It drafts plans only for new projects and for projects without tasks.
- It has no open chat window of its own. Each AI step has one fixed job.
- It can be wrong. Check every draft before you save it.

## Ideas, not promises

We have some ideas for later: asking about your projects in plain language, a status report draft with your own key, noticing when a new idea is almost the same as an older one, and a range for how long a task may take, based on finished work. None of this is built. We give no date and no promise. Tell us which one you would use.

## Try it with your own plan

Take one project that you know well and compare the draft with your own plan. [Request a demo](/contact/?topic=Kaizen%20PPM%20demo) or read more about [the AI in Kaizen PPM](/products/kaizen-ppm/#ai).

*The projects, people and amounts in the pictures are made up. The screens are from Kaizen PPM 1.9.*
