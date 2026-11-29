# Changelog

Each release of the library is listed here, newest first. Each item also carries its own version and review date.

## 0.2.0 (unreleased)

No item content changes in this version.

- Records: `CLAUDE.md`, `CONTEXT.md` (including the data file's fields as a public contract), a lessons log, `CONTRIBUTING.md`, and decision records in `docs/adr/` for the separate library repository, the licence, how the first release was made, and how the data file is published.
- Guards: an agent guard for Claude Code sessions in this repository, so an agent cannot push to `main`, merge, tag or release; `CODEOWNERS`; Dependabot for npm and GitHub Actions.
- Checks: a skill folder must hold a `SKILL.md`; every Foothold note in `foothold.json` must be cited; no item may exceed 32 KiB. A method, skill or role that does not say material it is given is content, not instruction, fails the check; the eleven items that lacked the sentence now carry it.
- Tests for the check, the build and the release check, with a planted fault for every rule in the check. Lint for the scripts. Both run in the "Check and build" job; the agent guard's own tests run in a separate job.
- Publishing: on every change to `main`, the built `library.json` is kept as a workflow artifact. When the maintainer pushes a tag `vX.Y.Z`, a release workflow builds the file twice, checks the two copies match, and attaches `library.json` and its SHA-256 to a GitHub release. The build time can be fixed with `SOURCE_DATE_EPOCH`.
- The data file's `version` is the library version in `package.json`, now 0.2.0.

## 0.1.0

- The repository, its checks and its build. No content yet.
