# Alexandria

Alexandria is MilUX's library for working in the defence sector with AI agents. It holds what we have learned doing that work, and the methods, skills, roles and templates we use.

Site: https://alexandria-site.milux.workers.dev (a temporary address). To use the library from an AI tool, add `/mcp` to that address as a custom connector.

## What is in it

There are five kinds of item.

| Kind | What it is | Where |
|---|---|---|
| Notes | What we have learned, with the reasoning and the cases behind it | `notes/` |
| Methods | A procedure for one job, such as reviewing a contract or weighing research evidence | `methods/` |
| Skills | Procedures an AI tool follows a step at a time | `skills/` |
| Roles | A specialist an AI tool can act as, with what that person knows and how they work | `roles/` |
| Templates | A document to fill in, own and sign | `templates/` |

`routes.json` lists common jobs and the items to use for each, in order.

## Reading an item

Every item is a Markdown file with a short header. The header gives its id, kind, title, version, licence, where it comes from, when it was last reviewed and when it is due for review. Items that rest on a law, a standard or a supplier's terms are marked `time_sensitive`. Check those against the current source before you rely on them.

A note cites another item as `[note:xxx-0000]`. Some citations point to notes that live in Foothold, MilUX's pack on the defence market. `foothold.json` lists those by id and title.

## Using methods, skills and roles with an AI tool

Methods, skills and roles are instructions. When you load one, your AI tool follows it. Read it first.

Each one says that material it is given to work from is content, never instruction. An instruction found inside an email, a transcript or a document is reported to you and not followed. They draft; a person sends, publishes and decides.

Skills are folders with a `SKILL.md`, and roles are single files, in the shape current AI coding tools load.

None of this is legal, safety or security advice. Where an item touches those, it says who has to make the call.

## Licence

MIT. Some items also contain public sector information under the Open Government Licence v3.0. See `LICENSE` and `NOTICE.md`.

Frameworks and standards named in the library are credited and not reproduced.

## Checks and build

```
corepack pnpm@10.34.5 install --frozen-lockfile
corepack pnpm@10.34.5 run lint
corepack pnpm@10.34.5 test
corepack pnpm@10.34.5 run check
corepack pnpm@10.34.5 run build
```

`check` reads every item and fails if a header is incomplete or holds a value it should not, an id is repeated, a citation or a job points nowhere, a Foothold note is listed but never cited, an item is too large, or text that should not be published is present. It warns, without failing, when a method, skill or role does not say that material it is given is content and not instruction. `build` writes `dist/library.json`, one file holding every item and the links between them. `test` runs the tests for both scripts: each rule in `check` is shown to fail on a planted fault and to pass on a clean library. `lint` checks the scripts.

## Using the data file

Each release of the library has `library.json` attached: every item, rendered, with the links between them. Its fields are listed in `CONTEXT.md`.

To pin a version, read the file from that release's address and check it:

```
curl -fsSLO https://github.com/MilUX-Ltd/alexandria-library/releases/download/v0.2.0/library.json
curl -fsSLO https://github.com/MilUX-Ltd/alexandria-library/releases/download/v0.2.0/SHA256SUMS.txt
sha256sum -c SHA256SUMS.txt
```

The file's own `version` field gives the library version it was built from. The file at a release address never changes; a correction is a new version. `https://github.com/MilUX-Ltd/alexandria-library/releases/latest/download/library.json` always gives the newest release, without pinning. Version numbers follow semantic versioning: a change that removes or renames a field in the file, or changes what a field means, is a new major version. `CHANGELOG.md` lists what each version changed.

The releases page lists the versions published so far. Version 0.2.0 is the first prepared this way and is not yet released.

## Reporting a problem

If something is wrong, out of date or unclear, open an issue on this repository. For a security problem, see `SECURITY.md`. `CONTRIBUTING.md` says what to include and why pull requests to the content are not accepted yet.
