---
title: 'The AI in Kaizen PPM: it drafts, you decide'
seoTitle: 'AI Project Planning: Kaizen PPM Drafts, You Decide'
description: 'One sentence becomes a risk card, a description becomes a draft plan. What is sent to the AI, what is hidden, and who controls the cost.'
date: 2027-02-04
category: Kaizen PPM
tags: [Kaizen PPM, AI, Claude, project planning, data protection, PMO]
image: /blog/og/ai-in-kaizen-ppm-tell-the-app-and-plan-assistant.png
---

Someone names a new risk in a meeting. You want to write it down later, and then you forget. Or you start a new project and look at an empty plan.

Kaizen PPM has two optional AI helpers. **Tell the app** turns one sentence into a risk or issue card, and **Plan assistant** turns a description into a draft plan. Both use Claude, the AI from Anthropic, and nothing the AI drafts is saved until you check it and save it.

The AI in both is off at the start. To use it as shown here, your company needs its own key from Anthropic. A key is a secret code that links the app to your own paid account. Without it, no text goes to Anthropic.

## Add a risk with one sentence

Click **Projects** in the menu, then **Tell the app**. Type what you would say to a colleague, up to 1,000 characters.

![The Tell the app page with one typed sentence about a late supplier, and the buttons Read and Show what is sent](../../assets/ppm/tell-the-app.png)

*Fig. 1. Tell the app. Under the buttons you see how much of your weekly limit is used.*

Click **Show what is sent** to see the exact text first. This costs nothing. Then click **Read**.

You can also speak. **Speak instead of typing** shows how to use the dictation of your own device. Then the maker of your device handles your voice.

## Check the card before you save

The app shows a card.

![A card for a new risk with project, title, likelihood Likely, consequence Major, due date, a High score warning and a Save button](../../assets/ppm/tell-the-app-check.png)

*Fig. 2. The card. Under likelihood, consequence and date you see what you said.*

The app has filled in the project, the title, how likely, how bad and the date. It also warns you: the score is 16, which is High, and high risks can change the health of the project. [How risks change the health](/blog/is-your-risk-list-asleep/) explains this.

Correct what is wrong, then click **Save**. The Enter key does not save. A card needs at least a project and a title. A new risk gets the status Open and no owner. Issues work in the same way.

The AI only sorts your words. The app itself finds the project and works out the date. Words that the app did not use are listed under **Not filled in**.

## Draft a plan from a description

Click **Projects**, then **Plan assistant**. Describe the project in a few sentences. Choose **A new project** or **An existing project without tasks**, the size and the start date. Then click **Draft a plan with AI**.

![The Plan assistant with a description of a returns lane project, the size Small, a start date and the button Draft a plan with AI](../../assets/ppm/plan-assistant-describe.png)

*Fig. 3. Step 1, Describe. You can also choose **Start without AI**.*

## Read what is sent, then press Send

A box called **What is sent** opens. At this point nothing has left the app.

![The What is sent box, where two names and a budget amount are replaced by Person 1, Person 2 and Amount 1](../../assets/ppm/plan-assistant-what-is-sent.png)

*Fig. 4. The marked values stay in the app. The AI sees only the words in brackets.*

In the picture, the two names become [Person 1] and [Person 2], and the budget becomes [Amount 1]. The app puts the real values back into the answer.

The app hides:

- names of people it knows, such as users and people in your resource list
- names after a title such as Mr or Dr
- email addresses, phone numbers and bank account numbers (IBAN)
- amounts of money written with a currency or with a word such as "budget"
- words that you or your administrator add

Do you still see something that must not leave? Type it under **Hide more words** and click **Hide**. When the text is right, click **Send**.

The box also names the model. The picture shows a Haiku model that we used for a test. The model filled in at set-up is Claude Sonnet 5.6, and your administrator can type another Claude model.

## What goes to Anthropic

Each request carries your key, the model name and fixed instructions. Then it depends on the step:

