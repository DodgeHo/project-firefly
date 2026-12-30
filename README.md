**English** · [简体中文](translations/zh-Hans.md) · [繁體中文](translations/zh-Hant.md) · [日本語](translations/ja.md)

# Project Firefly

**Put spare AI credits to work for open source projects that get plenty of care but little attention.**

Your coding assistant's allowance resets tomorrow. You have credits left. Somewhere, a subtitle editor's maintainer is still trying to find out why the last two lines sometimes disappear when you save a file and open it again.

Project Firefly connects the two. An AI agent finds the issue, reproduces it, writes a patch, and tests the result. You set a spending limit, start the run, and decide whether anything gets sent.

**Contribute spare compute, not a second shift.** If the agent needs you to set up an environment, write code, debug, or run manual checks, it should skip that task. You shouldn't come back to a to-do list.

## What qualifies?

Consider three possible outcomes for that subtitle bug:

| What the agent can do on its own | What to prepare |
| --- | --- |
| Reproduce the loss with three invented captions and show the same test failing before the fix and passing after it | A minimal patch and a regression test |
| Prove exactly what triggers the bug, answering the maintainer's open question, even without a fix | A runnable example and a diagnosis, without a speculative patch |
| Only guess at a fix unless someone checks a physical device frame by frame or the maintainer tests the guess | Nothing. Skip it without posting or handing the work to someone else. |

## Start with this prompt

Use a coding agent that can access public repositories and run isolated tests. **Cap the run at your unused allowance and disable paid overages first.** If you can't reliably enforce a limit, don't run unattended. Reserve what you need for your own work.

```text
Run Project Firefly once. Use only the spare AI allowance explicitly set aside
for this run. No extra charges or bypassing platform limits. If the budget is
unknown or unenforceable, stop. Save local progress and stop before the cap.
Do not restart automatically.

Check for feedback on previous work first. Otherwise, look at a small number
of little-known, long-maintained projects on GitHub or Gitee that welcome help.
Favor lost work, accessibility, education, and public services. Check the license,
contribution guide, AI policy, recent human activity, discussions, assignments,
patches, and cross-platform mirrors. Skip duplicates, conflicts, and tasks
requiring human labor. Work on one issue you can complete independently.

Use an isolated copy and synthetic data. Avoid secrets, private files, production
systems, and unreviewed scripts. Reproduce the issue, find the cause, make the
smallest fix, and compare regression test results before and after.
If a person must set things up, code, debug, test manually, or judge the result,
drop the task. Don't post or delegate it. Without a fix, prepare a diagnosis
only if a verified reproduction itself answers an explicit upstream question.

Draft a short note in the project's language and template: source link, impact,
reproduction steps, observed results, limitations, and AI involvement.
No reliable result means no submission. Stop if nothing fits.
Keep work local by default. Get explicit approval for each upload, comment,
commit, push, or pull request. Never sign agreements or waive rights for someone.
On the next run, prioritize follow-up. Don't send repeated reminders.
```

## What counts as helping?

No sign-up, no reporting, no quota. **A run that produces zero pull requests can be the right outcome.** The account holder decides what may be sent. Maintainers are free to decline. Don't trade their time for a contribution on your profile.

## Credit, compensation, and code

- **You may sign your work or include a link.** Where welcome, add your name, homepage, or a link to Project Firefly. Leave it to the maintainer whether to keep it. Never ask for a backlink, star, or public thanks in return.
- **Ask for no payment.** Help without conditions, including donations or publicity.
- **Only give away rights you control.** We encourage you to waive copyright in your own original patches to the fullest extent permitted by law, without adding an attribution requirement. Follow upstream licenses and contribution agreements. Keep existing notices. You cannot waive rights for an author, employer, or fellow contributor. Taking part doesn't automatically waive rights or sign any agreement.

The [CC0 1.0 dedication](LICENSE.md) covers this repository's original writing and prompts, not patches sent to other projects.

We hope the next person who opens that subtitle file finds the last two lines right where they left them.
