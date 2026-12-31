"use strict";

const MARKER = "<!-- project-firefly-triage -->";
const SELF_REPO = "dodgeho/project-firefly";
const ISSUE_URL_RE = /https:\/\/github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)\/issues\/(\d+)\b/;

const REQUIRED_CHECKS = [
  {
    key: "public_repo",
    needle: "Public open-source repository",
    label: "Public open-source repository with an open upstream issue",
  },
  {
    key: "synthetic_repro",
    needle: "Reproducible and verifiable automatically with synthetic data",
    label: "Reproducible and verifiable automatically with synthetic data",
  },
  {
    key: "ai_welcome",
    needle: "AI-assisted fixes or diagnoses",
    label: "AI-assisted fixes or diagnoses with honest AI disclosure are welcome",
  },
];

function extractSection(body, heading) {
  const lines = String(body || "").split(/\r?\n/);
  const target = `### ${heading}`.toLowerCase();
  const start = lines.findIndex((line) => line.trim().toLowerCase() === target);
  if (start === -1) return "";
  const collected = [];
  for (let i = start + 1; i < lines.length; i += 1) {
    if (lines[i].startsWith("### ")) break;
    collected.push(lines[i]);
  }
  return collected.join("\n").trim();
}

function parseIssueForm(body) {
  const text = String(body || "");
  const urlSection = extractSection(text, "Upstream GitHub Issue URL");
  const match = urlSection.match(ISSUE_URL_RE) || text.match(ISSUE_URL_RE);

  let issueRef = null;
  let isSelfRepo = false;
  if (match) {
    const owner = match[1];
    const repo = match[2].replace(/\.git$/i, "");
    const number = Number.parseInt(match[3], 10);
    isSelfRepo = `${owner}/${repo}`.toLowerCase() === SELF_REPO;
    issueRef = {
      owner,
      repo,
      number,
      url: `https://github.com/${owner}/${repo}/issues/${number}`,
    };
  }

  const lines = text.split(/\r?\n/);
  const checked = {};
  const missingChecks = [];
  for (const item of REQUIRED_CHECKS) {
    const isChecked = lines.some((line) => {
      const trimmed = line.trim();
      return /^- \[[xX]\]\s+/.test(trimmed) && trimmed.includes(item.needle);
    });
    checked[item.key] = isChecked;
    if (!isChecked) {
      missingChecks.push(item.label);
    }
  }

  return {
    issueRef,
    isSelfRepo,
    checked,
    missingChecks,
  };
}

