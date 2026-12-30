**English** · [简体中文](translations/zh-Hans.md) · [繁體中文](translations/zh-Hant.md) · [日本語](translations/ja.md)

# Project Firefly

**Find a little-known open source project someone still looks after. Help solve one real problem.**

Imagine spending three evenings captioning a lecture. You save your work, close the editor, and open it again. The last two lines are gone. In the issue tracker, the maintainer has asked, “Can anyone reproduce this reliably?” Months later, there's still no reply.

If you can make it happen with three lines of made-up dialogue and tell the maintainer exactly how, you've taken part in Project Firefly. Even if you never write a line of code.

If you have half an hour to spare, with or without an AI coding assistant, here's somewhere to start. **No sign-up, no quota, no need to report back.**

## Your first half hour

1. **Find a question someone is waiting on.** Start with a tool you use. Try searching GitHub or Gitee for captions, screen readers, backups, or public transit. Look for projects with years of work, recent human replies, and perhaps only a handful of stars. Stars are just a clue.
2. **Check whether help is welcome.** Read the license, contribution guide, and AI policy. Check existing discussions, assignments, patches, and mirrors on other platforms. Don't duplicate work or use AI where it's unwelcome.
3. **Make the failure small.** Use invented data in an isolated environment. With those three captions, try saving with and without a final newline. Reopen both files and record the difference. Keep real users' files out of the experiment.
4. **Share only what you can back up.** Add missing evidence to the original discussion. If you have a fix, offer a small patch with before-and-after tests. Say what you couldn't verify. It's fine to post nothing.

Stop when your time is up. If you send a patch, make time to answer questions and fix mistakes.

## A prompt to try with your AI assistant

```text
Find one little-known, actively maintained open source project on GitHub or Gitee
that welcomes help. Pick one concrete issue, preferably involving lost work,
accessibility, education, or a public service.
Start read-only. Check the license, contribution and AI policies, recent human
activity, related discussions, patches, and mirrors.
Link to the sources. Explain who is affected, what evidence is missing, and
the smallest test we could run with invented data. Stop if work is underway,
the rules preclude it, or the evidence is unclear. Don't run untrusted scripts.
Wait for my approval before testing locally. Separate observations from guesses.
List what you didn't test. Ask separately before uploading data, posting,
committing, pushing, opening a pull request, or signing anything.
```

## A short note for the maintainer

> **Impact:** Who encounters the problem, and when?
>
> **Reproduction:** Version, environment, smallest example, and steps.
>
> **Evidence:** Expected vs. actual result. For a fix, show before and after.
>
> **Limits:** What didn't you test? Where did AI help? What did you personally verify?

Use the project's own language and template. Don't bulk-post, chase a merge, or leave the maintainer to debug unchecked AI output.

## Credit, compensation, and code

- **You may sign your work or include a link.** Where welcome, add your name, homepage, or a link to Project Firefly. Leave it to the maintainer whether to keep it. Never ask for a backlink, star, or public thanks in return.
- **Ask for no payment.** Help without conditions, including donations or publicity.
- **Only give away rights you control.** We encourage you to waive copyright in your own original patches to the fullest extent permitted by law, without adding an attribution requirement. Follow upstream licenses and contribution agreements. Keep existing notices. You cannot waive rights for an author, employer, or fellow contributor. Taking part doesn't automatically waive rights or sign any agreement.

The [CC0 1.0 dedication](LICENSE.md) covers this repository's original writing and prompts, not patches sent to other projects.

We don't count pull requests. What matters is that the next time someone opens that subtitle file, the last two lines are still there.
