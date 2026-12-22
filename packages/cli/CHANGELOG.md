# Changelog

All notable changes to this package are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).
This file is generated from Conventional Commits by [git-cliff](https://git-cliff.org).

## [0.38.0] - 2026-12-22

### Added

- **mobile-pack:** Add swift architect and coder agents ([fa53a89](https://github.com/anton-kochev/grimoire/commit/fa53a8945acc031e1e6c9e121a695f3a3d1ac070))

## [0.37.1] - 2026-12-01

### Documentation

- **dev-pack:** Value-frame non-fix subjects so changelogs read right ([44f2449](https://github.com/anton-kochev/grimoire/commit/44f2449c05eeac31a164d93681b6a8d678b4aa2e))

## [0.37.0] - 2026-10-22

### Added

- **dev-pack:** Add code-comments skill and enforced approach ([bec1a30](https://github.com/anton-kochev/grimoire/commit/bec1a30a9a6da8afac0596e93901af93ee3d0d71))
- Approaches can request a final review pass over edited files ([067ad64](https://github.com/anton-kochev/grimoire/commit/067ad649bc04473f4c1094e4157eb8436e33ecad))

## [0.36.0] - 2026-08-18

### Breaking Changes

- **packs:** Collapse coder variants into one coder per language. The ten -guided and -opinionated coder agents are removed. grimoire update has no prune path, so anyone who installed one keeps an inert file until they run grimoire remove ([f7dad1c](https://github.com/anton-kochev/grimoire/commit/f7dad1cd7c172ee5242f76d30d44bd57dcf94751))

### Documentation

- **dev-pack:** Add pinning-test guidance to the tdd skill ([90536f9](https://github.com/anton-kochev/grimoire/commit/90536f97939f6de6c7c5637a842ba6733ff3d71d))

## [0.35.1] - 2026-08-12

### Documentation

- **docs-pack:** Business-logic-docs rules force dates and examples where they add no value ([7785d57](https://github.com/anton-kochev/grimoire/commit/7785d578ba6e028e07ce81adfcae3a5afba9908a))

## [0.35.0] - 2026-08-06

### Added

- **dev-pack:** Give unit-test-writer the Skill tool ([34ef92d](https://github.com/anton-kochev/grimoire/commit/34ef92d1f5c8f6923b4fefe10d0e7f1bc7290971))

### Fixed

- Stale enforce matcher lets shell writes bypass ownership ([1ee11e5](https://github.com/anton-kochev/grimoire/commit/1ee11e5b5b9cdc123a34a7c04ce2664093bea89b))

## [0.34.0] - 2026-08-04

### Fixed

- Block shell and notebook writes to owned files ([3267add](https://github.com/anton-kochev/grimoire/commit/3267addc1f369f77da0196f02ca735a1d7989770))

## [0.33.0] - 2026-07-21

### Added

- **frontend-pack:** Add framework-agnostic frontend-architect agent ([754e496](https://github.com/anton-kochev/grimoire/commit/754e496ef8a99996affaca52dc3be49deac59123))

### Fixed

- **dotnet-pack:** Architect plans drifted into implementation code ([88b270b](https://github.com/anton-kochev/grimoire/commit/88b270b0a17c51963c4e601e6af2e2194b82d5e4))
- **rust-pack:** Architect output lacked altitude bounds ([6665ef4](https://github.com/anton-kochev/grimoire/commit/6665ef4180738ac6b64a9665831eb3df7f110fad))

## [0.32.0] - 2026-07-17

### Added

- Agent-approaches command with predefined catalog ([387679e](https://github.com/anton-kochev/grimoire/commit/387679e0edb9658ea09729cebc0124c95e180cba))

## [0.31.0] - 2026-07-03

### Added

- **insights:** Surface skills invoked by sub-agents in the logs ([1267320](https://github.com/anton-kochev/grimoire/commit/1267320d6bc27e72019b7ef8a387282b521be87a))

### Changed

- **insights:** Scope skills activated to a single session ([095d882](https://github.com/anton-kochev/grimoire/commit/095d8822d9848a5e230c6df245817897e8ec9d51))

## [0.30.0] - 2026-07-02

### Added

- Order agent-review runs oldest→newest so trends show ([8f09bf2](https://github.com/anton-kochev/grimoire/commit/8f09bf2facda60c261234319ffff411aa0507268))
- No way to save a per-session review from the insights viewer ([cfb1647](https://github.com/anton-kochev/grimoire/commit/cfb1647facfd74e72b9d7529f746441cca9a6403))

### Fixed

- Agent insights sessions listed in arbitrary order ([580282b](https://github.com/anton-kochev/grimoire/commit/580282b8022220ae539a2165078c104e5a6eb463))

## [0.29.0] - 2026-07-02

### Added

- No discoverable way to turn off session archiving ([5c6ddca](https://github.com/anton-kochev/grimoire/commit/5c6ddca1c4c968e177be24eb336400686c84c8d9))

### Fixed

- Sub-agent file targets shown as truncated absolute paths ([1391311](https://github.com/anton-kochev/grimoire/commit/1391311330e74981924e0b290ae9f876cb6270e0))

## [0.28.0] - 2026-07-02

### Added

- Add verbose enforcement log toggle to grimoire config ([324cb21](https://github.com/anton-kochev/grimoire/commit/324cb217a52ffa8ddc6f52a60ddbca5f5566a69c))

## [0.27.0] - 2026-07-02

### Added

- Merge archived sessions and show interleaved run trace ([90bafb8](https://github.com/anton-kochev/grimoire/commit/90bafb8e2652e99fc8754b9bebd7b3c16cc0b8ad))

### Fixed

- Analysis prompt example got parroted back as a suggestion ([d08b195](https://github.com/anton-kochev/grimoire/commit/d08b195048d89837915a82ccb50fdb272cb11410))
- Built-in agents cluttered insights and router telemetry ([03a0fd7](https://github.com/anton-kochev/grimoire/commit/03a0fd75c8101eefe5ba5b8de47574a4273c95f1))

## [0.26.0] - 2026-07-01

### Changed

- Dotnet-architect carried 9 tool grants it never used ([b71d78c](https://github.com/anton-kochev/grimoire/commit/b71d78cca4db6bb5ae8c0b1a94b1ab0077882eb1))

### Fixed

- Coder agents modified source via bash instead of Edit/Write ([b1bbc62](https://github.com/anton-kochev/grimoire/commit/b1bbc620d9e6f15c8c2238b8cbe8450fcfa04b34))

## [0.25.0] - 2026-07-01

### Added

- Register enforcement hooks in settings.local.json ([2dd1004](https://github.com/anton-kochev/grimoire/commit/2dd1004ce35c1cc3c3a4d6cc8f9e903e2a37f726))
- Profile sub-agent behavior to guide agent improvements ([9167b6b](https://github.com/anton-kochev/grimoire/commit/9167b6bfbcefa49356c0cd1fb1c3c58755490566))
- Agent analysis cited evidence it could not see, inviting fabrication ([f864cd2](https://github.com/anton-kochev/grimoire/commit/f864cd28d037a7c5d67473b0b3af9be9e06991ae))

### Fixed

- Parallel subagents wrongly blocked from their own files ([f737e37](https://github.com/anton-kochev/grimoire/commit/f737e37cfcfd14797e84ab17ef6700b476ed0d69))
- Analysis suggestions buried the actionable change in diagnosis prose ([b664869](https://github.com/anton-kochev/grimoire/commit/b6648695aee4b220001dbbfa6f676aff1eecdd8f))

## [0.24.0] - 2026-06-11

### Added

- **dotnet-pack:** Add grimoire.dotnet-clean-architecture skill ([8cbf02d](https://github.com/anton-kochev/grimoire/commit/8cbf02d5b8b1ceb1eb8666be7b6d24a117be63d9))
- **dotnet-pack:** Add grimoire.dotnet-cqrs skill ([9162604](https://github.com/anton-kochev/grimoire/commit/91626041d0b09d3a154dea25c602fb1844352bdc))

## [0.23.0] - 2026-06-10

### Added

- **modern-csharp:** Add modern C# best-practices skill ([a75749d](https://github.com/anton-kochev/grimoire/commit/a75749d84faf07f3f70126e0845707c463310339))

## [0.22.1] - 2026-06-09

### Fixed

- **dotnet-web-api:** Sync source copy and bump skill to 1.0.1 ([f7abee7](https://github.com/anton-kochev/grimoire/commit/f7abee751c9938007a66e4d7df0f98baff280346))

### Documentation

- **dotnet-web-api:** Fix stray character in security section ([78ced6d](https://github.com/anton-kochev/grimoire/commit/78ced6d5b495702ee4eba5caaa4d7d44b14e3db4))

## [0.22.0] - 2026-06-08

### Added

- **packs:** Add dotnet-xml-docs skill, reframe testing descriptions ([7e7ba73](https://github.com/anton-kochev/grimoire/commit/7e7ba73f1457cc35951551fe9380a30d1696cb9e))
- **packs:** Add dotnet-web-api to dotnet pack ([7c985e7](https://github.com/anton-kochev/grimoire/commit/7c985e7e10cacb8ef231e101dc236c864a5e6084))

## [0.21.0] - 2026-06-08

### Breaking Changes

- **dev-pack:** Rename tdd-specialist to unit-test-writer. grimoire.tdd-specialist is renamed to grimoire.unit-test-writer. Existing installs must reinstall under the new name on next grimoire update ([431d53f](https://github.com/anton-kochev/grimoire/commit/431d53f9adb58da0267a350eee5685ffcd26980d))

## [0.20.0] - 2026-06-08

### Breaking Changes

- Automatic skill matching no longer runs. grimoire no longer installs or runs automatic skill matching from prompts or file edits ([f1ff44c](https://github.com/anton-kochev/grimoire/commit/f1ff44c5909c0ec082288e8b2377b9d1182b484b))

### Added

- **dev-pack:** Add language-agnostic TDD skill ([c25d8c5](https://github.com/anton-kochev/grimoire/commit/c25d8c5c435afbc581fa635fe1c744c4637de3fe))
- **packs:** Add guided and opinionated coder agent variants ([c4e260e](https://github.com/anton-kochev/grimoire/commit/c4e260e275a17e81399a6c2ab859e6fe6b8a473c))

### Changed

- Skill injection hooks duplicate native Claude Code support ([8b1737b](https://github.com/anton-kochev/grimoire/commit/8b1737bb3255a4331b83b6cbed535b4026e8ee2d))
- Settings entry in list menu duplicates grimoire config ([49bba99](https://github.com/anton-kochev/grimoire/commit/49bba99d2f88819fdc381ef5f660992c446262e3))
- **agents:** Extract shared review and writing guidance to skills ([ef5cba4](https://github.com/anton-kochev/grimoire/commit/ef5cba4f8055848f0b2af299093f7fae09695ad6))

### Fixed

- Grimoire.json without a config object is rejected ([046ca27](https://github.com/anton-kochev/grimoire/commit/046ca2754cea5ca10ea01b6fc5a826a08f85b024))
- Wizard rows wrap when descriptions exceed terminal width ([70eb343](https://github.com/anton-kochev/grimoire/commit/70eb34364559c046bb46d74dbaeacf126b537599))
- **agents:** Stale tool and skill references break agent functionality ([fcb1d8a](https://github.com/anton-kochev/grimoire/commit/fcb1d8a0113a22b047eda3b4a1e777cbf5e80f9d))
- **agents:** Three coders don't inherit the session model ([c9f9472](https://github.com/anton-kochev/grimoire/commit/c9f9472c5d8ac3ddc3869ec0e416da3305c56cd6))
- **skills:** User-invocable frontmatter key was misspelled and ignored ([62538e3](https://github.com/anton-kochev/grimoire/commit/62538e314906487d71f556d91cda74b8b4325e24))

### Documentation

- **meta-pack:** Document invocation fields, add missing TOC, sync description ([caa3755](https://github.com/anton-kochev/grimoire/commit/caa37552947c7615384123194c52957384996430))
- **essentials-pack:** Trim auto-match bait from SRS skill descriptions ([700d45c](https://github.com/anton-kochev/grimoire/commit/700d45c54210c08347e4cc90af992457bed48ab8))
- **dotnet-pack:** Trim auto-match bait from feature-workflow description ([b4a81e8](https://github.com/anton-kochev/grimoire/commit/b4a81e817a57f240fa813b6cb1698c57fef917f5))
- **packs:** Sync go, python, and business-logic-docs manifest descriptions ([1ce9cab](https://github.com/anton-kochev/grimoire/commit/1ce9cab760915a2853467e872b81a86b5f098f3b))

## [0.19.0] - 2026-06-01

### Added

- **skills:** Add srs-generator for ISO 29148 / EARS requirement specs ([7741574](https://github.com/anton-kochev/grimoire/commit/7741574b953eed322121ca3ffee20c0104ea0aac))

### Changed

- **packs:** Remove predefined file_patterns from agents ([64fed99](https://github.com/anton-kochev/grimoire/commit/64fed99646ff572c5e2de44f1aca064a30a813a7))

## [0.18.1] - 2026-05-29

### Fixed

- **conventional-commit:** Subject rules contradicted the problem-framing examples ([d2da3b4](https://github.com/anton-kochev/grimoire/commit/d2da3b4efdc802cd06cb51bffbed0308b80cee1c))

## [0.18.0] - 2026-04-28

### Added

- **agents:** Coder agents propagate questionable patterns from existing code ([1336117](https://github.com/anton-kochev/grimoire/commit/13361171eae4230e2564d5e39062f00e1b3d4e9c))

### Fixed

- **rust-pack:** Agents accept non-code tasks like doc editing ([dec2b12](https://github.com/anton-kochev/grimoire/commit/dec2b12e510a1582060908b1835e74c8e10eb3ac))

## [0.17.0] - 2026-04-03

### Added

- **essentials:** Add content-crafter agent ([9852b1f](https://github.com/anton-kochev/grimoire/commit/9852b1fd5435ca4b5adbc85550614a4525840985))
- **rust-pack:** Add rust-architect and rust-coder agents ([ad3b50f](https://github.com/anton-kochev/grimoire/commit/ad3b50fa8b8ecd2639f46322fbaad8dfde8d827a))

## [0.16.2] - 2026-04-02

### Added

- Add translation skills for Ukrainian and Spanish ([6af4b21](https://github.com/anton-kochev/grimoire/commit/6af4b21411ab1a44a9f6afe1ed378f2730c6b9d7))
- **essentials:** Add SRS-to-user-stories skill ([97448bb](https://github.com/anton-kochev/grimoire/commit/97448bbe84c9e7b1cfaffcec7c17fd5373f1aee9))

## [0.16.1] - 2026-03-30

### Fixed

- List and remove can't find items when auto-activation is disabled ([905dbd0](https://github.com/anton-kochev/grimoire/commit/905dbd044be5939cd98637363f3643b167379e40))

## [0.16.0] - 2026-03-30

### Changed

- Merge skills-manifest.json into grimoire.json ([6cc93e4](https://github.com/anton-kochev/grimoire/commit/6cc93e4a1fdcfa17a9a8b88ab547a7ce65c0c269))

## [0.15.2] - 2026-03-30

### Changed

- Add wizard uses flat list instead of grouped by pack ([7d67b14](https://github.com/anton-kochev/grimoire/commit/7d67b14b063cae71ea7e927f1efc9eeba8be7076))

## [0.15.1] - 2026-03-26

### Changed

- Version duplication between grimoire.json and frontmatter ([40303dd](https://github.com/anton-kochev/grimoire/commit/40303dd9423589a0371b8d0e3bbe75d951059aaf))

## [0.15.0] - 2026-03-26

### Added

- Agents can't declare skill dependencies explicitly ([ea305f9](https://github.com/anton-kochev/grimoire/commit/ea305f9abf7fe68704af89bf6e93e5b71cdc78ec))
- Per-agent enforce toggle can't be managed as a global setting ([2acaa6c](https://github.com/anton-kochev/grimoire/commit/2acaa6c5ce07a64aa04ba2aadf645ba4bfb1c37a))
- **agents:** Angular-implementer renamed to grimoire.angular-coder ([91eb683](https://github.com/anton-kochev/grimoire/commit/91eb683d9f9407ac7ad114f72cc0f7725ddef999))
- Remove wizard shows flat list instead of grouped by pack ([dbc656d](https://github.com/anton-kochev/grimoire/commit/dbc656ddcaa5c1aff700daca23e49a25c5ca573b))
- List command becomes a unified management hub ([0449838](https://github.com/anton-kochev/grimoire/commit/04498383d1bdb29552fc6e088d3468605313b202))
- Interactive management of agent enforcement paths ([6001c71](https://github.com/anton-kochev/grimoire/commit/6001c71c1f05913debe576d4ed1611b55385331e))

### Changed

- Paired-skill convention replaced by static skill injection ([6b42267](https://github.com/anton-kochev/grimoire/commit/6b42267d643cfef0a95fe9e254283a71bc9dae07))

### Fixed

- Skill injection hook misses MultiEdit tool ([de66327](https://github.com/anton-kochev/grimoire/commit/de6632792f52789aaeb651b7d44fe608fa6976f1))
- Agent-skills hint type incompatible with exactOptionalPropertyTypes ([1c85a37](https://github.com/anton-kochev/grimoire/commit/1c85a3774ba54cf7a0ba0c4aca545111c3eef33e))
- Pack discovery crashes on directories without grimoire.json ([a75dda5](https://github.com/anton-kochev/grimoire/commit/a75dda54aace41fc326864bec218f5e5f2b7db16))

## [0.14.0] - 2026-03-25

### Added

- Inject paired skill context on SubagentStart ([527daf4](https://github.com/anton-kochev/grimoire/commit/527daf4fb2c71e10be1094582f610cb5ed4dd294))
- Suppress SubagentStart noise via has_paired_skill flag ([5c83a30](https://github.com/anton-kochev/grimoire/commit/5c83a30796fe35e65d0d00957a8e8a7cc515fb9a))
- **tdd-specialist:** Upgrade agent to v2.0.0 with self-contained knowledge base ([6216431](https://github.com/anton-kochev/grimoire/commit/62164312e56f1769707ff4dc7dc458545021afd5))
- **conventional-commit:** Commit messages describe the problem, not the mechanism ([de9f55d](https://github.com/anton-kochev/grimoire/commit/de9f55d4f07320ca8ec4ef681b3427ad3e84b1a1))
- **skills:** Monolithic tdd-specialist skill can't provide deep language-specific guidance ([44bda72](https://github.com/anton-kochev/grimoire/commit/44bda728478ae1ecf95a95c203dedee4fd72385d))
- **agents:** Coder agents lack autonomy and modern tooling ([2978c01](https://github.com/anton-kochev/grimoire/commit/2978c0151f142530cdfb3533a2607d42dfb02715))

### Fixed

- Re-apply enforce hooks after update ([5a1df32](https://github.com/anton-kochev/grimoire/commit/5a1df325b935a078a8a3c5185f97a8b4c0641bef))

## [0.13.3] - 2026-03-10

### Added

- **dev-pack:** Improve conventional-commit skill to v1.1.0 ([ab90b26](https://github.com/anton-kochev/grimoire/commit/ab90b269ece067851135569c6bf68e771b659e04))

## [0.13.2] - 2026-03-10

### Added

- **dotnet-pack:** Add grimoire.dotnet-unit-testing skill ([bf58811](https://github.com/anton-kochev/grimoire/commit/bf58811cd943f228397ab0ae796c1de8ba0af9ae))

## [0.13.1] - 2026-02-27

### Fixed

- Fix list detail view rendering ([deaf485](https://github.com/anton-kochev/grimoire/commit/deaf485f383b3d422472197599386a88bd859ce3))

## [0.13.0] - 2026-02-26

### Added

- Make grimoire list interactive with detail view ([94bb43a](https://github.com/anton-kochev/grimoire/commit/94bb43ac83429ac8306ecc84c1908c5a439dad12))
- Log agent enforcement blocks ([2fc9ff1](https://github.com/anton-kochev/grimoire/commit/2fc9ff137ae2598f3d4865b2ee9552fcefc147e8))

### Fixed

- Resolve exactOptionalPropertyTypes errors in list command ([85dcd75](https://github.com/anton-kochev/grimoire/commit/85dcd75e2cd8464a3719a9db0d53aa9b04e33e24))

## [0.12.2] - 2026-02-24

### Fixed

- Preserve file_patterns when loading pack agent entries ([351bd39](https://github.com/anton-kochev/grimoire/commit/351bd39eab693ea957604613ac101ccecc33f238))

## [0.12.1] - 2026-02-24

### Fixed

- Scope list, remove, and update to grimoire-managed items only ([9f4a843](https://github.com/anton-kochev/grimoire/commit/9f4a8431ffc0cd226261a9bc4afa6ce6c3319dcb))

## [0.12.0] - 2026-02-24

### Added

- Add grimoire list command ([0708627](https://github.com/anton-kochev/grimoire/commit/07086275c578b9aed482073f5db8a5f2223b568c))

## [0.11.0] - 2026-02-23

### Added

- Rename skill-router to router and add enforce-agent command ([1ece118](https://github.com/anton-kochev/grimoire/commit/1ece1186d7a1fa8cd0c5c3e2290bb500616a2239))

### Fixed

- **agents:** Restore language restrictions to .NET agents and refine task tool access ([1279077](https://github.com/anton-kochev/grimoire/commit/127907782e5ac39b181f14d9bcabd01bc03610f0))
- Use delete instead of undefined for exactOptionalPropertyTypes ([a826f6d](https://github.com/anton-kochev/grimoire/commit/a826f6d8014406ce7df787365848325a080a8f6e))

## [0.10.0] - 2026-02-21

### Added

- **agents:** Add grimoire.typescript-coder and grimoire.vue3-coder ([d8145ab](https://github.com/anton-kochev/grimoire/commit/d8145abeefc0abc8f8991bfbe483e6e54a11a02a))

## [0.9.1] - 2026-02-20

_Version bump only; no user-facing changes._

## [0.9.0] - 2026-02-20

### Added

- Add per-item versioning and grimoire update command ([a439386](https://github.com/anton-kochev/grimoire/commit/a439386a76622d289ad506a30fa593727b19c991))

### Fixed

- Rename pack files from gr. to grimoire. namespace prefix ([7fe56de](https://github.com/anton-kochev/grimoire/commit/7fe56de4e802a342f6e729ce9664c4d5d0a1d0be))

## [0.8.1] - 2026-02-19

### Changed

- Simplify remove to interactive-only mode ([be7675e](https://github.com/anton-kochev/grimoire/commit/be7675e16cb0e5ef800a7ca4862abf3a806f2a26))
- Rename grimoire: namespace separator to grimoire. ([684bc6a](https://github.com/anton-kochev/grimoire/commit/684bc6a013381b29ac3d8de211fdba735353521a))

### Fixed

- Standardize skill frontmatter and fix model invocation flags ([e66d9b1](https://github.com/anton-kochev/grimoire/commit/e66d9b16c5112f1a2d32776448209f5b164fce20))
- Resolve namespaced agent cleanup in cleanManifest ([26d70ec](https://github.com/anton-kochev/grimoire/commit/26d70ec9004001f62b0842f12d0e9e87c32d32d7))
- Use conditional spread for exactOptionalPropertyTypes compliance ([4323ef6](https://github.com/anton-kochev/grimoire/commit/4323ef65ce29b3738bda60d06861c67e2c944aea))

## [0.8.0] - 2026-02-17

### Added

- Make `grimoire remove` an interactive wizard ([734e0dd](https://github.com/anton-kochev/grimoire/commit/734e0ddf6f3430ea487b74e47b3f2795ca2e9e52))

### Documentation

- **dev-pack:** Add bullet point guidance to conventional-commit skill ([8145787](https://github.com/anton-kochev/grimoire/commit/8145787553980864b2bfdc1252722c5a09e8b030))

## [0.7.5] - 2026-02-16

_Version bump only; no user-facing changes._

## [0.7.4] - 2026-02-16

### Added

- **dev-pack:** Add conventional-commit skill ([58c065c](https://github.com/anton-kochev/grimoire/commit/58c065c0a06f6698a720529b967e2384fd0a2fdb))

### Fixed

- Fix manifest cleanup and add --pack flag to remove command ([9e3d75f](https://github.com/anton-kochev/grimoire/commit/9e3d75fbdf5995b596b095578c819192a1cba3d2))

## [0.7.3] - 2026-02-16

### Fixed

- **docs-pack:** Tighten triage classification to prevent UX/scope leak-through ([de3334f](https://github.com/anton-kochev/grimoire/commit/de3334f2d58803988a64a951307841d1d15c415b))

## [0.7.2] - 2026-02-15

_Version bump only; no user-facing changes._

## [0.7.1] - 2026-02-15

### Added

- **docs-pack:** Improve business-logic-docs skill with update and audit workflows ([76c01c5](https://github.com/anton-kochev/grimoire/commit/76c01c58eb533f5d78fe7dffa2e1c6396675a1a4))

## [0.7.0] - 2026-02-15

### Added

- Add essentials-pack with fact-checker agent ([3975333](https://github.com/anton-kochev/grimoire/commit/39753333132970c7577336c2c239d57a678a49d4))
- Add meta-pack with context-file-guide, readme-guide, and skill-developer skills ([d16d7b1](https://github.com/anton-kochev/grimoire/commit/d16d7b1501c3aa55bb52315a955e82ba374b738e))
- Add docs-pack with business-logic-docs skill ([297d2ff](https://github.com/anton-kochev/grimoire/commit/297d2ffd2562dbe0b0049b814dbe63fcf197357c))
- Add dev-pack with language-agnostic code-reviewer agent ([400f3d9](https://github.com/anton-kochev/grimoire/commit/400f3d95a8b7ac86bee17ed4e8502cea6cb1b008))
- Add tdd-specialist skill and agent to dev-pack ([0ec3645](https://github.com/anton-kochev/grimoire/commit/0ec3645524b791e064c278a4b50a31dc2ce7b40d))

## [0.6.3] - 2026-02-13

### Fixed

- Read version from package.json instead of hardcoded value ([79f0c8d](https://github.com/anton-kochev/grimoire/commit/79f0c8d26d6feb601b66c4920a766c3b4351533c))

## [0.6.2] - 2026-02-13

_Version bump only; no user-facing changes._

## [0.6.1] - 2026-02-13

### Fixed

- Replace colon in pack file paths for Windows compatibility ([5140437](https://github.com/anton-kochev/grimoire/commit/5140437fc9676d4f330fe159596187046476df9c))

## [0.6.0] - 2026-02-13

### Added

- Add auto-activation prompt to interactive --pick mode ([329a760](https://github.com/anton-kochev/grimoire/commit/329a76059648b930bf6d1fa92fef9b35e313bf69))
- Redesign add command as interactive wizard ([d2eeddb](https://github.com/anton-kochev/grimoire/commit/d2eeddb95a201516051cfef959c33e8d68539b35))

## [0.5.0] - 2026-02-13

### Added

- Add ts-pack with modern-typescript skill ([a3be8e1](https://github.com/anton-kochev/grimoire/commit/a3be8e139b98c7585a642b3da71a7e07191ebac8))

### Fixed

- Truncate long skill descriptions in log viewer ([69d1583](https://github.com/anton-kochev/grimoire/commit/69d1583c18b533c181ad9a777b01874d92f455b3))

## [0.4.1] - 2026-02-13

### Added

- Warn when skill-router is not installed after setup ([cc277ab](https://github.com/anton-kochev/grimoire/commit/cc277aba77a284ec4eabdacce30ba0e56bd3d296))

## [0.4.0] - 2026-02-13

### Added

- Bundle dotnet-pack inside CLI with local resolution ([753654a](https://github.com/anton-kochev/grimoire/commit/753654ae947b2d009fdec482663a73a5ed3bb48a))

## [0.3.0] - 2026-02-12

### Fixed

- Clean exit for missing log file instead of stack trace ([a1a6b43](https://github.com/anton-kochev/grimoire/commit/a1a6b43f43443aba50d7cca6580ea4ba011ea74b))

### Documentation

- Add example and install hint to PACK argument help text ([e89c1cf](https://github.com/anton-kochev/grimoire/commit/e89c1cff28e073f99bc34b122767fe42334aafdb))

## [0.2.0] - 2026-02-12

### Added

- Add claudify CLI tool with pack install support ([f462ac5](https://github.com/anton-kochev/grimoire/commit/f462ac5fb6efdeb11236e5faf73804846b36acfc))
- Add claudify logs command with real-time streaming ([fefee9a](https://github.com/anton-kochev/grimoire/commit/fefee9a756e925d5fa57ab7086b9b771bfe11468))
- Enhance log viewer with skills panel and filtered dashboard ([9909741](https://github.com/anton-kochev/grimoire/commit/9909741382b358148057582d514380036c3c6281))
- Add --enable-auto-activation flag to grimoire add ([35dc2ff](https://github.com/anton-kochev/grimoire/commit/35dc2ff6909b4a64db63763a840e6b66d11a77d4))
- Add grimoire remove command ([4752603](https://github.com/anton-kochev/grimoire/commit/47526036082d4523ddee9234bbba4c3c25be2e03))

### Changed

- Rebrand from claudify to grimoire ([6a5f9ff](https://github.com/anton-kochev/grimoire/commit/6a5f9ff1679287ac9194450dedd4a44b10deb372))

### Fixed

- Sort log viewer sessions by most recent record descending ([c586959](https://github.com/anton-kochev/grimoire/commit/c586959298602e678e982d4698522381b14e9a4f))
- Replace brace-counting NDJSON parser with line-by-line JSON.parse ([ce09eee](https://github.com/anton-kochev/grimoire/commit/ce09eee6c71800506cbaa142a04788c784cc3f14))

[0.38.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.37.1...cli/v0.38.0
[0.37.1]: https://github.com/anton-kochev/grimoire/compare/cli/v0.37.0...cli/v0.37.1
[0.37.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.36.0...cli/v0.37.0
[0.36.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.35.1...cli/v0.36.0
[0.35.1]: https://github.com/anton-kochev/grimoire/compare/cli/v0.35.0...cli/v0.35.1
[0.35.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.34.0...cli/v0.35.0
[0.34.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.33.0...cli/v0.34.0
[0.33.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.32.0...cli/v0.33.0
[0.32.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.31.0...cli/v0.32.0
[0.31.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.30.0...cli/v0.31.0
[0.30.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.29.0...cli/v0.30.0
[0.29.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.28.0...cli/v0.29.0
[0.28.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.27.0...cli/v0.28.0
[0.27.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.26.0...cli/v0.27.0
[0.26.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.25.0...cli/v0.26.0
[0.25.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.24.0...cli/v0.25.0
[0.24.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.23.0...cli/v0.24.0
[0.23.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.22.1...cli/v0.23.0
[0.22.1]: https://github.com/anton-kochev/grimoire/compare/cli/v0.22.0...cli/v0.22.1
[0.22.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.21.0...cli/v0.22.0
[0.21.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.20.0...cli/v0.21.0
[0.20.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.19.0...cli/v0.20.0
[0.19.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.18.1...cli/v0.19.0
[0.18.1]: https://github.com/anton-kochev/grimoire/compare/cli/v0.18.0...cli/v0.18.1
[0.18.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.17.0...cli/v0.18.0
[0.17.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.16.2...cli/v0.17.0
[0.16.2]: https://github.com/anton-kochev/grimoire/compare/cli/v0.16.1...cli/v0.16.2
[0.16.1]: https://github.com/anton-kochev/grimoire/compare/cli/v0.16.0...cli/v0.16.1
[0.16.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.15.2...cli/v0.16.0
[0.15.2]: https://github.com/anton-kochev/grimoire/compare/cli/v0.15.1...cli/v0.15.2
[0.15.1]: https://github.com/anton-kochev/grimoire/compare/cli/v0.15.0...cli/v0.15.1
[0.15.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.14.0...cli/v0.15.0
[0.14.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.13.3...cli/v0.14.0
[0.13.3]: https://github.com/anton-kochev/grimoire/compare/cli/v0.13.2...cli/v0.13.3
[0.13.2]: https://github.com/anton-kochev/grimoire/compare/cli/v0.13.1...cli/v0.13.2
[0.13.1]: https://github.com/anton-kochev/grimoire/compare/cli/v0.13.0...cli/v0.13.1
[0.13.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.12.2...cli/v0.13.0
[0.12.2]: https://github.com/anton-kochev/grimoire/compare/cli/v0.12.1...cli/v0.12.2
[0.12.1]: https://github.com/anton-kochev/grimoire/compare/cli/v0.12.0...cli/v0.12.1
[0.12.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.11.0...cli/v0.12.0
[0.11.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.10.0...cli/v0.11.0
[0.10.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.9.1...cli/v0.10.0
[0.9.1]: https://github.com/anton-kochev/grimoire/compare/cli/v0.9.0...cli/v0.9.1
[0.9.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.8.1...cli/v0.9.0
[0.8.1]: https://github.com/anton-kochev/grimoire/compare/cli/v0.8.0...cli/v0.8.1
[0.8.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.7.5...cli/v0.8.0
[0.7.5]: https://github.com/anton-kochev/grimoire/compare/cli/v0.7.4...cli/v0.7.5
[0.7.4]: https://github.com/anton-kochev/grimoire/compare/cli/v0.7.3...cli/v0.7.4
[0.7.3]: https://github.com/anton-kochev/grimoire/compare/cli/v0.7.2...cli/v0.7.3
[0.7.2]: https://github.com/anton-kochev/grimoire/compare/cli/v0.7.1...cli/v0.7.2
[0.7.1]: https://github.com/anton-kochev/grimoire/compare/cli/v0.7.0...cli/v0.7.1
[0.7.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.6.3...cli/v0.7.0
[0.6.3]: https://github.com/anton-kochev/grimoire/compare/cli/v0.6.2...cli/v0.6.3
[0.6.2]: https://github.com/anton-kochev/grimoire/compare/cli/v0.6.1...cli/v0.6.2
[0.6.1]: https://github.com/anton-kochev/grimoire/compare/cli/v0.6.0...cli/v0.6.1
[0.6.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.5.0...cli/v0.6.0
[0.5.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.4.1...cli/v0.5.0
[0.4.1]: https://github.com/anton-kochev/grimoire/compare/cli/v0.4.0...cli/v0.4.1
[0.4.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.3.0...cli/v0.4.0
[0.3.0]: https://github.com/anton-kochev/grimoire/compare/cli/v0.2.0...cli/v0.3.0
[0.2.0]: https://github.com/anton-kochev/grimoire/tree/cli/v0.2.0

