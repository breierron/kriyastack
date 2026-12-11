import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const roles = ["Dharma", "Karma", "Lekha", "Raksha", "Sutra", "Vidya"];
const displayNames = new Map([["Sutra", "Sūtra"], ["Vidya", "Vidyā"]]);
const sha = /^[0-9a-f]{40}$/;
const repository = /^[\w-]+\/[\w.-]+$/;
const number = /^[1-9]\d*$/;
const scopeName = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const blocking = "CHANGES REQUIRED";

const query = `query($owner: String!, $repo: String!, $number: Int!, $endCursor: String) {
  repository(owner: $owner, name: $repo) {
    pullRequest(number: $number) {
      url headRefOid
      comments(first: 100, after: $endCursor) {
        nodes { url body author { login } createdAt lastEditedAt isMinimized }
        pageInfo { hasNextPage endCursor }
      }
    }
  }
}`;

function samePrLink(link, prUrl) {
  if (typeof link !== "string") return false;
  const [base, fragment, extra] = link.split("#");
  return extra === undefined && base.toLowerCase() === prUrl.toLowerCase() &&
    /^issuecomment-[1-9]\d*$/.test(fragment ?? "");
}

function parseRecord(comment, { head, prUrl, role, scope }) {
  if (comment.author?.login?.toLowerCase() !== "breierron") return null;
  const lines = comment.body.replaceAll("\r\n", "\n").split("\n");
  while (lines[0] === "") lines.shift();
  const image = /^ {0,3}<img src="([^"]+)"[^<>]*>$/.exec(lines[0]);
  if (image) {
    lines.shift();
    while (lines[0] === "") lines.shift();
  }

  const [byline, scopeLine, commitLine, verdictLine, actionLine, ...tail] = lines;
  const displayName = displayNames.get(role);
  const bylines = (displayName ? [role, displayName] : [role]).map(name => `**${name}** — PR review`);
  if (!bylines.some(prefix => byline?.startsWith(prefix))) return null;
  // An edit may have changed the scope or commit used to decide applicability.
  if (comment.lastEditedAt !== null) return { unclear: true };
  const recordedScope = /^Scope: (.+)$/.exec(scopeLine)?.[1];
  const commit = /^Commit: (.+)$/.exec(commitLine)?.[1];
  if ((scopeName.test(recordedScope ?? "") && recordedScope !== scope) ||
      (sha.test(commit ?? "") && commit !== head)) return null;

  const verdict = /^Verdict: (.+)$/.exec(verdictLine)?.[1];
  const favorable = role === "Dharma"
    ? ["APPROVE", "APPROVE WITH NON-BLOCKING COMMENTS"]
    : ["NO BLOCKING FINDINGS"];
  const action = /^Next action: (\S.*)$/.exec(actionLine)?.[1]?.trim();
  const resolves = tail[0]?.startsWith("Resolves: ")
    ? tail.shift().slice("Resolves: ".length).split(" ").map(link => link.toLowerCase())
    : [];
  const time = Date.parse(comment.createdAt);
  const root = "https://raw.githubusercontent.com/breierron/kriyastack/main/assets";
  const roleId = role.toLowerCase();
  const imageMatches = !image || image[1] === `${root}/headers/${roleId}-github-dark.svg` ||
    image[1] === `${root}/avatars/${roleId}.png`;
  if (!bylines.includes(byline) || recordedScope !== scope || commit !== head ||
      (verdict !== blocking && !favorable.includes(verdict)) ||
      (verdict === blocking ? !action || action === "None" || resolves.length : action !== "None") ||
      !resolves.every(link => samePrLink(link, prUrl)) ||
      (tail.length && tail[0] !== "") || !Number.isFinite(time) ||
      !imageMatches || comment.isMinimized !== false) {
    return { unclear: true };
  }
  return { url: comment.url.toLowerCase(), time, verdict, resolves };
}

// The only inputs here are a paginated GitHub response and the expected record
// identity. Comment text is parsed as data, never run, followed, or printed.
export function verifyReview(pages, { repo, pr, role, scope, link }) {
  const prUrl = `https://github.com/${repo}/pull/${pr}`;
  if (!samePrLink(link, prUrl)) return "provide a regular comment link on this PR";
  if (!Array.isArray(pages) || !pages.length) return "GitHub PR data unavailable";
  const records = [];
  const seen = new Set();
  let head;
  for (const [index, page] of pages.entries()) {
    const pull = page?.data?.repository?.pullRequest;
    if (page?.errors || typeof pull?.url !== "string" ||
        pull.url.toLowerCase() !== prUrl.toLowerCase() || !sha.test(pull.headRefOid) ||
        !Array.isArray(pull.comments?.nodes) ||
        pull.comments.pageInfo?.hasNextPage !== (index < pages.length - 1)) {
      return "GitHub PR data unavailable or incomplete";
    }
    if (head && head !== pull.headRefOid) return "PR head changed during verification";
    head = pull.headRefOid;
    for (const comment of pull.comments.nodes) {
      if (!samePrLink(comment?.url, prUrl) || typeof comment.body !== "string" ||
          seen.has(comment.url.toLowerCase())) return "GitHub comment data incomplete or inconsistent";
      seen.add(comment.url.toLowerCase());
      const record = parseRecord(comment, { head, prUrl, role, scope });
      if (record?.unclear) return "an applicable review record is unclear; ask the reviewer to re-review";
      if (record) records.push(record);
    }
  }

  records.sort((a, b) => a.time - b.time);
  const latest = records.at(-1);
  if (!records.some(record => record.url === link.toLowerCase())) {
    return "linked comment is not a current review for the required role and scope";
  }
  if (records.some((record, index) => index > 0 && record.time === records[index - 1].time)) {
    return "order of applicable review records is unclear";
  }
  const pending = new Set();
  for (const record of records) {
    if (record.verdict === blocking) {
      pending.add(record.url);
    } else if (record.resolves.length) {
      for (const resolved of record.resolves) {
        if (!pending.delete(resolved)) return "review resolution is unclear";
      }
    }
  }
  if (pending.size) return "changes requested on the current head remain unresolved";
  if (latest.url !== link.toLowerCase()) return "link is not the latest applicable review";
  return { head, link: latest.url, verdict: latest.verdict };
}

function main([repo, pr, role, scope, link, ...extra]) {
  if (extra.length || !repo || !repository.test(repo) || !pr || !number.test(pr) ||
      !roles.includes(role) || !scope || !scopeName.test(scope)) {
    console.error("review not verified: usage: node .kriya/verify-pr-review.mjs OWNER/REPO PR ROLE SCOPE COMMENT_URL");
    return 1;
  }
  const [owner, name] = repo.split("/");
  if (!samePrLink(link, `https://github.com/${repo}/pull/${pr}`)) {
    console.error("review not verified: provide a regular comment link on this PR");
    return 1;
  }
  let result;
  try {
    const output = execFileSync("gh", ["api", "graphql", "--hostname", "github.com",
      "--paginate", "--slurp", "-f", `query=${query}`, "-f", `owner=${owner}`,
      "-f", `repo=${name}`, "-F", `number=${pr}`], {
      encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 8 * 1024 * 1024, timeout: 60_000,
    });
    result = verifyReview(JSON.parse(output), { repo, pr, role, scope, link });
  } catch {
    result = "could not read the live PR via authenticated gh";
  }
  if (typeof result === "string") {
    console.error(`review not verified: ${result}`);
    return 1;
  }
  console.log(`review verified: ${role} / ${scope} / ${result.verdict} / ${result.head} / ${result.link}`);
  return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