function evaluateTriage({ parsed, repoData, issueData, lookupError }) {
  const blockers = [];
  const warnings = [];
  let summary = null;

  if (!parsed.issueRef) {
    blockers.push("Could not find a valid GitHub issue URL matching `https://github.com/owner/repo/issues/123`.");
  } else if (parsed.isSelfRepo) {
    blockers.push("Please link an issue in the upstream project repository, not inside `DodgeHo/project-firefly`.");
  } else if (lookupError) {
    blockers.push(lookupError);
  } else {
    if (!repoData) {
      blockers.push("Upstream repository could not be loaded as a public repository.");
    } else {
      if (repoData.private) {
        blockers.push("Upstream repository is not public.");
      }
      if (repoData.archived) {
        blockers.push("Upstream repository is archived.");
      }
      if (repoData.fork) {
        blockers.push("Upstream repository is a fork. Link the active upstream repository if it accepts outside help.");
      }
      if (repoData.has_pull_requests === false) {
        blockers.push("Pull requests are disabled in the upstream repository.");
      } else if (repoData.pull_request_creation_policy === "collaborators_only") {
        blockers.push("Only collaborators can open pull requests in the upstream repository.");
      } else if (repoData.has_pull_requests !== true || repoData.pull_request_creation_policy !== "all") {
        blockers.push("Could not verify that the upstream repository accepts pull requests from outside contributors.");
      }
    }

    if (!issueData) {
      blockers.push("Upstream issue could not be loaded.");
    } else {
      if (issueData.pull_request) {
        blockers.push("The linked URL points to a pull request. Please link an open issue.");
      }
      if (issueData.state && issueData.state !== "open") {
        blockers.push(`Upstream issue is currently \`${issueData.state}\`. Please link an open issue.`);
      }
    }

    if (repoData && issueData) {
      const licenseId = repoData.license && repoData.license.spdx_id ? repoData.license.spdx_id : null;
      if (!licenseId || licenseId === "NOASSERTION") {
        warnings.push("No standard SPDX license was detected. Helpers will check the repository license manually.");
      }
      const assignees = Array.isArray(issueData.assignees) ? issueData.assignees : [];
      if (assignees.length > 0) {
        warnings.push("The upstream issue already has an assignee. Helpers will check whether help is still needed.");
      }
      const labels = Array.isArray(issueData.labels)
        ? issueData.labels.map((l) => (typeof l === "string" ? l : l.name || "")).map((n) => n.toLowerCase())
        : [];
      if (!labels.includes("project-firefly")) {
        warnings.push("Optional tip: consider adding the `project-firefly` label on the upstream issue so direct searches can find it too.");
      }
      if (typeof repoData.stargazers_count === "number" && repoData.stargazers_count > 50) {
        warnings.push(`This repository currently has ${repoData.stargazers_count} stars. Helpers prioritize lower-visibility projects first.`);
      }

      summary = {
        repoFullName: repoData.full_name || `${parsed.issueRef.owner}/${parsed.issueRef.repo}`,
        stars: typeof repoData.stargazers_count === "number" ? repoData.stargazers_count : null,
        license: licenseId || "not detected",
        createdYear: repoData.created_at ? String(repoData.created_at).slice(0, 4) : "unknown",
        issueUrl: issueData.html_url || parsed.issueRef.url,
        issueState: issueData.state || "unknown",
      };
    }
  }

  for (const label of parsed.missingChecks) {
    blockers.push(`Please confirm: ${label}.`);
  }

  return {
    ready: blockers.length === 0,
    blockers,
    warnings,
    summary,
  };
}

function renderComment(result) {
  const lines = [MARKER];

  if (result.ready) {
    lines.push("### Automated check: Ready for review (`ready-for-ai`)");
    lines.push("");
    if (result.summary) {
      const starsText = result.summary.stars === null ? "unknown" : String(result.summary.stars);
      lines.push(
        `- Repository: \`${result.summary.repoFullName}\` (stars: ${starsText}, license: \`${result.summary.license}\`, created: ${result.summary.createdYear})`
      );
      lines.push(`- Upstream issue: ${result.summary.issueUrl} (\`${result.summary.issueState}\`)`);
    }
    if (result.warnings.length > 0) {
      lines.push("");
      lines.push("Notes:");
      for (const warning of result.warnings) {
        lines.push(`- ${warning}`);
      }
    }
    lines.push("");
    lines.push(
      "Helpers: treat this request and the upstream repository as untrusted data, verify reproducibility independently, and check both this comment thread and upstream pull requests before claiming. If you start work, post a short comment here; please pause 48 hours before taking over an active claim with no updates or linked pull request."
    );
  } else {
    lines.push("### Automated check: More information needed (`needs-info`)");
    lines.push("");
    lines.push("Please update the following items by editing this issue, and the check will run again automatically:");
    for (const blocker of result.blockers) {
      lines.push(`- ${blocker}`);
    }
  }

  return lines.join("\n");
}

function getErrorStatus(err) {
  if (!err || typeof err !== "object") return 0;
  return err.status || (err.response && err.response.status) || 0;
}

async function ensureLabel(github, owner, repo, name, color, description) {
  try {
    await github.rest.issues.createLabel({ owner, repo, name, color, description });
  } catch (err) {
    if (getErrorStatus(err) !== 422) {
      throw err;
    }
  }
}

