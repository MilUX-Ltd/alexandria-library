# 0002: MIT, with Open Government Licence attribution on items that use public sector information

Status: accepted, November 2026

## Context
The library's purpose is to be used: read, copied into people's own AI tools, and adapted. Its items are MilUX's own writing, but some draw on public sector information. Many roles are modelled on profession role descriptions published by the UK government, and several notes and templates summarise government guidance. That material is Crown copyright, and much of it is published under the Open Government Licence v3.0, which allows reuse with attribution.

Other people's frameworks and standards are named in the library too. Some are Crown copyright publications whose terms do not allow copying, and some belong to private authors.

## Decision
The library is licensed under MIT (`LICENSE`).

An item that uses public sector information under the Open Government Licence says so in its header, `licence: MIT AND OGL-UK-3.0`, and says which public source it draws on. `NOTICE.md` carries the Open Government Licence attribution and states that no endorsement is implied. Every other item reads `licence: MIT`. The check refuses any other value.

Frameworks, standards and published works that belong to other people are credited where they are named, listed in the item's `sources`, and never reproduced.

The site that reads the library is a separate repository under its own licence (see 0001).

The alternatives weighed when MIT was chosen were not recorded in a form that can be published here.

## Consequences
- Anyone may copy, change and redistribute the items, including commercially, with the copyright notice.
- An MIT release cannot be withdrawn. An item is checked for rights before it is proposed.
- Each new item that draws on public sector information needs the second licence value and a named source. An item that draws on a source whose terms do not allow reuse is summarised in our own words and cited, or left out.

## Revisit when
A source's licence changes, or an item's rights cannot be cleared under MIT.
