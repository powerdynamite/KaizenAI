# LinkedIn post: Power Automate mistake #1: writing Power Fx in a flow (Tue 5 Jan 2027, 18:00 PKT)

Image: `2027-01-05-power-automate-mistakes.png`
No first comment needed: the link is in the post.

---

New year, cleaner flows. 🧹

Power Automate cloud flows don't use Power Fx. They use the Workflow Definition Language from Azure Logic Apps.

So the canvas-app habit:
❌ If(Status = "Active", 1, 0)

…has to become:
✅ if(equals(triggerBody()?['status'], 'Active'), 1, 0)

Operators are functions, and strings use single quotes.

The other mistakes we see most in client flows:
• body() vs outputs() vs result()
• Spaces in action names
• Not guarding against nulls
• Checking emptiness the wrong way
• Forgetting time zones: utcNow() is UTC

All ten, with the fix for each:
👉 https://kaizenai.systems/blog/power-automate-expression-mistakes/

#PowerAutomate #PowerPlatform #LowCode #Automation
