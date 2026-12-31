"use strict";

const assert = require("node:assert/strict");
const test = require("node:test");
const { evaluateTriage, parseIssueForm } = require("./triage-help-request.js");

const parsed = parseIssueForm(`### Upstream GitHub Issue URL
https://github.com/example/tool/issues/42
### Eligibility checks
- [x] Public open-source repository with an open upstream issue
- [x] Reproducible and verifiable automatically with synthetic data
- [x] AI-assisted fixes or diagnoses with honest AI disclosure are welcome`);

function evaluate(settings) {
  return evaluateTriage({
    parsed,
    repoData: { private: false, archived: false, fork: false, allow_forking: true, ...settings },
    issueData: { state: "open" },
  });
}

test("outside helpers do not need push access to an upstream open to PRs", () => {
  const result = evaluate({
    has_pull_requests: true,
    pull_request_creation_policy: "all",
    permissions: { push: false },
  });
  assert.equal(result.ready, true);
});

for (const [reason, settings] of [
  ["collaborators only", { has_pull_requests: true, pull_request_creation_policy: "collaborators_only" }],
  ["PRs disabled", { has_pull_requests: false, pull_request_creation_policy: "all" }],
  ["missing feature flag", { pull_request_creation_policy: "all" }],
  ["missing policy", { has_pull_requests: true }],
  ["unknown policy", { has_pull_requests: true, pull_request_creation_policy: "future_policy" }],
]) {
  test(`a public, forkable repository is not enough: ${reason}`, () => {
    const result = evaluate(settings);
    assert.equal(result.ready, false);
    assert.ok(result.blockers.some((message) => /pull request/i.test(message)));
  });
}