| Step | Also sent |
|---|---|
| Tell the app | Your sentence, with personal data hidden |
| Draft plan | Your description, with personal data hidden, and the wanted size |
| Project logs | The description, the project title, and the names, phases, days and roles of the drafted tasks |
| Team | Names, days and roles of the drafted tasks, and your company's lists of roles and skills |
| Program and portfolio | Title and description of the project, and names and descriptions of your programs and portfolios, only if the administrator allows it |

The app does not add your costs, rates or lists of people to a request. It keeps neither the question nor the answer.

## Change the draft, then create the project

![A draft plan with the assumptions of the AI and a table of tasks with days, links, suggested roles, dates and small bars](../../assets/ppm/plan-assistant-draft.png)

*Fig. 5. Step 2, Plan. Nothing is saved yet.*

Read **What the AI assumed** first. Then check the rows. You can change names, days, links and roles, add or delete tasks, and **Undo**. In the column **Starts after**, "5SS+2d" means: starts 2 working days after task 5 starts.

The app works out all dates. The lengths in days are a guess by the AI from your description. In this example the text asks to be ready by 30 July, but the draft ends on 21 May. Are the lengths realistic?

Four more steps follow. In **Project logs** you tick the risks and other entries that you want to keep. In **Team** the app lists who is free, and you choose. The AI never chooses a person. In **Program and portfolio** you say where the project belongs. You can leave out these three steps. **Team** and **Program and portfolio** are for new projects only.

In **Create** you give a name and a project manager, then click **Create the project**. For an existing project you click **Save into this project**.

The description of the new project gets a last line: "Drafted with AI on", the date, "Checked by" and your name. The draft does not assign people to tasks. The suggested role stands in the notes of each task.

## Switch it on and limit the cost

A PPM Administrator opens **Settings**, then **AI connection**, pastes the key and clicks **Save**. The app never shows the key again, and no role of the app can read it. A Microsoft system administrator or system customiser of your environment can. Set a spend limit at Anthropic before you make the key.

- **Plan assistant:** the PMO and administrators may use the AI. Project managers only if an administrator allows it.
- **Tell the app:** stays off until an administrator ticks who may use it: PMO and administrators, project managers, or both. Team members cannot use it.
- **Limits:** at the start, 2 US dollars per person per week and 100 US dollars per company per month. The last request can go a little over. You can set exceptions per person.
- **Use of AI:** a list of who asked how much and what it cost, without the text, kept for 90 days. This is data about employees. Check whether you must tell your staff first.

Anthropic sends the bill to you. In our test, the four Plan assistant requests for one project cost about 8 US cents with Sonnet 5.6, worked out from list prices.

## What it does not do

- You cannot ask it questions about your projects.
- It does not set the health of a project. The app's rules do, or a person by hand. A risk that you save can change it.
- **Tell the app** does not enter hours, approve, change or delete anything.
- Hiding is not complete. A name that the app does not know, an amount written in words or a password can get through. Read the text before you send it.
- When you use it, text leaves your Microsoft environment. Check in Anthropic's terms what they keep and where they process it. Sign the data agreement that your company needs.
- It can be wrong. In a test with 20 typed sentences on Tell the app, using a Haiku model, 19 were sorted right.
- The tab **Write the status report** does not use your key. Its AI uses Microsoft AI prompts instead, which can also draft plans. They are off, hide only email addresses and are not yet tried with the real service.
- The app also switches on Microsoft's own form fill and Copilot settings. They are not part of our two helpers, and we have not tried them.

This is a first, small version. We tried it in our test environment as administrator, not yet with a project manager.

## Try it with your own plan

Describe one project that you know well, and see where you agree and disagree with the draft. [Request a demo](/contact/?topic=Kaizen%20PPM%20demo) or read more about [Kaizen PPM](/products/kaizen-ppm/).

*The projects, people and amounts in the pictures are made up. The screens are from Kaizen PPM 1.9.*
