import { test } from "node:test";
import assert from "node:assert/strict";
import { findDrift, section } from "./claude-md-drift.mjs";

const md = (verify, seeIt = "npm run dev") => `# x\n\n## Verify\n${verify}\n\n## See it\n${seeIt}\n\n## Never\n- no\n`;
const pkg = (scripts) => JSON.stringify({ name: "x", scripts, dependencies: { a: "1" } });
const base = {
  changedFiles: [],
  basePackageJson: pkg({ verify: "npm run lint" }),
  headPackageJson: pkg({ verify: "npm run lint" }),
  baseClaudeMd: md("npm run verify"),
  headClaudeMd: md("npm run verify"),
  prBody: "",
};

test("section returns the text under a heading, up to the next one", () => {
  assert.equal(section(md("run it", "open it"), "Verify"), "run it");
  assert.equal(section(md("run it", "open it"), "See it"), "open it");
  assert.equal(section("no headings", "Verify"), "");
});

test("a source-only change passes", () => {
  assert.equal(findDrift({ ...base, changedFiles: ["src/components/Hero.js", "tests/smoke.test.mjs"] }).ok, true);
});

test("a workflow or lint config change without a CLAUDE.md update fails", () => {
  for (const f of [".github/workflows/ci.yml", ".eslintrc.json", "next.config.js", ".claude/launch.json"]) {
    const r = findDrift({ ...base, changedFiles: [f] });
    assert.equal(r.ok, false, f);
    assert.deepEqual(r.triggers, [f]);
  }
});

test("a package.json scripts change fails, a dependency-only change does not", () => {
  const scriptsChanged = { ...base, changedFiles: ["package.json"], headPackageJson: pkg({ verify: "npm test" }) };
  assert.equal(findDrift(scriptsChanged).ok, false);
  const depsOnly = {
    ...base,
    changedFiles: ["package.json"],
    headPackageJson: JSON.stringify({ name: "x", scripts: { verify: "npm run lint" }, dependencies: { a: "2" } }),
  };
  assert.equal(findDrift(depsOnly).ok, true);
});

test("updating Verify or See it satisfies the check, other sections do not", () => {
  const change = { ...base, changedFiles: [".github/workflows/ci.yml"] };
  assert.equal(findDrift({ ...change, headClaudeMd: md("npm run verify && npm run e2e") }).ok, true);
  assert.equal(findDrift({ ...change, headClaudeMd: md("npm run verify", "npm run dev, port 4000") }).ok, true);
  assert.equal(findDrift({ ...change, headClaudeMd: md("npm run verify") + "\n- one more never rule\n" }).ok, false);
});

test("a waiver line with a reason satisfies the check, a bare one does not", () => {
  const change = { ...base, changedFiles: [".github/workflows/ci.yml"] };
  assert.equal(findDrift({ ...change, prBody: "Summary\nCLAUDE.md: no change needed, only bumps an action version\n" }).ok, true);
  assert.equal(findDrift({ ...change, prBody: "CLAUDE.md: no change needed," }).ok, false);
  assert.equal(findDrift({ ...change, prBody: "Resumen\nCLAUDE.md: sin cambios, solo sube la versión de una action\n" }).ok, true);
  assert.equal(findDrift({ ...change, prBody: "CLAUDE.md: sin cambios," }).ok, false);
});
