// Fails a PR that changes how the project is verified or run (package.json
// scripts, lint/build/test config, workflows, the dev server launch config)
// without updating `## Verify` or `## See it` in CLAUDE.md. When no update is
// needed, the PR body says why on a line: "CLAUDE.md: sin cambios, <motivo>"
// (or the older English form "CLAUDE.md: no change needed, <reason>").
//
// CI: PR_BODY, BASE_SHA and HEAD_SHA come from the pull_request event.
// Local: node scripts/checks/claude-md-drift.mjs (compares origin/main...HEAD).
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const RUN_CONFIG = [
  /^\.github\/workflows\//,
  /^\.eslintrc/,
  /^next\.config\./,
  /^playwright\.config\./,
  /^\.claude\/launch\.json$/,
  /^\.nvmrc$/,
];
const WAIVER = /^CLAUDE\.md: (no change needed|sin cambios),\s*\S.{5,}/im;

export function section(markdown = "", heading) {
  const lines = markdown.split("\n");
  const start = lines.findIndex((l) => l.trim() === `## ${heading}`);
  if (start === -1) return "";
  const end = lines.findIndex((l, i) => i > start && l.startsWith("## "));
  return lines.slice(start + 1, end === -1 ? undefined : end).join("\n").trim();
}

function scripts(packageJson) {
  try {
    return JSON.stringify(JSON.parse(packageJson).scripts ?? {});
  } catch {
    return null;
  }
}

export function findDrift({ changedFiles, basePackageJson, headPackageJson, baseClaudeMd, headClaudeMd, prBody }) {
  const triggers = changedFiles.filter((f) => RUN_CONFIG.some((re) => re.test(f)));
  if (changedFiles.includes("package.json") && scripts(basePackageJson) !== scripts(headPackageJson)) {
    triggers.push("package.json scripts");
  }
  const docsUpdated = ["Verify", "See it"].some((h) => section(baseClaudeMd, h) !== section(headClaudeMd, h));
  const waived = WAIVER.test(prBody ?? "");
  return { triggers, ok: triggers.length === 0 || docsUpdated || waived };
}

function git(...args) {
  return execFileSync("git", args, { encoding: "utf8" });
}

function show(rev, path) {
  try {
    return git("show", `${rev}:${path}`);
  } catch {
    return "";
  }
}

function main() {
  const base = process.env.BASE_SHA || "origin/main";
  const head = process.env.HEAD_SHA || "HEAD";
  const changedFiles = git("diff", "--name-only", `${base}...${head}`).split("\n").filter(Boolean);
  const { triggers, ok } = findDrift({
    changedFiles,
    basePackageJson: show(base, "package.json"),
    headPackageJson: show(head, "package.json"),
    baseClaudeMd: show(base, "CLAUDE.md"),
    headClaudeMd: show(head, "CLAUDE.md"),
    prBody: process.env.PR_BODY,
  });
  if (!ok) {
    console.error(`Este PR cambia cómo se verifica o se ejecuta el proyecto: ${triggers.join(", ")}.`);
    console.error("Actualiza `## Verify` o `## See it` en CLAUDE.md, o agrega una línea al cuerpo del PR:");
    console.error('"CLAUDE.md: sin cambios, <motivo>".');
    process.exit(1);
  }
  console.log(
    triggers.length
      ? `Cambió la configuración de ejecución (${triggers.join(", ")}); CLAUDE.md está al día.`
      : "No cambió la configuración de ejecución.",
  );
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) main();
