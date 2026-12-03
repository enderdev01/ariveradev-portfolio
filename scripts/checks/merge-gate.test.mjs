import { test } from "node:test";
import assert from "node:assert/strict";
import { decide, report, summarizeTests } from "./merge-gate.mjs";

const SHA = "f5dfc0b1234567890";
const run = (workflowName, name, conclusion = "SUCCESS", extra = {}) => ({
  __typename: "CheckRun",
  workflowName,
  name,
  status: "COMPLETED",
  conclusion,
  startedAt: "2026-12-03T02:56:10Z",
  detailsUrl: `https://github.com/o/r/actions/runs/1/job/${name.length}`,
  ...extra,
});
const greenPr = (overrides = {}) => ({
  number: 105,
  state: "OPEN",
  isDraft: false,
  headRefName: "claude/issue-102",
  headRefOid: SHA,
  isCrossRepository: false,
  labels: [{ name: "type:feature" }],
  statusCheckRollup: [
    run("CI", "verify"),
    run("Cherry", "inspect"),
    run("Cherry", "report"),
    run("PR Policy", "Enforce issue-first policy"),
    { __typename: "StatusContext", context: "Vercel", state: "SUCCESS", startedAt: "2026-12-03T02:56:24Z" },
  ],
  ...overrides,
});

test("merges a green Claude PR with no hold label", () => {
  assert.deepEqual([decide(greenPr(), SHA).merge, decide(greenPr(), SHA).reason], [true, null]);
});

test("needs-eyes and needs-human hold the merge", () => {
  for (const name of ["needs-eyes", "needs-human"]) {
    const d = decide(greenPr({ labels: [{ name }] }), SHA);
    assert.equal(d.merge, false);
    assert.match(d.reason, new RegExp(name));
  }
});

test("a red, pending or missing check holds the merge", () => {
  const red = greenPr();
  red.statusCheckRollup[0] = run("CI", "verify", "FAILURE");
  assert.match(decide(red, SHA).reason, /rojo: verify/);

  const pending = greenPr();
  pending.statusCheckRollup[2] = run("Cherry", "report", null, { status: "IN_PROGRESS" });
  assert.match(decide(pending, SHA).reason, /terminar: report/);

  // CI can finish before Cherry has created its check: never merge without it.
  const missing = greenPr();
  missing.statusCheckRollup = missing.statusCheckRollup.filter((c) => c.workflowName !== "Cherry");
  assert.match(decide(missing, SHA).reason, /aparecen los checks: report/);

  const vercel = greenPr();
  vercel.statusCheckRollup[4] = { __typename: "StatusContext", context: "Vercel", state: "FAILURE" };
  assert.match(decide(vercel, SHA).reason, /rojo: Vercel/);
});

test("only the latest run of a repeated check counts", () => {
  const pr = greenPr();
  pr.statusCheckRollup.push(
    run("PR Policy", "Enforce issue-first policy", "FAILURE", { startedAt: "2026-12-03T02:50:00Z" }),
  );
  assert.equal(decide(pr, SHA).merge, true);
  pr.statusCheckRollup.push(
    run("PR Policy", "Enforce issue-first policy", "FAILURE", { startedAt: "2026-12-03T03:10:00Z" }),
  );
  assert.equal(decide(pr, SHA).merge, false);
});

test("never merges a non-Claude, fork, draft, closed or outdated PR", () => {
  assert.equal(decide(greenPr({ headRefName: "feat/x" }), SHA).merge, false);
  assert.equal(decide(greenPr({ isCrossRepository: true }), SHA).merge, false);
  assert.equal(decide(greenPr({ isDraft: true }), SHA).merge, false);
  assert.equal(decide(greenPr({ state: "MERGED" }), SHA).merge, false);
  assert.match(decide(greenPr(), "0000000old").reason, /commit más nuevo/);
});

test("summarizes each npm test suite from the verify log", () => {
  const log = [
    "verify\tVerify\t2026-12-03T02:57:01Z > ariveradev-portfolio@0.1.0 test:portfolio",
    "verify\tVerify\t2026-12-03T02:57:02Z ℹ tests 173",
    "verify\tVerify\t2026-12-03T02:57:02Z ℹ pass 173",
    "verify\tVerify\t2026-12-03T02:57:02Z ℹ fail 0",
    "verify\tVerify\t2026-12-03T02:57:03Z > ariveradev-portfolio@0.1.0 test:smoke",
    "verify\tVerify\t2026-12-03T02:57:09Z \u001b[34mℹ tests 11\u001b[39m",
    "verify\tVerify\t2026-12-03T02:57:09Z ℹ pass 11",
    "verify\tVerify\t2026-12-03T02:57:09Z ℹ fail 0",
  ].join("\n");
  assert.deepEqual(summarizeTests(log), [
    { name: "test:portfolio", tests: 173, pass: 173, fail: 0 },
    { name: "test:smoke", tests: 11, pass: 11, fail: 0 },
  ]);
});

test("the report lists the suites and every check in Spanish", () => {
  const pr = greenPr();
  const { checks } = decide(pr, SHA);
  const body = report(pr, checks, [{ name: "test:smoke", tests: 11, pass: 11, fail: 0 }]);
  assert.match(body, /^<!-- claude-automerge -->/);
  assert.match(body, /Mergeado automáticamente/);
  assert.match(body, /\| `test:smoke` \| 11 \| 11 \| 0 \|/);
  assert.match(body, /\[Cherry \/ report\]\(/);
  assert.match(body, /✅ Vercel/);
});
