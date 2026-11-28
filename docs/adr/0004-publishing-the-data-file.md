# 0004: The data file is published as a release asset, built from a tag

Status: proposed, November 2026

## Context
The site and the connector read `dist/library.json` (see 0001 and `CONTEXT.md`). `dist/` is not committed, so until now the file existed only on the computer or the CI run that built it. The site needs a published, versioned copy it can build from, and a way to stay on one version until it chooses to move.

The constraints: nothing secret beyond the workflow's own token; nothing an agent can publish on its own; nothing that needs a change to the repository's settings; and a file whose version can be checked against what it says inside.

## Options
1. **Commit the built file to `main`.** A fixed address on `raw.githubusercontent.com`. But every content change then carries a second, generated change; the build would need write access to `main`, which the branch rule rightly refuses; and the history fills with large generated diffs.
2. **Workflow artifacts only.** No write access needed. But artifacts expire, need a signed-in download, and have no stable address, so they suit checking a build, not consuming one.
3. **GitHub releases built from a tag.** The maintainer pushes a tag `vX.Y.Z`; a workflow checks the tag against `package.json` and `CHANGELOG.md`, builds the file, and attaches it to a release. Each version has a fixed public address, and the latest has one too. The only write is the release, with the workflow's own token, in one job.
4. **A package on a registry.** Versioned and familiar to developers, but it needs a registry token as a secret, and a site does not need a package to read one JSON file.
5. **GitHub Pages.** A stable address, but it needs Pages switched on in the settings and serves only the latest build unless each version is kept by hand.

## Decision
Options 2 and 3 together.

- On every push to `main`, the "Check and build" job keeps `library.json` as a workflow artifact for 90 days, named with the commit. This is for checking what `main` builds, not for consumers.
- `.github/workflows/release.yml` runs when a tag `vX.Y.Z` is pushed. A read-only job checks the tagged commit is on `main`, that the tag matches the `version` in `package.json`, and that `CHANGELOG.md` has a heading for that version no longer marked unreleased; runs lint, tests and the check; and builds the file twice with the build time fixed to the commit time (`SOURCE_DATE_EPOCH`), refusing to go on if the two differ. A second job, the only one allowed to write, builds the file again, confirms it matches the first by SHA-256, and creates the release with `library.json` and `SHA256SUMS.txt` attached and the changelog section as its notes.
- The library's version lives in one place, `package.json`, and the build stamps it into the file's `version` field.

Tags and releases are made by the maintainer, never by an agent. This record and the workflow were written without a tag or release being made, so the release workflow has not yet run.

## Consequences
- A consumer pins a version by its release address, and can check the file's `version` field and its SHA-256. The README says how.
- A release needs three things to agree before anything is published: the tag, `package.json` and `CHANGELOG.md`. Releasing is therefore a small pull request (version and changelog) followed by a tag on the merged commit.
- If a release is created by hand in GitHub's interface, the workflow's own `gh release create` will fail because the release already exists. Push the tag and let the workflow create the release.
- The file at a release address does not change. A correction is a new version.

## Revisit when
The site needs the data faster than releases are cut, the file grows past what a release asset comfortably serves, or a consumer needs a package.
