# Agent hooks

These are the MilUX agent hooks, version 0.1.2, adapted for this repository. The same set guards MilUX's other public repositories. `.claude/settings.json` wires them into Claude Code, so any agent session opened in this repository runs under them.

What runs, and when:

| Hook | Event | Does |
|---|---|---|
| `session_start.py` | SessionStart | Prints the branch, warns on `main`, says whether an UNLOCK is in force, names the files to read first. Never blocks. |
| `guard.py pre-bash` | PreToolUse, Bash | Refuses pushes to `main`, force and bulk pushes, tags, `gh pr merge` and `gh pr review`, GitHub API writes, releases, deploys and registry publishing, scripts fetched from the network, unverified dependency installs, and shell writes into protected paths. Follows `cd`, `bash -c`, `eval`, subshells and wrappers such as `sudo` and `timeout`. |
| `guard.py pre-edit` | PreToolUse, Edit, Write, MultiEdit, NotebookEdit | Refuses edits to protected paths. |
| `post_edit.py` | PostToolUse, Edit, Write, MultiEdit | Syntax or lint check on the edited file; a failure comes back to the agent. Silent on success. |

A refusal always names the permitted route. In this repository that route is a branch and a pull request; merging, tagging and releasing are the maintainer's.

Two overrides exist and both are logged. `MILUX_ALLOW_INSTALL=<work item number>` written immediately in front of an install command, after the package has been checked on the real registry. And a file `UNLOCK` in this directory holding a work item number, written by the maintainer for one session, which permits edits to protected paths for the change that work item names. Remove `UNLOCK` when the change is on the pull request. Neither override is an agent's to create: `UNLOCK` sits inside a protected path and the guard refuses the shell writes that would create it.

Protected paths are the defaults in `guard.py` plus the lines in `protected-paths.txt`. Matching is case-insensitive.

## Tests

```
python3 .claude/hooks/test_guard.py
```

Runs the acceptance tests for every rule above against a throwaway repository. Exit 0 when every rule holds.

`ruff.toml` is the hooks' own lint and format configuration.

## The log

Every refusal, override and fault is appended to `.claude/hooks/guard.log` (git-ignored) and copied to a log folder in the user's home directory, which survives a `git clean -fdx`. Values of `KEY=value` words and common token shapes are redacted before writing.

## Failure modes

- Unreadable hook input is allowed and logged: the guard refuses on evidence, never on doubt.
- An internal fault is allowed, logged, and the agent is told to report it.
- If `python3` is missing the hooks never run. If `guard.py` is missing every Bash and Edit call is refused.
- A hook that runs past its timeout is treated by Claude Code as allowing.

## Known limits

The guard reads commands, not intent. The layers behind it are branch protection with required checks, CODEOWNERS and the pull request review. It does not see code run through an interpreter (`python3 -c`, `node -e`), shell variables and command substitution that resolve at run time, `xargs` and `find -exec`, archives and patches that write files, or raw HTTP calls to the GitHub API. Where it is unsure whether a write lands on a protected path, it refuses and asks for the files by name.

## Keeping this copy

This copy differs from the set used elsewhere only in wording: refusal messages name "the maintainer" and "the releaser" rather than people or internal tools. If the set is redeployed here from its master, check the result against this repository's public-content rules in `CLAUDE.md` before committing it.
