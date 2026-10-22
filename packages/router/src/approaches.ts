/**
 * Enforced approaches: binding directives attached to agents in
 * `.claude/grimoire.json` (`router.agents.<name>.approaches`). The router
 * injects a mandate at SubagentStart. At SubagentStop it bounces an editing
 * run back exactly once when a bound skill was never invoked or an approach
 * asks for a final review of the edited files.
 */

import type { ApproachEntry } from './types.js';
import { parseApproachEntry } from './manifest.js';
import { loadGrimoireConfig } from './grimoire-config.js';
import { extractActivatedSkills, extractEditedFiles, transcriptHasEdits } from './archive.js';

/** Edited files listed in the review feedback; the rest are counted. */
const MAX_LISTED_FILES = 30;

/**
 * Marks bounce feedback in the transcript; its presence caps the adherence
 * check at one bounce per run (stateless loop protection). Must never appear
 * in the mandate text, or the check would self-disable on every run.
 */
export const APPROACH_CHECK_MARKER = '[grimoire:approach-check]';

/**
 * Reads the enforced approaches configured for an agent. Fail-soft: returns
 * `[]` on missing config, missing router/agents keys, unknown agent, or
 * malformed entries — hooks must never throw over configuration.
 */
export function loadAgentApproaches(configDir: string, agentType: string): ApproachEntry[] {
  try {
    const raw = loadGrimoireConfig(configDir).router?.agents?.[agentType]?.approaches;
    if (!Array.isArray(raw)) return [];
    return (raw as unknown[])
      .map(parseApproachEntry)
      .filter((a): a is ApproachEntry => a !== null);
  } catch {
    return [];
  }
}

/**
 * Builds the file-ownership notice injected at SubagentStart whenever
 * enforcement is active. Independent of approaches: an agent with none still
 * needs to know that a denied edit is a routing decision, not an obstacle.
 *
 * The tool layer already blocks shell writes to owned files; saying so up
 * front is what stops the run from burning turns probing for a way around.
 */
export function buildOwnershipNotice(): string {
  return [
    '## Grimoire: file ownership',
    '',
    'Some files in this project are owned by other specialist agents and are gated at the',
    'tool layer. If an edit is denied because a file is owned by another agent, that is a',
    'routing decision, not an obstacle to work around.',
    '',
    '- Do NOT use Bash to create, modify, move, restore, or delete a file whose edit was',
    '  denied — no `sed -i`, `python -c`, heredocs, `>` redirects, `cp`/`mv`, or `patch`.',
    '- Shell commands that write to owned files are blocked by the same hook and are',
    '  recorded as bypass attempts.',
    '- Delegate the change with the Task tool, or report back that the file is owned and',
    '  the work needs routing.',
  ].join('\n');
}

/**
 * Builds the mandate injected as SubagentStart additionalContext — the
 * agent sees it before its first prompt.
 */
export function buildApproachMandate(
  agentType: string,
  approaches: readonly ApproachEntry[],
): string {
  const blocks = approaches.map((approach, i) => {
    const lines = [`### ${i + 1}. ${approach.name}`, `Directive: ${approach.directive}`];
    if (approach.skill) {
      lines.push(
        'Required skill: As your FIRST action, before any other tool use, invoke the Skill tool',
        `with skill "${approach.skill}", then adhere to it for the rest of the run.`,
      );
    }
    return lines.join('\n');
  });

  const parts = [
    '## Grimoire: enforced approaches',
    '',
    `You are running as "${agentType}". The approaches below are binding directives for this`,
    'entire run. They are requirements, not suggestions; they govern HOW you work, while the',
    'task prompt governs WHAT you build.',
    '',
    blocks.join('\n\n'),
  ];

  if (approaches.some((a) => a.skill)) {
    parts.push(
      '',
      'Compliance is checked when you finish. A run that edited files without having invoked',
      'each required skill is returned for rework before its result is accepted.',
    );
  }

  const reviewed = approaches.filter((a) => a.review).map((a) => `"${a.name}"`);
  if (reviewed.length > 0) {
    parts.push(
      '',
      'When you finish a run that edited files, you will be asked once for a final review pass',
      `(${reviewed.join(', ')}) over the files you edited.`,
    );
  }

  return parts.join('\n');
}

