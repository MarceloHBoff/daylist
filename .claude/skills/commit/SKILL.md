---
name: commit
description: Commit changes in this project, and push when asked. Use whenever the user asks to commit, push or save the work to git.
---

# Commit

All work goes directly on `main`. Never create a branch or a pull request.

1. Run `git branch --show-current`. If it is not `main`, bring the work to `main` before committing, without discarding anything.
2. Run `git status` and `git diff` to review every change, leaving `.env` out of the diff: `git diff -- . ':!.env'`.
3. Run `npx tsc --noEmit`, `yarn lint` and `yarn test`, unless they already passed on the current code. If one fails, fix it or tell the user before committing.
4. Stage files by path. Never use `git add -A`, `git add .` or `git commit -a`: `.env` is tracked and holds real secrets.
5. Split unrelated changes into separate commits.
6. Check `git diff --cached --name-only` before each commit and confirm `.env` is not listed.
7. Commit using the message format below.
8. Push only if the user asked: `git fetch`, then `git push origin main`. If the remote has new commits, run `git pull --rebase --autostash origin main` first. Never force push.
9. Confirm with `git status -sb` and tell the user the commits made, whether they were pushed, and any migration that still has to be run.

## Message

Conventional Commits, in English, imperative and lowercase after the prefix:

```
feat: short summary of the change

Optional body explaining what changed and why, for larger commits.
```

Prefixes: `feat`, `fix`, `refactor`, `chore`, `docs`, `test`.

Keep the co-author line when the session provides one.
