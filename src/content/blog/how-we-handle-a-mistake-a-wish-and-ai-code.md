---
title: 'A mistake, a wish and AI that writes code: how we work'
seoTitle: 'How We Fix Bugs, Add Features and Check AI Code'
description: 'How we repair a mistake in Kaizen PPM, how we build a new wish, and how AI helpers write code while a person decides.'
date: 2027-01-26
category: Kaizen PPM
tags: [Kaizen PPM, Software quality, Testing, AI, PMO]
image: /blog/og/how-we-handle-a-mistake-a-wish-and-ai-code.png
---

A figure in your project tool looks wrong. Or your team misses a function. You report it, and you do not know what happens next. Sometimes a change arrives and breaks something else.

Here is the short answer for Kaizen PPM. We first see a mistake on the screen ourselves, then we repair it, test it and correct the documents. A wish gets one written page and a yes from a person before we build it. AI helpers write and check code, and a person decides what is built, what is installed and what goes to a client.

## A mistake: we see it first

Somebody says: "This figure is wrong." We follow the same steps every time, in this order.

| Step | What we do |
|---|---|
| 1. Write it down | The steps, the right figure and the wrong figure |
| 2. See it | We make the mistake happen on the screen, as a user works, and take a picture |
| 3. Check it | Is it really wrong? We compare with our rules and with MS Project |
| 4. Look around | What else does it touch: screens, figures, roles, stored data, documents and tests |
| 5. Repair | The smallest repair at the cause, and a test that keeps it right |
| 6. Same steps again | We repeat step 2 in our trial (our own test system). Then the repair goes into our demo |
| 7. Documents | Every document that mentions it must be right. Only then is the mistake closed |

Step 2 is strict. If we cannot show the mistake on the screen, we do not repair it. We write down what we tried, and the owner of our product decides what happens with it. The same is true for mistakes that no screen can show, for example when a server stops.

Step 4 comes before any code. A change to one date rule can also move costs, timesheets and reports.

Our work list is in a tool called Azure DevOps. A mistake cannot be marked as repaired until we have noted how we saw it and what it touches. It cannot be closed until the field for documents is filled in.

Sometimes a rule could work in two ways. Then we do what MS Project and Project Online do.

## A wish: one page before any code

You have a wish. First it gets one page in simple words. The page says:

1. What the user needs, and why.
2. What changes on the screen, as little as possible.
3. The rules.
4. Three to five examples with the right figures.
5. What stays as it is.
6. What is not part of it.
7. What only the owner can decide.
8. When it counts as done.

Read the examples with care. They show early if we understood you. It is easier to correct a page than a finished function.

The owner of our product must say yes before anything is built. Then we check what the change touches, and we cut the work into small packages. Each package can be tested alone. We write the tests with the examples from the page first, and then the code.

Changes to cost and hours are always checked a second time, by a person or AI helper who did not build them.

After the tests, the change goes into our trial. We check it there, and then it goes into the demo. You try it in a demo first. Then you decide.

A small repair with a clear right figure needs no page. It goes the way of a mistake.

## AI writes the code, a person decides

AI helpers are programs that use an AI model to write and check code. Several of them work at the same time. These are our building tools. They are not the optional AI inside the app, which you can read about in [Where does your project data live?](/blog/where-does-your-project-data-live/)

Each helper gets a closed list of what to do, its own folder and our rules. Two helpers never change the same files at the same time. What a helper reports is checked in the code or in the tests before it counts as done.

An automatic test is a small program that compares a result with the right answer. A version must pass all its automatic tests. For version 1.9 these were more than 8,000. We never make a test weaker so that it passes.

The main copy of our code changes only after an automatic check has run all tests and builds. If the check is red, the change does not get in.

A person keeps the decisions:

| Decision | Who decides |
|---|---|
| What is built, and the rules of the product | The owner |
| Rights of a role, new fields, new functions | The owner |
| What goes to a client, prices and contracts | The owner |
| How something is built and tested | Our development |

The owner is a person at KaizenAI. An AI helper does not decide what you get.

We have one more rule: no client names and no client data in our work list, our wiki, our code or our documents.

## What happens before you get a new version

A new version goes to our trial first and then to our demo. In the demo, we save the figures of the projects before the change and compare them after it.

A version goes to a client only after the owner says yes. Our plan for the client is this:

1. We agree a time when nobody works in the app, and tell you which figures will change.
2. We make a backup.
3. We do a dry run, which is a practice run that changes nothing.
4. We install, then check rights and figures.
5. You look at two or three projects that you know well and confirm them.

We also have a rule for a change that is only for your company. It goes into a separate package in your own environment, not into our product.

## What this way of working does not do

- It does not find every mistake. In December 2026, a detailed check found mistakes in dates, hours and amounts in a version that had passed all its automatic tests. We corrected them in the next version, apart from a few small points.
- It does not repair everything at once. Some rare mistakes stay for a while. We keep them on a list of known limitations, with what helps where we know it.
- It is not an endless search. We check what we changed. A mistake that we meet by chance is written down.
- Some things are not tried yet: real people in each role, and many people working at the same time.
- We have not opened a plan exported from Kaizen PPM in MS Project itself.
- The steps for a client are written down, but we have not yet carried them out with one.

## Try it with your own plan

Bring one plan and one wish to a demo. Ask us to show you how we would write the page for that wish.

[Request a demo](/contact/?topic=Kaizen%20PPM%20demo) or read more about [Kaizen PPM](/products/kaizen-ppm/).