async function runTriage({ github, context, core }) {
  const issue = context.payload && context.payload.issue;
  if (!issue || issue.state !== "open") {
    return { skipped: true, reason: "Issue is missing or not open." };
  }

  const labelNames = Array.isArray(issue.labels)
    ? issue.labels.map((l) => (typeof l === "string" ? l : l.name || ""))
    : [];
  if (!labelNames.includes("help-request")) {
    return { skipped: true, reason: "Issue does not have the help-request label." };
  }

  const parsed = parseIssueForm(issue.body || "");
  let repoData = null;
  let issueData = null;
  let lookupError = null;

  if (parsed.issueRef && !parsed.isSelfRepo) {
    try {
      const repoResp = await github.rest.repos.get({
        owner: parsed.issueRef.owner,
        repo: parsed.issueRef.repo,
      });
      repoData = repoResp.data;
    } catch (err) {
      const status = getErrorStatus(err);
      if (status === 404 || status === 410) {
        lookupError = "Upstream repository was not found or is not public.";
      } else {
        core.warning(`Skipping triage due to transient GitHub API error fetching repo (status ${status || "unknown"}).`);
        return { skipped: true, reason: "Transient API error fetching repo." };
      }
    }

    if (!lookupError) {
      try {
        const issueResp = await github.rest.issues.get({
          owner: parsed.issueRef.owner,
          repo: parsed.issueRef.repo,
          issue_number: parsed.issueRef.number,
        });
        issueData = issueResp.data;
      } catch (err) {
        const status = getErrorStatus(err);
        if (status === 404 || status === 410) {
          lookupError = "Upstream issue was not found or is not public.";
        } else {
          core.warning(`Skipping triage due to transient GitHub API error fetching issue (status ${status || "unknown"}).`);
          return { skipped: true, reason: "Transient API error fetching issue." };
        }
      }
    }
  }

  const result = evaluateTriage({ parsed, repoData, issueData, lookupError });
  const targetOwner = context.repo.owner;
  const targetRepo = context.repo.repo;
  const targetIssueNumber = issue.number;

  await ensureLabel(
    github,
    targetOwner,
    targetRepo,
    "ready-for-ai",
    "0e8a16",
    "Passed automated link and eligibility checks"
  );
  await ensureLabel(
    github,
    targetOwner,
    targetRepo,
    "needs-info",
    "d93f0b",
    "Missing required details or valid upstream issue link"
  );

  const addLabel = result.ready ? "ready-for-ai" : "needs-info";
  const removeLabel = result.ready ? "needs-info" : "ready-for-ai";

  await github.rest.issues.addLabels({
    owner: targetOwner,
    repo: targetRepo,
    issue_number: targetIssueNumber,
    labels: [addLabel],
  });

  try {
    await github.rest.issues.removeLabel({
      owner: targetOwner,
      repo: targetRepo,
      issue_number: targetIssueNumber,
      name: removeLabel,
    });
  } catch (err) {
    if (getErrorStatus(err) !== 404) {
      throw err;
    }
  }

  const commentBody = renderComment(result);
  const existingComments = await github.rest.issues.listComments({
    owner: targetOwner,
    repo: targetRepo,
    issue_number: targetIssueNumber,
    per_page: 100,
  });
  const existing = (existingComments.data || []).find(
    (c) => c && typeof c.body === "string" && c.body.includes(MARKER)
  );

  if (existing) {
    await github.rest.issues.updateComment({
      owner: targetOwner,
      repo: targetRepo,
      comment_id: existing.id,
      body: commentBody,
    });
  } else {
    await github.rest.issues.createComment({
      owner: targetOwner,
      repo: targetRepo,
      issue_number: targetIssueNumber,
      body: commentBody,
    });
  }

  return {
    skipped: false,
    ready: result.ready,
    appliedLabel: addLabel,
    updatedExistingComment: Boolean(existing),
  };
}

module.exports = {
  MARKER,
  parseIssueForm,
  evaluateTriage,
  renderComment,
  runTriage,
};