/**
 * Builds the bounce feedback injected as SubagentStop additionalContext —
 * the run continues so the agent can act on it. Missing skills and review
 * requests share one message: the marker caps the run at one bounce.
 */
export function buildApproachFeedback(
  violated: readonly ApproachEntry[],
  reviews: readonly ApproachEntry[] = [],
  editedFiles: readonly string[] = [],
): string {
  const lines: string[] = [];
  const steps: string[] = [];

  if (violated.length > 0) {
    lines.push(
      `${APPROACH_CHECK_MARKER} Approach compliance check: FAILED.`,
      '',
      'This run made file edits but never invoked the skill required by its enforced approach(es):',
      ...violated.map((v) => `- Approach "${v.name}" requires the skill "${v.skill}"`),
    );
    steps.push(
      violated.length === 1
        ? `Invoke the Skill tool with skill "${violated[0]!.skill}" and read it.`
        : 'Invoke the Skill tool for each skill listed above and read them.',
      "Review every edit you made in this run against that skill's methodology.",
    );
  } else {
    lines.push(`${APPROACH_CHECK_MARKER} Approach check: final review requested.`);
  }

  if (reviews.length > 0) {
    lines.push('', 'You finished editing. Your enforced approach(es) require a final review pass:');
    for (const r of reviews) lines.push('', `### ${r.name}`, r.review!);

    const listed = editedFiles.slice(0, MAX_LISTED_FILES).map((f) => `- ${f}`);
    const rest = editedFiles.length - listed.length;
    lines.push('', 'Files edited in this run:', ...listed);
    if (rest > 0) lines.push(`- …and ${rest} more`);

    steps.push('Carry out each final review above on the files you edited.');
  }

  // The run's last message becomes its result, so the report must restate the
  // original task's outcome, not just this check.
  steps.push(
    'Fix any violations you find.',
    'Then finish with your complete final report: the results of the original task, plus ' +
      'what this check changed.',
  );

  return [
    ...lines,
    '',
    'Do ALL of the following now, before finishing:',
    ...steps.map((s, i) => `${i + 1}. ${s}`),
  ].join('\n');
}

/**
 * Result of the SubagentStop adherence check. `violated`, `reviews`, and
 * `editedFiles` are filled only when the outcome is `bounced`.
 */
export interface ApproachCheckResult {
  outcome: 'passed' | 'bounced' | 'skipped';
  violated: ApproachEntry[];
  reviews: ApproachEntry[];
  editedFiles: string[];
}

/**
 * Decides whether a finished run needs to be sent back. Decision order matters:
 *   1. nothing skill-backed or reviewed → skipped (nothing to act on)
 *   2. cancelled/error stop → skipped (don't pile onto a failed run)
 *   3. no transcript → skipped (fail open; hooks never wedge)
 *   4. marker already present → passed if every bound skill was invoked,
 *      else skipped (at most one bounce per run)
 *   5. no edits made → same passed/skipped split (read-only runs have
 *      nothing to enforce or review)
 *   6. no missing skills and no reviews → passed
 *   7. otherwise → bounced with the missing skills, reviews, and edited files
 */
export function evaluateApproachCheck(
  approaches: readonly ApproachEntry[],
  transcriptText: string | null,
  stopReason?: string,
): ApproachCheckResult {
  const result = (outcome: ApproachCheckResult['outcome']): ApproachCheckResult => ({
    outcome,
    violated: [],
    reviews: [],
    editedFiles: [],
  });

  const skillBacked = approaches.filter((a) => a.skill);
  const reviews = approaches.filter((a) => a.review);
  if (skillBacked.length === 0 && reviews.length === 0) return result('skipped');
  if (stopReason === 'cancelled' || stopReason === 'error') return result('skipped');
  if (transcriptText === null) return result('skipped');

  const activated = new Set(extractActivatedSkills(transcriptText));
  const missing = skillBacked.filter((a) => !activated.has(a.skill!));
  const settled = result(missing.length === 0 ? 'passed' : 'skipped');

  if (transcriptText.includes(APPROACH_CHECK_MARKER)) return settled;
  if (!transcriptHasEdits(transcriptText)) return settled;
  if (missing.length === 0 && reviews.length === 0) return result('passed');

  return { outcome: 'bounced', violated: missing, reviews, editedFiles: extractEditedFiles(transcriptText) };
}
