#!/usr/bin/env node
// Regenerates one package's CHANGELOG.md with git-cliff (config: cliff.toml).
//
// Usage (via the root scripts, so git-cliff is on PATH):
//   pnpm changelog:cli                       # rebuild from tags
//   pnpm changelog:cli --tag cli/v0.38.0     # label unreleased commits as the next version
//   pnpm changelog:cli --latest --strip all --output notes.md   # one release's notes (CI)
//
// Why not plain `git-cliff --include-path`: it drops any release tag that sits
// on a commit outside the package folder, and that release's changes get
// pinned to the next version. Here one release commit often tags both
// packages, so that happens a lot. Instead, git-cliff sees the full history
// (tags stay intact) and we skip each commit that never touched the package.
import { execFileSync } from 'node:child_process';

const packages = {
  cli: {
    paths: ['packages/cli'],
    tagPattern: '^cli/v',
    output: 'packages/cli/CHANGELOG.md',
  },
  router: {
    // The router was published as @grimoire-cc/skill-router before 1.1.0.
    paths: ['packages/router', 'packages/skill-router'],
    tagPattern: '^(skill-)?router/v',
    output: 'packages/router/CHANGELOG.md',
  },
};

const [name, ...gitCliffArgs] = process.argv.slice(2);
const pkg = packages[name];
if (!pkg) {
  console.error(`Usage: changelog.mjs <${Object.keys(packages).join('|')}> [git-cliff args]`);
  process.exit(1);
}

const revList = (...args) =>
  execFileSync('git', ['rev-list', 'HEAD', ...args], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
    .split('\n')
    .filter(Boolean);

const touching = new Set(revList('--full-history', '--', ...pkg.paths));
const skipArgs = revList()
  .filter((sha) => !touching.has(sha))
  .flatMap((sha) => ['--skip-commit', sha]);

// git-cliff rejects a repeated --output, so a caller's own (CI writing release
// notes elsewhere) replaces the package default instead of being appended.
const callerSetsOutput = gitCliffArgs.some((arg) => arg === '-o' || arg.startsWith('--output'));
const outputArgs = callerSetsOutput ? [] : ['--output', pkg.output];

execFileSync(
  'git-cliff',
  ['--tag-pattern', pkg.tagPattern, ...skipArgs, ...outputArgs, ...gitCliffArgs],
  { stdio: 'inherit' },
);
