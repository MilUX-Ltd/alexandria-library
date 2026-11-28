# 0001: The library is its own public repository and builds its own data file

Status: accepted, November 2026

## Context
Alexandria began as a paid service whose notes, methods and roles lived in one private store, alongside material that is never shown. MilUX decided to make Alexandria free: a public site with a connector that a person's own AI tool can ask, and the content released under MIT.

Open sourcing needs a public home. Nothing may become public that has not passed the rights, confidentiality and safety checks, and the private store's history must not come with it. Two other MilUX products, Tally and Foothold, already keep content in one repository and site code in another, and each site shows only what its content repository contains.

## Options
1. Two repositories: a public content library that checks itself and builds one data file, and a separate site that reads it.
2. One repository for content and site. Less to set up, but a mixed licence and site code in what people download.
3. Make the private store public. No migration, but it would publish material that is held back, and the whole private history.
4. Put the methods and roles into the Foothold pack. One install for everything, but it mixes MilUX's general method into a pack written for defence founders.

## Decision
Option 1. This repository holds the items as Markdown with a header, under MIT. Its `check` script reads every item and fails on anything wrong; its `build` script writes `dist/library.json`. A separate site repository, under its own licence, reads that file and authors no content beyond the pages that explain the site.

Each item is copied in as a new file once it has passed the three checks. No history is carried over.

## Consequences
- The data file's shape is a public contract (see `CONTEXT.md`) and is versioned with the library.
- A file pushed here is public, and an MIT release cannot be withdrawn, so the checks run before an item is proposed, not after.
- Material that is held back stays in the private store, which is not made public.
- Items that are forked or adapted from other people's work keep their upstream copyright and licence, stated in the item.
- The decision also asks that the build fail when an item lacks a recorded pass for the three checks, or when a held-back item is present. Held-back items are caught by a private list the check reads when the maintainer has it. A recorded pass for each item is not yet enforced by the build; the pull request records the checks instead.

## Revisit when
Held-back material is released, or keeping two repositories proves heavier than the licence split is worth.
