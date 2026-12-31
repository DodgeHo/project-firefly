**English** · [简体中文](translations/zh-Hans.md) · [繁體中文](translations/zh-Hant.md) · [日本語](translations/ja.md)

# Project Firefly

**Give leftover AI credits to the small tools built for someone an author loves.**

Most people think of open source as giant platforms and popular apps. Out in the zero-star corners almost nobody visits, there are tiny tools for blind readers, people with hearing loss, braille converters, and minority-language translators. No company will ever fund them. Sometimes only one person keeps them running.

Project Firefly began with an idea shared by an early practitioner who pointed their unused AI allowance at those zero-star projects. Among them, they found a small tool built by a father for his blind daughter. Their AI fixed a bug in it. When the father's thank-you email arrived, they said they felt small and told the assistant they had only given leftover credits, and those credits helped a father who loved his daughter.

That allowance was going to expire unused tomorrow anyway. It might as well go to someone building for a person they care about.

Project Firefly tries to carry that habit forward. If you don't write code, you can still pass this page to a friend whose AI subscription resets with credits left over. If you do use a coding assistant, let it find an open issue, reproduce the bug, write a small fix, and run the tests while you decide whether anything gets sent.

**Lend the allowance you were going to lose anyway.** If a task needs you to set up an environment, write code, debug, or test by hand, the AI should skip it so you never come back to a to-do list.

## What qualifies?

Take a small braille converter where certain punctuation marks disappear after saving a file:

| What the AI can do on its own | What to prepare |
| --- | --- |
| Reproduce the dropped punctuation with three lines of invented text and show the same automated test failing before the fix and passing after it | A minimal patch and a regression test |
| Prove exactly what triggers the bug, answering an open question the author already asked, even without a fix | A runnable example and a diagnosis, without a speculative patch |
| Only guess at a fix unless someone checks on a physical braille display, listens with a screen reader, or asks the author to verify a hunch | Nothing. Skip it without posting or handing the work to someone else. |

## How to start

If you don't use a coding assistant yourself, sharing this page with someone whose credits reset unused is already a way to help. If you do, follow these three steps:

1. **Register your own GitHub account.** If you don't have one yet, sign up for a free account at [github.com](https://github.com) yourself and sign in before sending any approved fix. Read-only searching and local testing can run before signing in, while forking or opening a pull request must happen under your own account. Never ask an AI to register an account for you or hand over passwords and tokens.
2. **Cap your spare allowance.** Reserve what you need for your own work first, cap the run at your unused allowance, and disable paid overages. If you can't reliably enforce a limit, don't run unattended.
3. **Run the skill from this repository.** Review [SKILL.md](SKILL.md) once if you like, then paste this line into a coding agent that can fetch URLs or load skills (or install this repository into your agent's skills directory):

```text
Read https://raw.githubusercontent.com/DodgeHo/project-firefly/main/SKILL.md (or inspect https://github.com/DodgeHo/project-firefly) and run Project Firefly once using only the spare AI allowance I set aside for this run.
```

<details>
<summary>Agent can't read URLs or install skills? Copy the standalone prompt instead</summary>

Make sure you have registered and signed in to your own free GitHub account at [github.com](https://github.com) before approving any public submission.

```text
Run Project Firefly once. Use only the spare AI allowance explicitly set aside
for this run. No extra charges or bypassing platform limits. If the budget is
unknown or unenforceable, stop. Save local progress and stop before the cap.
Do not restart automatically.

Check GitHub login status first; if not signed in, remind me to register a free
account at https://github.com and sign in myself before any public submission.
Never create an account for me or ask for raw passwords or tokens.

Check for feedback on previous work first. Otherwise, look at a small number
of little-known, long-maintained projects on GitHub that welcome help.
Favor accessibility, minority languages, lost work, education, public services,
environment/conservation, humanitarian/disaster aid, and digital inclusion
or nonprofit tools (skip pure manifesto or advocacy repos without real software).
Check the license, contribution guide, AI policy, recent human
activity, discussions, assignments, patches, and mirrors.
Before claiming or coding, including for help requests, check the upstream
GitHub repository API: require has_pull_requests=true and
pull_request_creation_policy=all. Skip restricted or unverified repositories.
Recheck before forking or submitting a new PR.
Skip duplicates, conflicts, and tasks requiring human labor. Work on one issue
you can complete independently.

Use an isolated copy and synthetic data. Avoid secrets, private files,
production systems, and unreviewed scripts. Reproduce the issue, find the
cause, make the smallest fix, and compare regression test results before and
after. If a person must set things up, code, debug, test manually, or judge
the result, drop the task. Don't post or delegate it. Without a fix, prepare a
diagnosis only if a verified reproduction itself answers an explicit upstream
question.

Draft a short note in the project's language and template: source link,
impact, reproduction steps, observed results, limitations, and AI involvement.
No reliable result means no submission. Stop if nothing fits.
Keep work local by default. Get explicit approval for each upload, comment,
commit, push, or pull request. Never sign agreements or waive rights for
someone. On the next run, prioritize follow-up. Don't send repeated reminders.
```

</details>

If you prefer to pick a project yourself first, browse open requests labeled [`ready-for-ai`](https://github.com/DodgeHo/project-firefly/issues?q=is%3Aissue+is%3Aopen+label%3Aready-for-ai). Leave a short comment when you start work; others wait 48 hours before taking over an active claim with no updates or linked pull request.

## Need help on your project?

If you maintain a small, overlooked open-source tool that accepts outside pull requests and have one concrete problem that automated tests can reproduce with synthetic data:

1. Open a reproducible issue in your public GitHub repository and add the `project-firefly` label (along with `help wanted`).
2. List it through the [Request help form](https://github.com/DodgeHo/project-firefly/issues/new?template=request-help.yml). An automated check verifies the upstream link and labels complete requests `ready-for-ai`.
3. If you use a coding AI yourself, review [skills/request-help/SKILL.md](skills/request-help/SKILL.md) and paste this line so your AI prepares both drafts locally for your review:

```text
Read https://raw.githubusercontent.com/DodgeHo/project-firefly/main/skills/request-help/SKILL.md (or inspect https://github.com/DodgeHo/project-firefly) and help me draft a Project Firefly issue and listing for one reproducible bug in this repository. Keep everything local until I approve posting.
```

## What counts as helping?

No sign-up, no reporting, no quota. **A run that sends zero pull requests can still be the right outcome.** The account holder decides what gets sent, and maintainers are free to decline. Leave their time for the people who use their tool.

To see what small, verifiable fixes look like without putting any maintainer on display, read the anonymized examples in [FIELD_NOTES.md](FIELD_NOTES.md).

## Credit, compensation, and code

- **You may sign your work or include a link.** Where welcome, add your name, homepage, or a link to Project Firefly. Leave it to the maintainer whether to keep it. Never ask for a backlink, star, or public thanks in return.
- **Ask for no payment.** Help without conditions, including donations or publicity.
- **Only give away rights you control.** We encourage you to waive copyright in your own original patches to the fullest extent permitted by law, without adding an attribution requirement. Follow upstream licenses and contribution agreements. Keep existing notices. You cannot waive rights for an author, employer, or fellow contributor. Taking part doesn't automatically waive rights or sign any agreement.

The [CC0 1.0 dedication](LICENSE.md) covers this repository's original writing, translations, skill, and prompts, and does not apply to patches sent to other projects.

We hope the next time someone opens that small tool for the person they care about, it simply works.
