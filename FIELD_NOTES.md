# Field Notes

Short, anonymized examples of small fixes verified with spare AI allowance. Repository names, author handles, contributor names, and links are intentionally omitted so maintainers never feel watched or pressured, and helpers have no scoreboard to chase.

Every note distinguishes local verification from upstream acceptance.

## Examples

- **E-book reading plugin for print-disabled readers: offline startup error.** A network check ran during plugin startup and broke the host reader when offline. Moving the check to the first user search kept offline startup working, verified with an isolated offline load test showing zero startup requests. (Status: verified locally, awaiting maintainer review.)
- **Local browser audio transcription tool: false save confirmation.** When browser storage aborted a write transaction, the interface still reported that edits were saved, risking lost transcription work. Waiting for transaction commit before showing confirmation and offering a text-only backup download on failure closed the gap, verified with unit tests and real browser abort tests. (Status: verified locally, awaiting maintainer review.)
- **Language-learning web app: lockout after one corrupted progress entry.** One unreadable local-storage entry blocked the entire practice view. Isolating broken entries, backing up raw corrupted data, and allowing in-memory practice when storage denies writes restored access, verified with automated tests across two browser engines. (Status: verified locally, awaiting maintainer review.)
- **Bus arrival e-ink display: invisible route numbers on monochrome screens.** On displays without red ink, the badge background fell back to black while route text still picked black from the original red palette. Computing text contrast from the inks actually supported by the display made the route number visible again, verified on simulated displays and 945 background pixel comparisons. Physical e-ink hardware remains unverified. (Status: verified locally, awaiting maintainer review.)

## Optional 3-line template

If you want to keep a private learning note or voluntarily share a lesson learned, strip all identifying details first:

```text
- **<Generic tool type>: <short problem>.** <What went wrong for the user.>
  <Smallest fix and how it was verified automatically.>
  (Status: <verified locally, awaiting review / accepted upstream / diagnosis only>.)
```

Never include repository names, URLs, usernames, PR numbers, region names that pinpoint a small project, or claims that an unmerged fix is already live.
