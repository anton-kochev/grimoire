# Changelog

All notable changes to this package are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).
This file is generated from Conventional Commits by [git-cliff](https://git-cliff.org).

## [1.9.1] - 2026-11-27

### Fixed

- Read-only commands with a quoted | or ; were blocked as writes ([efaa1a3](https://github.com/anton-kochev/grimoire/commit/efaa1a31b3a7392d603641850fa79c406a45247d))

## [1.9.0] - 2026-10-22

### Added

- Approaches can request a final review pass over edited files ([067ad64](https://github.com/anton-kochev/grimoire/commit/067ad649bc04473f4c1094e4157eb8436e33ecad))

## [1.8.0] - 2026-08-04

### Fixed

- Block shell and notebook writes to owned files ([3267add](https://github.com/anton-kochev/grimoire/commit/3267addc1f369f77da0196f02ca735a1d7989770))

## [1.7.0] - 2026-07-17

### Added

- Enforce per-agent approaches via subagent hooks ([4620a5b](https://github.com/anton-kochev/grimoire/commit/4620a5b33e1551b288e19f3097f3c8adbd46c84f))

## [1.6.0] - 2026-07-03

### Added

- **insights:** Surface skills invoked by sub-agents in the logs ([1267320](https://github.com/anton-kochev/grimoire/commit/1267320d6bc27e72019b7ef8a387282b521be87a))

## [1.5.1] - 2026-07-02

### Added

- Stop flooding the enforcement log with allowed-edit noise ([deaccae](https://github.com/anton-kochev/grimoire/commit/deaccae3bd1c5de900546c41395a4853a04e0362))

### Fixed

- Sub-agent sessions were never archived ([1a7057a](https://github.com/anton-kochev/grimoire/commit/1a7057a07675ba0719bbf3d77f6f51d6c1e43fbe))

## [1.5.0] - 2026-07-02

### Added

- Archive sub-agent transcripts on SubagentStop ([9c84235](https://github.com/anton-kochev/grimoire/commit/9c842350fd6d15c7689f917fe52a5630c4342bc0))

### Fixed

- Parallel subagents wrongly blocked from their own files ([f737e37](https://github.com/anton-kochev/grimoire/commit/f737e37cfcfd14797e84ab17ef6700b476ed0d69))
- Built-in agents cluttered insights and router telemetry ([03a0fd7](https://github.com/anton-kochev/grimoire/commit/03a0fd75c8101eefe5ba5b8de47574a4273c95f1))

## [1.4.0] - 2026-06-08

### Breaking Changes

- Automatic skill matching no longer runs. grimoire no longer installs or runs automatic skill matching from prompts or file edits ([f1ff44c](https://github.com/anton-kochev/grimoire/commit/f1ff44c5909c0ec082288e8b2377b9d1182b484b))

### Changed

- Skill injection hooks duplicate native Claude Code support ([8b1737b](https://github.com/anton-kochev/grimoire/commit/8b1737bb3255a4331b83b6cbed535b4026e8ee2d))

### Fixed

- Grimoire.json without a config object is rejected ([046ca27](https://github.com/anton-kochev/grimoire/commit/046ca2754cea5ca10ea01b6fc5a826a08f85b024))

## [1.3.0] - 2026-03-30

### Added

- Inject paired skill context on SubagentStart ([527daf4](https://github.com/anton-kochev/grimoire/commit/527daf4fb2c71e10be1094582f610cb5ed4dd294))
- Suppress SubagentStart noise via has_paired_skill flag ([5c83a30](https://github.com/anton-kochev/grimoire/commit/5c83a30796fe35e65d0d00957a8e8a7cc515fb9a))
- Agents can't declare skill dependencies explicitly ([ea305f9](https://github.com/anton-kochev/grimoire/commit/ea305f9abf7fe68704af89bf6e93e5b71cdc78ec))
- Per-agent enforce toggle can't be managed as a global setting ([2acaa6c](https://github.com/anton-kochev/grimoire/commit/2acaa6c5ce07a64aa04ba2aadf645ba4bfb1c37a))

### Changed

- Paired-skill convention replaced by static skill injection ([6b42267](https://github.com/anton-kochev/grimoire/commit/6b42267d643cfef0a95fe9e254283a71bc9dae07))
- Merge skills-manifest.json into grimoire.json ([6cc93e4](https://github.com/anton-kochev/grimoire/commit/6cc93e4a1fdcfa17a9a8b88ab547a7ce65c0c269))

## [1.2.4] - 2026-03-02

### Fixed

- Replace matchesGlob with picomatch and add enforce allow logging ([f6bb750](https://github.com/anton-kochev/grimoire/commit/f6bb75071d54501953df5a54d6525bb3ecbff856))

## [1.2.3] - 2026-03-02

### Fixed

- Normalize Windows backslash paths for cross-platform glob matching ([9b5d6a5](https://github.com/anton-kochev/grimoire/commit/9b5d6a50a78edcf4aef502a52aeb93e2f77f08e3))

## [1.2.2] - 2026-02-27

### Fixed

- Remove stderr output from writeLog catch block ([74cec3d](https://github.com/anton-kochev/grimoire/commit/74cec3dd7e61ef5f4bec9d32820e0407bd51ba5a))

## [1.2.1] - 2026-02-27

### Fixed

- Match relative file patterns against absolute paths ([f1f114d](https://github.com/anton-kochev/grimoire/commit/f1f114d20e1b80ceccde2e81f6e054f774c3b0a4))

## [1.2.0] - 2026-02-26

### Added

- Log agent enforcement blocks ([2fc9ff1](https://github.com/anton-kochev/grimoire/commit/2fc9ff137ae2598f3d4865b2ee9552fcefc147e8))

## [1.1.3] - 2026-02-24

### Fixed

- Remove stderr output and guard unhandled rejections ([34f25be](https://github.com/anton-kochev/grimoire/commit/34f25bef057f280c0e32daa476a4d8e15cbb916a))

## [1.1.2] - 2026-02-24

### Fixed

- Use JSON deny output instead of exit 2 for enforce blocks ([d5a79eb](https://github.com/anton-kochev/grimoire/commit/d5a79ebe1a1d3ac5547df5bfe8441afb0906439b))

## [1.1.1] - 2026-02-24

### Fixed

- Write enforce block reason to stderr instead of stdout ([d380706](https://github.com/anton-kochev/grimoire/commit/d38070650b0322db7ed521961a287a323c55bc48))

## [1.1.0] - 2026-02-23

### Added

- Rename skill-router to router and add enforce-agent command ([1ece118](https://github.com/anton-kochev/grimoire/commit/1ece1186d7a1fa8cd0c5c3e2290bb500616a2239))

### Changed

- Rename grimoire: namespace separator to grimoire. ([684bc6a](https://github.com/anton-kochev/grimoire/commit/684bc6a013381b29ac3d8de211fdba735353521a))

## [1.0.4] - 2026-02-17

_Published as `@grimoire-cc/skill-router`._

### Fixed

- Inject SKILL.md body in PreToolUse hook output ([508bbfd](https://github.com/anton-kochev/grimoire/commit/508bbfd47e4dbf6b69aaa077bff66e80e0c74d00))

## [1.0.3] - 2026-02-15

_Published as `@grimoire-cc/skill-router`._

### Fixed

- Prevent false positive activation on long prompts ([ca4321f](https://github.com/anton-kochev/grimoire/commit/ca4321fd537adef97a886cde8336c0e0474bbfe9))

## [1.0.2] - 2026-02-13

_Published as `@grimoire-cc/skill-router`._

### Fixed

- Update repository URL and bump to 1.0.2 ([fd49645](https://github.com/anton-kochev/grimoire/commit/fd496457ea732a6b8060c9925d558e8408695426))

## [1.0.1] - 2026-02-13

_Published as `@grimoire-cc/skill-router`._

### Added

- Implement core prompt analysis and scoring functions ([bbcdd17](https://github.com/anton-kochev/grimoire/commit/bbcdd177ea33ed7f7887c065604fb6e89efdac65))
- Add manifest loading, input parsing, and main execution flow ([a817479](https://github.com/anton-kochev/grimoire/commit/a81747976569dfb5ad0ad5dcfa56a2a0a25d1012))
- Add agent skill injection via SubagentStart hook ([136c89d](https://github.com/anton-kochev/grimoire/commit/136c89dc93a2b9ba8cee0deec489c5bcd8944ef0))
- Add PreToolUse hook support for Edit and Write tools ([c31d677](https://github.com/anton-kochev/grimoire/commit/c31d67747d7287f77a5a9da01d3b2689e26c7cf6))
- Add stemming and fuzzy matching to keyword scoring ([aa8fd1d](https://github.com/anton-kochev/grimoire/commit/aa8fd1db17751f015f777d78234084051d26b70e))
- Migrate file_paths matching from startsWith to picomatch globs ([1105f59](https://github.com/anton-kochev/grimoire/commit/1105f59ff561eafc0bb76f045f3da5833c248018))
- Improve skill triggers and exclude keywords from PreToolUse ([155bd9f](https://github.com/anton-kochev/grimoire/commit/155bd9f89f7c83379b9da3e73e565fdd13de7f4f))
- Inject SKILL.md content in UserPromptSubmit hook output ([71929ae](https://github.com/anton-kochev/grimoire/commit/71929aec0140adbf0c2b5bf4e4829435ad77a11e))

### Changed

- Rebrand from claudify to grimoire ([6a5f9ff](https://github.com/anton-kochev/grimoire/commit/6a5f9ff1679287ac9194450dedd4a44b10deb372))

### Fixed

- Add non-null assertion for record indexing ([f82aab6](https://github.com/anton-kochev/grimoire/commit/f82aab6986fb33f19231387a38ceda3a1fefdbc6))
- Exclude tests from tsc build output ([83eebe8](https://github.com/anton-kochev/grimoire/commit/83eebe8f70ccc87525887e5c5980e5dba008ea83))
- Relax flaky performance test threshold for CI ([a6babbe](https://github.com/anton-kochev/grimoire/commit/a6babbeb9d36c587c542fa242a58f4ef9e3c1da3))
- Add bin entry point for npx invocation ([8e6b73a](https://github.com/anton-kochev/grimoire/commit/8e6b73a4433d38c1bd945d30b3b36c2d3b35a796))

[1.9.1]: https://github.com/anton-kochev/grimoire/compare/router/v1.9.0...router/v1.9.1
[1.9.0]: https://github.com/anton-kochev/grimoire/compare/router/v1.8.0...router/v1.9.0
[1.8.0]: https://github.com/anton-kochev/grimoire/compare/router/v1.7.0...router/v1.8.0
[1.7.0]: https://github.com/anton-kochev/grimoire/compare/router/v1.6.0...router/v1.7.0
[1.6.0]: https://github.com/anton-kochev/grimoire/compare/router/v1.5.1...router/v1.6.0
[1.5.1]: https://github.com/anton-kochev/grimoire/compare/router/v1.5.0...router/v1.5.1
[1.5.0]: https://github.com/anton-kochev/grimoire/compare/router/v1.4.0...router/v1.5.0
[1.4.0]: https://github.com/anton-kochev/grimoire/compare/router/v1.3.0...router/v1.4.0
[1.3.0]: https://github.com/anton-kochev/grimoire/compare/router/v1.2.4...router/v1.3.0
[1.2.4]: https://github.com/anton-kochev/grimoire/compare/router/v1.2.3...router/v1.2.4
[1.2.3]: https://github.com/anton-kochev/grimoire/compare/router/v1.2.2...router/v1.2.3
[1.2.2]: https://github.com/anton-kochev/grimoire/compare/router/v1.2.1...router/v1.2.2
[1.2.1]: https://github.com/anton-kochev/grimoire/compare/router/v1.2.0...router/v1.2.1
[1.2.0]: https://github.com/anton-kochev/grimoire/compare/router/v1.1.3...router/v1.2.0
[1.1.3]: https://github.com/anton-kochev/grimoire/compare/router/v1.1.2...router/v1.1.3
[1.1.2]: https://github.com/anton-kochev/grimoire/compare/router/v1.1.1...router/v1.1.2
[1.1.1]: https://github.com/anton-kochev/grimoire/compare/router/v1.1.0...router/v1.1.1
[1.1.0]: https://github.com/anton-kochev/grimoire/compare/skill-router/v1.0.4...router/v1.1.0
[1.0.4]: https://github.com/anton-kochev/grimoire/compare/skill-router/v1.0.3...skill-router/v1.0.4
[1.0.3]: https://github.com/anton-kochev/grimoire/compare/skill-router/v1.0.2...skill-router/v1.0.3
[1.0.2]: https://github.com/anton-kochev/grimoire/compare/skill-router/v1.0.1...skill-router/v1.0.2
[1.0.1]: https://github.com/anton-kochev/grimoire/tree/skill-router/v1.0.1

