---
name: grimoire.conventional-commit
description: "Generate git commits following Conventional Commits 1.0.0. Use for /conventional-commit, git commit, or when committing changes."
user-invocable: true
disable-model-invocation: false
---

# Git Commit Generator

Generate git commit messages following the [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/) specification.

## Commit Message Format

```plain
<type>[optional scope]: <subject>

[optional description paragraph]

[optional bullet points]

[optional footer(s)]
```

**Default to a subject line only.** Add a description paragraph or bullets only when they carry something the subject and diff don't already make obvious. Most commits need just the subject — reach for a body, don't default to one.

### Subject (mandatory)

One sentence. Lowercase, no period, ≤72 chars. The type decides the framing:

| Type | Framing | Example |
| ------ | --------- | --------- |
| `fix` | Problem, declarative: the symptom the fix removes | `fix(auth): users locked out after password reset` |
| everything else | Value, imperative: what the change adds or does | `feat(api): add date-range filter to results query` |

**Why the split:** changelog tools (git-cliff, release-please, semantic-release) print the subject word for word under a section heading. "Fixed: users locked out after password reset" reads right. "Added: no way to filter by date range" reads as if the gap was added.

Either way, lead with the outcome a user sees, not the technical mechanism:

- Prefer: `fix(auth): users locked out after password reset`
- Avoid: `fix(auth): fix token expiry logic in resetPassword`

### Description paragraph (optional)

Up to 3 sentences, plain prose. Answers the question the subject leaves open: for a `fix`, what value the fix adds; for other types, what problem prompted the change.

Include only when there's a clear, non-obvious answer. Omit otherwise. Does not restate the subject.

### Bullet points (optional)

Technical details and implementation notes — explain **why** each change was made (the reasoning behind the decision, not the mechanism). Use when the change is non-trivial and benefits from a breakdown. One point per logical change, lowercase, concise.

## Types

| Type | Description |
| ------ | ------------- |
| `feat` | New feature (correlates with MINOR in SemVer) |
| `fix` | Bug fix (correlates with PATCH in SemVer) |
| `docs` | Documentation only changes |
| `style` | Code style (formatting, semicolons, etc.) - no logic change |
| `refactor` | Code change that neither fixes a bug nor adds a feature |
| `perf` | Performance improvement |
| `test` | Adding or correcting tests |
| `build` | Build system or external dependencies |
| `ci` | CI configuration files and scripts |
| `chore` | Other changes that don't modify src or test files |

## Breaking Changes

For breaking changes, either:

- Add `!` before the colon in the header: `feat(api)!: subject`
- Add `BREAKING CHANGE:` footer in body

Breaking changes correlate with MAJOR in SemVer.

## Workflow

When user invokes /commit:

1. **Check staged changes**:

   ```bash
   git status
   git diff --cached
   ```

2. **Analyze changes** and determine:
   - Filter out trivial changes (see below)
   - Primary type (feat, fix, docs, etc.)
   - Subject framed for that type: the symptom for `fix`, the added value for everything else
   - Scope if applicable (component, module, or file area)
   - Whether description paragraph or bullet points add value

3. **Generate commit** using HEREDOC for proper formatting:

   ```bash
   git commit -m "$(cat <<'EOF'
   type(scope): subject

   Optional description paragraph.

   - optional bullet
   - optional bullet
   EOF
   )"
   ```

4. **Verify** the commit was created:

   ```bash
   git log -1
   ```

If no staged changes exist, do not commit. Tell the user there is nothing staged and show the relevant `git status` summary. Do not stage files unless the user explicitly asks.

## Filtering Trivial Changes

Ignore changes that don't affect functionality or user experience:

- Whitespace adjustments (indentation, line breaks, trailing newlines)
- Code formatting/style changes (line wrapping, bracket positioning)
- Comment formatting
- Import reordering without additions/removals

Only document changes with semantic meaning or technical impact. For pure formatting commits, use simple descriptions like "format code" or "apply linting fixes".

## Rules

- Subject framing follows the type: `fix` names the problem, declaratively ("users locked out after reset"); every other type names the value, imperatively ("add feature" not "added feature" or "no way to do X")
- Subject must be lowercase
- Write the subject to read as a changelog line under its type's heading (Fixed, Added, Changed, ...)
- No period at end of subject
- Keep subject under 72 characters
- Scope is optional but recommended for larger codebases
- Description paragraph: only include when there's a clear, non-obvious answer to the question the subject leaves open
- Bullet points: technical details / implementation notes that explain why each change was made, one point per logical change
- Default to subject-only; add a body only when it earns its place
- Be concise — avoid redundant or verbose language
- **Never** use `--no-verify` unless explicitly requested
- **Never** amend commits that have been pushed to remote
- **Never** include Co-Authored-By footers in commit messages

## Examples

**Subject only (simple change):**

```plain
docs: add missing setup step to README
```

**Fix — problem-framed subject + full 3-part body:**

```plain
fix(auth): users locked out after password reset

Reset tokens were invalidated immediately on generation,
so the confirmation email always arrived with an expired link.

- token expiry moved to first use — creation-time expiry killed links before delivery
- integration test added because unit mocks couldn't reproduce the timing window
```

**Feature — value-framed subject, the problem goes in the body:**

```plain
feat(api): add date-range filter to enrichment results query

There was no way to query results by date range.

- date filtering was the top support request from enterprise customers
- ISO 8601 chosen for consistency with existing timestamp fields
```

**Subject + description (no bullets needed):**

```plain
fix(validation): form submission silently drops rows with empty dates

Previously empty dates caused a NullReferenceException that was swallowed.
Now validates and rejects rows with empty required fields with a clear error.
```

**Breaking change:**

```plain
feat(api)!: wrap enrichment responses in a JSON envelope with errors

Clients couldn't tell enrichment errors from empty results.

BREAKING CHANGE: Response now returns JSON wrapper with metadata
instead of raw CSV. Clients must update parsing logic.
```

**Multiple changes (pick primary):**
When changes span multiple types, use the most significant one and mention others in body.
