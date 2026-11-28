# Lessons

Read at the start of every session. Add a dated entry when something surprised you or cost time, and a line for it in `LESSONS-INDEX.md`. Curated monthly: lessons that recur graduate into `CLAUDE.md` or an ADR, and the rest are pruned.

## 2026-11-29

- The repository is public from its first commit. Anything written here, in a commit message or in a pull request is published. Check the "What never goes in this repository" list in `CLAUDE.md` before every commit, including records such as ADRs and this file.
- The agent hook set is shared with MilUX's other repositories, and its master copy names internal tools, people and paths in its refusal messages. The copy here has been reworded to name "the maintainer" and "the releaser". A redeploy from the master would bring the internal wording back; check the result before committing it.
- The branch rule on `main` requires a check named exactly "Check and build". Renaming that job in the workflow, or moving its steps into a job with another name, leaves every pull request waiting for a check that never reports, and nothing can merge.
- Plain `pnpm` and `npm` may not be on the path on the maintainers' computers. Use `corepack pnpm@10.34.5`, which matches `packageManager` in `package.json`.
- `scripts/check.mjs` and `scripts/build.mjs` export their work as functions so tests can call them, and run as scripts only when Node is pointed at the file. If that test ever stops matching, the script would print nothing and exit 0, so a test runs each script as a separate process and checks its output and exit code.
- The `node --test` runner on Node 22 does not take a folder name; the `test` script passes `tests/*.test.mjs`.
- The data file carries a build time, so two builds differ unless `SOURCE_DATE_EPOCH` is set. The release workflow sets it to the tagged commit's time so it can build twice and compare bytes.
