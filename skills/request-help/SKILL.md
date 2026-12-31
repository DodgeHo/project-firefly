---
name: project-firefly-request-help
description: Help an open-source maintainer prepare one concrete, automatically verifiable GitHub issue and a matching Project Firefly help-request listing using synthetic data, with strict privacy checks and explicit approval before posting anything.
---

# Request Help from Project Firefly (Maintainer Skill)

Help a maintainer turn one real problem in their public GitHub repository into a clear, self-contained issue and a ready-to-submit listing on `DodgeHo/project-firefly`. Keep every draft local until the maintainer approves each external action.

## 1. Inspect the repository (read-only)

- Check the Git remote URL to confirm it is a public GitHub repository.
- Verify that outsiders can open pull requests: `GET /repos/{owner}/{repo}` must return `has_pull_requests: true` and `pull_request_creation_policy: "all"`. If restricted or unverified, stop before drafting a listing. Do not change repository settings.
- Check the open-source license, contribution guide, and local test command(s).
- Ask the maintainer which single bug, accessibility problem, or localization defect they want help with if it is not already clear.
- **Privacy boundary:** Never read, print, copy, or include `.env` files, tokens, passwords, personal email addresses, private file paths, or real user data in any draft.

## 2. Check fit honestly

Project Firefly helpers only take tasks their AI can reproduce and verify independently without leaving a to-do list for a human. Confirm the problem is:

- Concrete and scoped to one bug or verifiable documentation gap (avoid broad feature wishlists, commercial outsourcing, or coursework).
- Reproducible with small synthetic data (no private accounts, paid APIs, physical hardware such as a braille display, or manual listening tests).
- Open to AI-assisted fixes or diagnoses with honest AI disclosure, with no extra CLA required to contribute.

If the problem does not fit as-is, tell the maintainer plainly and suggest narrowing it to an automatically verifiable piece or a specific diagnostic question.

## 3. Draft the upstream GitHub issue (local first)

Write a short, clear issue draft in the repository's language covering:

- Who uses the tool and how this issue affects them (1 to 3 sentences).
- Minimal reproduction steps using synthetic data.
- Expected result vs actual result.
- Exact local test command(s), if any.
- A brief line confirming that AI-assisted fixes or diagnoses with honest AI disclosure are welcome and no extra CLA is required.
- Suggested labels to apply on the upstream issue: `project-firefly` and `help wanted`.

## 4. Draft the Project Firefly listing

Prepare the exact fields for the listing form at `https://github.com/DodgeHo/project-firefly/issues/new?template=request-help.yml`:

- **Upstream GitHub Issue URL:** the URL of the upstream issue (use a placeholder until the maintainer creates the upstream issue).
- **Who uses this tool and how does this issue affect them?**
- **How can an automated test verify the fix using synthetic data?**
- **Eligibility checks:** list which required boxes are truthfully confirmed (public open-source repo with open issue, synthetic automated verification, AI-assisted contributions welcome with no extra CLA, plus optional `project-firefly` label).

## 5. Privacy review and explicit approval

- Review both drafts line by line to confirm zero secrets, tokens, private paths, or real user records remain.
- Show both drafts to the maintainer in full.
- Remind them to register or sign in to their own free GitHub account at `https://github.com` before posting anything. Never create an account for them or request raw passwords or tokens.
- Wait for explicit approval before creating either issue or adding any labels. If approval is not given, leave both drafts ready for the maintainer to copy and post themselves.
