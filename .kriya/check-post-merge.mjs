import { spawnSync } from "node:child_process";

function git(args) {
  // An older Git must reject the global flag before dispatching any object read.
  const result = spawnSync("git", ["--no-pager", "--no-lazy-fetch", ...args], {
    encoding: "utf8",
    maxBuffer: 8 * 1024 * 1024,
    env: { ...process.env, GIT_NO_REPLACE_OBJECTS: "1" },
  });
  if (result.status !== 0) {
    // Git errors may contain local paths or untrusted text.
    if (result.status === 129 || result.error?.code === "ENOENT") {
      throw new Error("Requires Git 2.45 or newer on PATH with support for --no-lazy-fetch; no unguarded retry.");
    }
    throw new Error(`Git ${args[0]} failed; verify the pins, local history and repository.`);
  }
  return result.stdout;
}

function check([base, merged, ...extra]) {
  const isPin = pin => pin?.length === 40 && /^[a-f0-9]+$/.test(pin);
  if (!isPin(base) || !isPin(merged) || extra.length || base === merged) {
    throw new Error("Usage: node .kriya/check-post-merge.mjs <full-base-sha> <full-merged-sha> (distinct commit SHAs)");
  }
  for (const pin of [base, merged]) {
    if (git(["cat-file", "-t", pin]).trim() !== "commit") {
      throw new Error("Both pins must identify commit objects.");
    }
  }
  if (git(["merge-base", base, merged]).trim() !== base) {
    throw new Error("The base must be an ancestor of the merged revision.");
  }

  const fields = git([
    "diff-tree", "-r", "--no-commit-id", "--name-status", "-z",
    "--no-renames", "--no-ext-diff", "--no-textconv", base, merged, "--",
  ]).split("\0");
  fields.pop(); // NUL terminator, or the empty entry for no changes.
  const changes = [];
  for (let i = 0; i < fields.length; i += 2) {
    changes.push({ status: fields[i], path: fields[i + 1] });
  }

  const isTool = path => /^\.kriya\/(?!test-)[^/]+\.mjs$/.test(path);
  const isTest = path => /^tests\/.*\.test\.js$|^\.kriya\/test-[^/]+\.mjs$/.test(path);
  const isDoc = path => path.endsWith(".md");
  const toolChanges = changes.filter(({ path }) => isTool(path));
  const findings = [];
  if (toolChanges.length) {
    const evidence = toolChanges.map(({ path }) => path);
    if (!changes.some(({ status, path }) => status !== "D" && isTest(path))) {
      findings.push({
        kind: "risk",
        concern: "A Kriya Node tool changed without an added or updated test file.",
        evidence,
        resolve: "Identify a test that covers the changed behavior at the merged pin, or propose a focused case.",
      });
    }
    if (!changes.some(({ status, path }) => status !== "D" && isDoc(path))) {
      findings.push({
        kind: "risk",
        concern: "A Kriya Node tool changed without an added or updated Markdown file.",
        evidence,
        resolve: "Check the pinned usage guidance against changed behavior; confirm it still matches or identify the wording to update.",
      });
    }
  }

  return {
    base,
    merged,
    changes,
    findings,
    summary: findings.length ? "Review the flagged risks." : "No actionable findings from the automated signals.",
    next: "Complete the manual behavior/test, documentation and decision review before reporting a clean result.",
  };
}

try {
  const report = JSON.stringify(check(process.argv.slice(2)), null, 2);
  // Keep even unusual untrusted filenames on one visible line per JSON value.
  console.log(report.replace(/[\u007f-\u009f\u2028-\u202e\u2066-\u2069]/g,
    char => `\\u${char.charCodeAt(0).toString(16).padStart(4, "0")}`));
} catch (error) {
  console.error(`Post-merge check not completed: ${error.message}`);
  process.exitCode = 1;
}
