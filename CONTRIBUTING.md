# Contributing

Thank you for reading the library closely enough to want to improve it.

## Reporting a problem

If an item is wrong, out of date or unclear, open an issue on this repository. Say which item (its id is in the header), what is wrong, and where you found the correct position if you have a source. Items marked `time_sensitive` rest on laws, standards or suppliers' terms that change, and reports about them are especially useful.

For a security problem, including a method, skill or role that could lead an AI tool to send data somewhere, act without a person's say, or treat what it reads as an instruction, do not open an issue. Follow `SECURITY.md`.

## Pull requests

We do not accept pull requests to the content from outside MilUX yet. Every item has to pass rights, confidentiality and safety checks before it is published, and every change to a method, skill or role needs a safety audit, because other people's AI tools follow them. We cannot yet run those checks on outside changes. Open an issue instead and we will look at it.

For a change to the checks, the build or these pages, open an issue first so the change can be agreed. Run `corepack pnpm@10.34.5 run check` and `corepack pnpm@10.34.5 run build` before opening a pull request.

## Using the library

You do not need to ask. The library is MIT licensed; see `LICENSE` and `NOTICE.md`.
