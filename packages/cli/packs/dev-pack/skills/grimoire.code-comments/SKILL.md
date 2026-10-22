---
name: grimoire.code-comments
description: "Rules for writing, editing, and reviewing code comments in any language: a one-question test for whether a comment earns its place, what to keep (intent, contracts, constraints, non-obvious mechanisms, traps) and what to cut (narration, restated names, patch diaries), where long rationale belongs, and how to keep comments accurate as code changes. Use when adding comments, changing code that has comments, or reviewing and cleaning up comments. Triggers: code comments, commenting, doc comments, XML docs, JSDoc, docstrings, stale comment, misleading comment, comment cleanup, explain why, should I comment this."
---

# Code Comments

A comment is worth its place when it adds accurate information the nearby code does not readily show. Write for a competent maintainer — human or agent — who is new to this repository.

Accuracy beats quantity. A missing comment costs a little reading; a wrong comment actively misleads, and models follow wrong comments into wrong code.

## The test

Before writing a comment, or when judging an existing one, ask:

> What misunderstanding, needless investigation, or plausible wrong edit does this comment prevent?

No concrete answer → don't write it, or cut it.

## Keep or write

- **Why the obvious simpler approach is wrong** — the trap a future editor would walk into.
- **Security boundaries** and deliberately unsupported behavior.
- **Contracts the types don't show** — units, ownership, ordering, side effects, thread safety, nullability rules beyond the signature.
- **Non-obvious mechanisms** — an algorithm, an external API quirk, a compatibility constraint, a workaround for a known bug (link the issue).
- **History that still constrains changes** — only while it still constrains them.
- **A short summary plus a link** to the owning doc or regression test.

"Explain why, not what" is the default, not a law. A contract, or a brief *how* for a dense algorithm, can describe what the code does and still save real investigation.

## Cut or don't write

- The next statement translated into English (`// increment counter`).
- Doc comments that only expand the member name (`/// Gets the user id.`).
- "Important!" / "Don't touch" with no reason.
- Tutorials on ordinary language or framework features.
- Full copies of architecture docs or specs.
- The story of how the patch was developed — that belongs in the commit message.
- Commented-out code — version control keeps it.

## Placement

The critical warning stays beside the code it guards: someone reading only that excerpt must still see it. Extended rationale goes in the owning document, with a one- or two-line local summary and a link. Never replace an explanation with a bare link.

```csharp
// Write in OnStarting: exception handling clears headers written earlier.
// Register before FirstPartyRequestMiddleware so its short-circuit 403s
// also get headers. See docs/engineering/security-headers.md.
```

Constraint and consequence are local; the full argument lives in the doc.

## Keep comments accurate

- When you change behavior, update or delete every comment that describes it — in the same change.
- Never invent rationale. If you don't know why code is the way it is, don't guess in a comment; leave the existing one alone or ask.
- When code and comment disagree, find the intended contract before touching either. Rewriting the comment to match a bug is not a fix.
- Remove comments that were already wrong; a stale comment is worse than none.

## Enforce first, then explain

A comment is not enforcement. Where possible, make the constraint executable — types, database constraints, analyzers, assertions, tests. Then the comment's job shrinks to saying *why* the guard exists, so nobody removes it.

## Hands off

These are not explanatory prose; don't strip them during cleanup:

- License and copyright headers.
- Tooling directives — `eslint-disable`, `#pragma`, `// @ts-expect-error`, `#nullable`, `noqa`, `//go:` and similar.
- Public API documentation that consumers or generated docs rely on.

Scope cleanups to the code you are changing. Don't rewrite or mass-delete comments elsewhere unless asked, and never aim for a comment count or ratio — aim for fewer misunderstandings.
