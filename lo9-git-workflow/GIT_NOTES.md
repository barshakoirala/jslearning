# LO9 — Git command notes

Notes from working on `jslearning` (LO7 backend, LO8 frontend, LO9 docs). Author for this repo is set locally to **Barsha Koirala** (`koiralabarsha024@gmail.com`).

## Check where you are

```bash
git status
git branch --show-current
git log --oneline -10
```

## Stay in sync with main

```bash
git checkout main
git pull origin main
```

Always pull `main` before creating the next feature branch.

## Create a feature branch

```bash
git checkout -b lo9/1-branch-strategy
```

Examples used on this project: `lo7/2-auth-middleware`, `lo8/3-tasks-ui`, `lo9/2-git-command-notes`.

## Stage and review

```bash
git add path/to/files
git status
git diff --staged
```

Do not stage `.env` files (secrets). Backend and frontend `.gitignore` already ignore `.env`.

## Commit (message via HEREDOC)

```bash
git commit -m "$(cat <<'EOF'
Short summary of why this change exists.

EOF
)"
```

Confirm author:

```bash
git log -1 --format='%an <%ae> %s'
```

## Push and open a PR

```bash
git push -u origin HEAD
```

Compare URL pattern:

```text
https://github.com/barshakoirala/jslearning/compare/main...<branch-name>?expand=1
```

Example:

```text
https://github.com/barshakoirala/jslearning/compare/main...lo8/2-auth-pages?expand=1
```

## After a PR is merged

```bash
git checkout main
git pull origin main
```

Then create the next branch from the updated `main`.

## Useful checks

```bash
# remote tracking
git branch -vv

# what will be on the PR
git diff main...HEAD --stat

# full history for evidence screenshots
git log --oneline --graph -20
```

## Common fixes

| Problem | Fix |
|---------|-----|
| Started work on `main` by mistake | `git checkout -b feature-name` (moves uncommitted work) or stash first |
| Branch outdated vs `main` | `git checkout main && git pull` then merge/rebase carefully; prefer merge via PR |
| Wrong files staged | `git restore --staged <file>` |
| Need to discard local file edits | `git restore <file>` (only if you are sure) |
| Push rejected | `git pull origin main` on a clean branch plan; avoid force-push to `main` |

## Repo identity (this project only)

```bash
git config --local user.name "Barsha Koirala"
git config --local user.email "koiralabarsha024@gmail.com"
```

SSH push authenticates as the GitHub user with access to the repo; commit **author** comes from these Git settings.
