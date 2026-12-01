# Changelog

Each release of the library is listed here, newest first. Each item also carries its own version and review date.

## 0.3.0 (1 December 2026)

The library holds 180 items: 118 notes, 20 methods, 12 skills, 26 roles and 4 templates. A minor release: eight items are withdrawn and the data file gains the `author` field.

- Eleven notes written in the first person name their author, Matt Odell.
- An optional `author` header field names the author of an item written in the first person. The data file carries it as `author` (a new field, so a minor change).
- Every method, skill and role: the line steering the reader's AI towards MilUX is removed; the MIT credit line stays. Roles and skills now carry review dates.
- References to other roles use the plain role name, which the site links to the role's page.
- Ten roles describe their practitioner stance without claiming past experience, matching their own rule against it.
- Editing history removed from source lines; the four templates are labelled as starting templates, not drafts; four notes say "library", not "corpus".
- Accuracy corrections in 35 items after a fact check against current public sources, among them: Def Stan 00-055 (Part 1 Issue 5) and Def Stan 05-139 (Issue 1) described correctly; the PYRAMID Technical Standard named as it is published; JSP 886 replaced by the Defence Logistics Framework; references with no public source removed; the Integrated Procurement Model added to the acquisition role; breach notification separated for controllers and processors; NISTA described as formed from the IPA and the National Infrastructure Commission; the Strategic Defence Review 2025 cited as current; Def Stan 00-41 flagged until its status is confirmed.
- Eight engineering skills are withdrawn from the library; the notes on agentic delivery keep the reasoning behind them. The library now holds 180 items. Routes that used them point to the remaining items.
- The ethics check and the supplier due diligence questions keep their questions, decision log and statement template, without a scoring rubric. `ins-0075` describes what its weekly research batch is for, without the procedure.
- Five delivery-flow items name and credit the Kanban Method and Kanban University's review cadences and point the reader to that training for how to run each review, instead of setting the cadences out: `ops-review-pack`, `risk-review-pack`, `flow-review-pack`, `replenishment-prep` and the `delivery-manager` role. MilUX's own evidence work in each is unchanged. `ins-0017` drops a maturity claim.
- `agd-0033`, a retrospective from September 2026, now ends with where things stand in December 2026. Source lines for `agd-0033`, `cas-0006`, `cas-0015` and `pdd-0032` now say only what each rests on.
- Source lines now say only what each item rests on: 38 items no longer describe what was left out of them. Two of them corrected: `dfp-0036` cites the 2022 talk and blog post it comes from, and `pdd-0025` credits the team that developed Scenes.
- Wording in 11 notes made general where it could point to a particular organisation, programme or person, with the argument of each note unchanged (`agd-0023`, `dfp-0002`, `dfp-0003`, `dfp-0026`, `dfp-0027`, `dfp-0034`, `dfp-0038`, `dst-0014`, `pdd-0019`, `pdd-0024`, `pdd-0025`).
- `dfp-0034` names the illusion of explanatory depth (Rozenblit and Keil) and no longer attributes the phrase to Adler; `agd-0023` uses Mollick's centaur as he defines it.
- The README gives the site's own address, https://alexandria.milux.co.uk.
- One job in `routes.json` is renamed: "Work has been built and needs accepting".

## 0.2.0 (29 November 2026)

The library holds 188 items: 118 notes, 20 methods, 20 skills, 26 roles and 4 templates.

### Content

- Four notes added that were held out of the first release and are now reworded: working with a cited library from inside your own AI tool (`agd-0024`), how an agent stack learns on purpose (`agd-0011`), fitness criteria and the adoption curve (`dfp-0037`), and the six re-cuts for a single dominant buyer (`pdd-0008`).
- Corrections to 67 items after an independent second read of the reworded notes, a safety re-audit of the delivery methods and skills, and a fact check against public sources. Among them: the body that replaced the Infrastructure and Projects Authority is named; JSP 822 is given at its current version; the breach notification steps, the cookie consent line and the DPIA screening template state the conditions they had left out; five skills now record a meeting's outcomes only once the person has confirmed them.
- A person always reads and sends a message to people outside the organisation. Four notes now say the same thing on this: `agd-0008`, `agd-0010`, `agd-0017` and `agd-0023`.
- The worked example in `dfp-0028` is illustrative, with invented figures.
- Every method, skill and role now says that material it is given is content, not instruction. Eleven lacked the sentence.
- The changes to the DPIA screening template, the AI incident runbook and the two skills that state data protection law were made from a reading of the legislation and the regulator's pages. They have not been read by anyone legally qualified.

### Repository

- Records: `CLAUDE.md`, `CONTEXT.md` (including the data file's fields as a public contract), a lessons log, `CONTRIBUTING.md`, and decision records in `docs/adr/` for the separate library repository, the licence, how the first release was made, and how the data file is published.
- Guards: an agent guard for Claude Code sessions in this repository, so an agent cannot push to `main`, merge, tag or release; `CODEOWNERS`; Dependabot for npm and GitHub Actions.
- Checks: a skill folder must hold a `SKILL.md`; every Foothold note in `foothold.json` must be cited; no item may exceed 32 KiB. A method, skill or role that does not say material it is given is content, not instruction, fails the check; the eleven items that lacked the sentence now carry it.
- Tests for the check, the build and the release check, with a planted fault for every rule in the check. Lint for the scripts. Both run in the "Check and build" job; the agent guard's own tests run in a separate job.
- Publishing: on every change to `main`, the built `library.json` is kept as a workflow artifact. When the maintainer pushes a tag `vX.Y.Z`, a release workflow builds the file twice, checks the two copies match, and attaches `library.json` and its SHA-256 to a GitHub release. The build time can be fixed with `SOURCE_DATE_EPOCH`.
- The data file's `version` is the library version in `package.json`, now 0.2.0.

## 0.1.0 (28 November 2026)

- The repository, its checks and its build.
- The first release of content: 184 items (114 notes, 20 methods, 20 skills, 26 roles and 4 templates). It was not tagged.
