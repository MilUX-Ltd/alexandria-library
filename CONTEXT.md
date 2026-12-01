# Alexandria library: domain language and public interface

## Glossary

- **Item**: one file in the library. Every item has one of five kinds.
- **Note**: what we have learned, with the reasoning and the cases behind it. Notes sit in a domain folder under `notes/`.
- **Domain**: the subject a note belongs to, and the folder it sits in (for example `agentic-delivery`). The three letters at the start of a note's id stand for its domain.
- **Method**: a procedure for one job, such as reviewing a contract. An AI tool or a person follows it.
- **Skill**: a procedure an AI tool follows a step at a time, kept as a folder with a `SKILL.md`, in the shape current AI coding tools load.
- **Role**: a specialist an AI tool can act as, with what that person knows and how they work. One file each.
- **Template**: a document a person fills in, owns and signs.
- **Instruction item**: a method, skill or role. Other people's AI tools follow these, so each change needs a safety audit before merge.
- **Group**: the heading an item is listed under (for example "Agentic delivery"). Groups are free text in the header.
- **Citation**: `[note:xxx-0000]` in an item's text, pointing at another note by id.
- **Foothold note**: a note cited here that lives in Foothold, MilUX's pack on the defence market, and not in this library. `foothold.json` lists each by id and title.
- **Job** (or route): a common task and the items to use for it, in order, listed in `routes.json`.
- **Three checks**: rights, confidentiality and safety. Every item passes all three before it is proposed for the library.
- **Held-back item**: something deliberately kept out of the library until it is rewritten or permitted. Held-back items are never named here.

## Files a consumer depends on

| File | What it is |
|---|---|
| `notes/`, `methods/`, `skills/`, `roles/`, `templates/` | The items, as Markdown with a header. The header schema is in `CLAUDE.md`. |
| `routes.json` | `routes` (each `{ id, name, steps }`, steps being item ids), `skillOrder` (skill ids in the order they are used), and `does` (a one-sentence description per item id, used in place of the summary). |
| `foothold.json` | An object from Foothold note id to that note's title. |
| `dist/library.json` | The built data file. Not committed. Each release has a copy attached, with `SHA256SUMS.txt` (see `docs/adr/0004-publishing-the-data-file.md`). |

## The data file

`scripts/build.mjs` writes `dist/library.json`. Its shape is a public contract: the site and the connector read it. A change that removes or renames a field, or changes what a field means, is a major change to the library's version; adding a field is a minor change.

Top level:

| Field | Meaning |
|---|---|
| `version` | The library's version, from `package.json` |
| `built` | When the file was built, as an ISO 8601 time. In a release it is the tagged commit's time, so the file can be rebuilt byte for byte. |
| `counts` | Number of items of each kind |
| `items` | Every item, sorted by kind, then group, then id |
| `edges` | Every link between items, as `[from, to]` pairs of ids |
| `routes` | The jobs from `routes.json`, each with steps that name items in the library |
| `skillOrder` | Skill ids in the order they are used |

Each item:

| Field | Meaning |
|---|---|
| `id`, `kind`, `group` | From the header |
| `title` | The header's `title`, or a title made from the id for skills and roles |
| `summary` | The header's `description`, or the first paragraph of the text; replaced by the `does` sentence from `routes.json` when there is one |
| `does` | One sentence saying what the item does |
| `source`, `version` | From the header |
| `author` | The header's optional `author`, for an item written in the first person; empty when absent |
| `reviewed`, `reviewBy` | From the header's `reviewed` and `review_by`; empty when absent |
| `timeSensitive` | `true` when the header says so |
| `licence` | A label: `MIT`, or `MIT and Open Government Licence` |
| `html` | The text rendered to HTML, with citations, skill and role names turned into links to `/item/<id>/` |
| `markdown` | The text as written, without the header |
| `out` | Ids of items this item links to |
| `in` | Ids of items that link to this item |
| `related` | Up to five ids of items that share links with this one |
| `external` | Foothold notes this item cites, each `{ id, title }` |
| `words` | Word count of the text |

The header's `domain` and `sources` fields are not carried into the data file at present.
