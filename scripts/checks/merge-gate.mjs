// Decides whether a Claude PR merges on its own, and writes the comment that
// reports it. A PR merges only when it is an open, non-draft PR from a
// same-repo claude/* branch, the finished run tested its current head, every
// check on that head is green (CI `verify` and Cherry's `report` among them),
// and it has no `needs-eyes` or `needs-human` label.
//
// CI: node scripts/checks/merge-gate.mjs <pr.json> [verify.log], with HEAD_SHA
// set to the commit the finished run tested. pr.json is
// `gh pr view --json number,url,state,isDraft,headRefName,headRefOid,isCrossRepository,labels,statusCheckRollup`.
// Exit 0: merge, the report is on stdout. Exit 2: do not merge, the reason is on stdout.
import { existsSync, readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const REQUIRED = ["verify", "report"];
const HOLD_LABELS = ["needs-eyes", "needs-human"];
const GREEN = new Set(["SUCCESS", "NEUTRAL", "SKIPPED"]);

// A check name can repeat on one commit (PR Policy runs on each label event,
// a rerun adds an attempt); only the latest run of each counts.
function latestChecks(rollup = []) {
  const byKey = new Map();
  for (const c of rollup) {
    const key = c.__typename === "StatusContext" ? `status/${c.context}` : `${c.workflowName ?? ""}/${c.name}`;
    const prev = byKey.get(key);
    if (!prev || (c.startedAt ?? "") >= (prev.startedAt ?? "")) byKey.set(key, c);
  }
  return [...byKey.values()].map((c) =>
    c.__typename === "StatusContext"
      ? { name: c.context, green: c.state === "SUCCESS", done: c.state !== "PENDING" && c.state !== "EXPECTED", url: c.targetUrl }
      : {
          name: c.name,
          label: c.workflowName ? `${c.workflowName} / ${c.name}` : c.name,
          green: GREEN.has(c.conclusion),
          done: c.status === "COMPLETED",
          url: c.detailsUrl,
        },
  );
}

export function decide(pr, headSha) {
  const labels = (pr.labels ?? []).map((l) => l.name);
  const checks = latestChecks(pr.statusCheckRollup);
  const hold = HOLD_LABELS.find((l) => labels.includes(l));
  const pending = checks.filter((c) => !c.done).map((c) => c.name);
  const red = checks.filter((c) => c.done && !c.green).map((c) => c.name);
  const missing = REQUIRED.filter((name) => !checks.some((c) => c.name === name));

  let reason = null;
  if (pr.state !== "OPEN" || pr.isDraft) reason = "el PR no está abierto o es un borrador";
  else if (!pr.headRefName?.startsWith("claude/") || pr.isCrossRepository) reason = "no es un PR de Claude de este repo";
  else if (pr.headRefOid !== headSha) reason = `el PR tiene un commit más nuevo que ${headSha.slice(0, 7)}; decide su propia corrida`;
  else if (hold) reason = `tiene el label ${hold}: lo revisa una persona`;
  else if (red.length) reason = `hay checks en rojo: ${red.join(", ")}`;
  else if (pending.length) reason = `faltan checks por terminar: ${pending.join(", ")}`;
  else if (missing.length) reason = `todavía no aparecen los checks: ${missing.join(", ")}`;

  return { merge: reason === null, reason, checks };
}

// verify.log is the CI `verify` job log: npm prints "> pkg@x test:..." before
// each suite and node --test ends each with "ℹ tests N / ℹ pass N / ℹ fail N".
export function summarizeTests(log = "") {
  const suites = [];
  let current = null;
  for (const line of log.split("\n")) {
    const script = line.match(/> \S+@\S+ (test:[\w-]+)/);
    if (script) current = { name: script[1] };
    const count = line.match(/ℹ (tests|pass|fail) (\d+)/);
    if (count && current) {
      current[count[1]] = Number(count[2]);
      if (count[1] === "fail") suites.push(current), (current = null);
    }
  }
  return suites;
}

export function report(pr, checks, suites) {
  const lines = [
    "<!-- claude-automerge -->",
    `**Mergeado automáticamente.** Todos los checks de \`${pr.headRefOid.slice(0, 7)}\` pasaron y Cherry no pidió revisión humana.`,
    "",
  ];
  if (suites.length) {
    lines.push("**Pruebas (`npm run verify`):**", "", "| Suite | Tests | Pasan | Fallan |", "|---|---|---|---|");
    for (const s of suites) lines.push(`| \`${s.name}\` | ${s.tests ?? "?"} | ${s.pass ?? "?"} | ${s.fail ?? "?"} |`);
    lines.push("");
  }
  lines.push("**Checks:**", "");
  for (const c of checks) {
    const label = c.label ?? c.name;
    lines.push(`- ✅ ${c.url ? `[${label}](${c.url})` : label}`);
  }
  return lines.join("\n") + "\n";
}

function main() {
  const [prPath, logPath] = process.argv.slice(2);
  const pr = JSON.parse(readFileSync(prPath, "utf8"));
  const { merge, reason, checks } = decide(pr, process.env.HEAD_SHA ?? "");
  if (!merge) {
    console.log(`No se mergea el PR #${pr.number}: ${reason}.`);
    process.exit(2);
  }
  const log = logPath && existsSync(logPath) ? readFileSync(logPath, "utf8") : "";
  process.stdout.write(report(pr, checks, summarizeTests(log)));
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) main();
