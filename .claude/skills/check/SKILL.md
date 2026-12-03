---
name: check
description: Pre-flight check before committing portfolio changes. Runs the build and summarizes the diff with risks.
allowed-tools: Bash(npm run build) Bash(git status *) Bash(git diff *)
disable-model-invocation: true
---

Run `npm run build`. If it fails, stop and report the error.

Then run `git status` and `git diff HEAD` and give:
1. A two or three bullet summary of what changed.
2. Any risks: missing error handling, hardcoded values, copy that claims something untrue, edits to `legacy/`.
3. A suggested one-line commit message.

Do not commit or push.
