import assert from "node:assert/strict";
import { test } from "node:test";
import { verifyReview } from "./verify-pr-review.mjs";

const repo = "breierron/kriyastack-sandbox";
const pr = "4";
const prUrl = `https://github.com/${repo}/pull/${pr}`;
const link = id => `${prUrl}#issuecomment-${id}`;
const head = "a".repeat(40);
const previous = "b".repeat(40);
const scope = "architecture-and-engineering";

function review(id, {
  role = "Dharma", reviewScope = scope, commit = head, verdict = "APPROVE",
  action = "None", resolves, second = id, login = "breierron", prefix = "",
} = {}) {
  const body = `${prefix}**${role}** — PR review
Scope: ${reviewScope}
Commit: ${commit}
Verdict: ${verdict}
Next action: ${action}${resolves ? `\nResolves: ${resolves}` : ""}

Evidence and findings.`;
  return {
    url: link(id), body, author: { login }, isMinimized: false, lastEditedAt: null,
    createdAt: `2026-12-11T00:00:${String(second).padStart(2, "0")}Z`,
  };
}

function page(nodes, headRefOid = head, hasNextPage = false) {
  return { data: { repository: { pullRequest: {
    url: prUrl, headRefOid, comments: { nodes, pageInfo: { hasNextPage } },
  } } } };
}

function check(nodes, id = 1, overrides = {}) {
  return verifyReview([page(nodes)], {
    repo, pr, role: "Dharma", scope, link: link(id), ...overrides,
  });
}

function changes(id, overrides = {}) {
  return review(id, { verdict: "CHANGES REQUIRED", action: "Karma: address the finding.", ...overrides });
}

test("accepts the linked current favorable review with normal header and CRLF", () => {
  const record = review(1, {
    prefix: '<img src="https://raw.githubusercontent.com/breierron/kriyastack/main/assets/headers/dharma-github-dark.svg" alt="Dharma">\n\n',
  });
  record.body = record.body.replaceAll("\n", "\r\n");
  assert.deepEqual(check([record]), { head, link: link(1), verdict: "APPROVE" });
});

test("accented specialist bylines preserve stable role arguments, header paths, and legacy blockers", () => {
  for (const [role, display] of [["Sutra", "Sūtra"], ["Vidya", "Vidyā"]]) {
    const options = { role, scope: "documentation" };
    const prefix = `<img src="https://raw.githubusercontent.com/breierron/kriyastack/main/assets/headers/${role.toLowerCase()}-github-dark.svg" alt="${display}">\n`;
    const record = review(2, {
      role: display, reviewScope: options.scope, verdict: "NO BLOCKING FINDINGS", prefix,
    });
    const legacy = changes(1, { role, reviewScope: options.scope });
    assert.equal(check([record], 2, options).verdict, "NO BLOCKING FINDINGS");
    assert.match(check([legacy, record], 2, options), /remain unresolved/);
    assert.match(check([record], 2, { ...options, role: "Lekha" }), /not a current review/);
  }
});

test("rejects missing evidence, missing link, or link to another PR", () => {
  assert.match(check([]), /not a current review/);
  assert.match(check([review(1)], 2), /not a current review/);
  assert.match(check([review(1)], 1, { link: undefined }), /provide a regular comment link/);
  assert.match(check([review(1)], 1, { link: link(1).replace("/pull/4", "/pull/5") }), /on this PR/);
});

test("rejects relays, quoted records, unrelated comments, and other accounts", () => {
  for (const record of [
    review(1, { prefix: "**Sutra** — relaying Dharma's verdict:\n\n" }),
    review(1, { prefix: "> " }),
    review(1, { prefix: "    " }),
    { ...review(1), body: "**Dharma** — thanks for the update." },
    review(1, { login: "someone-else" }),
  ]) {
    assert.match(check([record]), /not a current review/);
  }
});

test("rejects stale or abbreviated SHA; stale change requests don't block a new head", () => {
  assert.match(check([review(1, { commit: previous })]), /not a current review/);
  assert.match(check([review(1, { commit: head.slice(0, 7) })]), /unclear/);
  assert.equal(check([changes(2, { commit: previous }), review(1)]).head, head);
});

test("rejects a change request and a later blocking verdict on the same head", () => {
  assert.match(check([changes(1)]), /remain unresolved/);
  assert.match(check([changes(2), review(1)]), /remain unresolved/);
});

test("requires a later verdict to explicitly resolve same-head requests", () => {
  assert.match(check([changes(1), review(2)], 2), /remain unresolved/);
  assert.match(check([changes(1), review(2, { resolves: link(3) })], 2), /resolution is unclear/);
  assert.match(check([changes(1), changes(2), review(3, { resolves: link(1) })], 3), /remain unresolved/);
  const verdict = "APPROVE WITH NON-BLOCKING COMMENTS";
  assert.deepEqual(check([changes(1), review(2, { verdict, resolves: link(1) })], 2),
    { head, link: link(2), verdict });
  assert.match(check([review(1), review(2)]), /not the latest/);
});

test("rejects a specialist-only review for Dharma but accepts it for the expected specialist scope", () => {
  const record = review(1, {
    role: "Lekha", reviewScope: "documentation", verdict: "NO BLOCKING FINDINGS",
  });
  assert.match(check([record]), /not a current review/);
  assert.match(check([review(1, { reviewScope: "documentation" })]), /not a current review/);
  assert.equal(check([record], 1, { role: "Lekha", scope: "documentation" }).verdict, "NO BLOCKING FINDINGS");
});

test("fails closed on ambiguities, edits, hidden reviews, and malformed fields", () => {
  assert.match(check([review(1), changes(2, { second: 1 })]), /order .* unclear/);
  assert.match(check([review(1), { ...changes(2), isMinimized: true }]), /unclear/);
  assert.match(check([{ ...review(1), lastEditedAt: "2026-12-11T00:00:02Z" }]), /unclear/);
  assert.match(check([review(1), review(2, { verdict: "maybe" })]), /unclear/);
  assert.match(check([review(1, { action: "Update tests" })]), /unclear/);
  assert.match(check([review(1, {
    prefix: '<img src="https://raw.githubusercontent.com/breierron/kriyastack/main/assets/headers/sutra-github-dark.svg" alt="Sutra">\n',
  })]), /unclear/);
});

test("an edited change request cannot hide behind a different commit or scope", () => {
  for (const edit of [{ commit: previous }, { reviewScope: "documentation" }]) {
    const edited = { ...changes(2, edit), lastEditedAt: "2026-12-11T00:00:03Z" };
    assert.match(check([review(1), edited]), /unclear/);
    assert.match(check([review(1), edited, review(3)], 3), /unclear/);
  }
});

test("reads all pages and fails closed on an incomplete snapshot or moving head", () => {
  const options = { repo, pr, role: "Dharma", scope, link: link(1) };
  const first = page([review(1)], head, true);
  assert.match(verifyReview([first, page([changes(2)])], options), /remain unresolved/);
  assert.match(verifyReview([first], options), /incomplete/);
  assert.match(verifyReview([first, page([], previous)], options), /head changed/);
});
