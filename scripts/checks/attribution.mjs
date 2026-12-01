// Fails a PR whose body or commit messages carry AI attribution: the
// "Generated with ..." footer or a Co-Authored-By trailer naming an AI tool.
// Human co-authors stay allowed.
//
// CI: PR_BODY, BASE_SHA and HEAD_SHA come from the pull_request event.
// Local: node scripts/checks/attribution.mjs (checks origin/main..HEAD).
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const AI_NAMES = "claude|anthropic|copilot|chatgpt|openai|codex|cursor|gemini|\\[bot\\]";
const PATTERNS = [
  /generated (with|by) .{0,3}(claude|chatgpt|copilot|cursor|codex|gemini|an? ai)/i,
  /🤖/u,
  new RegExp(`^\\s*co-authored-by:.*(${AI_NAMES})`, "im"),
];

export function findAttribution(text = "") {
  return text
    .split("\n")
    .filter((line) => PATTERNS.some((re) => re.test(line)))
    .map((line) => line.trim());
}

function main() {
  const range = `${process.env.BASE_SHA || "origin/main"}..${process.env.HEAD_SHA || "HEAD"}`;
  const commits = execFileSync("git", ["log", "--format=%H%n%B%n--end--", range], { encoding: "utf8" });
  const problems = [];
  for (const line of findAttribution(process.env.PR_BODY)) problems.push(`PR body: ${line}`);
  for (const block of commits.split("--end--")) {
    const [sha, ...message] = block.trim().split("\n");
    for (const line of findAttribution(message.join("\n"))) problems.push(`commit ${sha.slice(0, 7)}: ${line}`);
  }
  if (problems.length) {
    console.error("AI attribution found. Remove it (edit the PR body; reword or amend the commit):");
    for (const p of problems) console.error(`- ${p}`);
    process.exit(1);
  }
  console.log("No AI attribution in the PR body or commits.");
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) main();
