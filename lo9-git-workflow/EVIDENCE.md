# LO9 — Evidence checklist

Use this list for the Career Development Learning appendix (Git / GitHub skills).

## Screenshots to capture

- [ ] GitHub **Pull requests** list showing LO7 / LO8 / LO9 PRs
- [ ] One **PR detail** page (title, description, files changed)
- [ ] One **PR review or comment** used as QA / tester feedback
- [ ] GitHub **branches** list (or local `git branch -a`)
- [ ] `main` history showing merges (`git log --oneline --graph -20` or GitHub commits)
- [ ] Optional: this folder open in the editor (`BRANCH_STRATEGY.md`, `GIT_NOTES.md`)

## Existing PRs to include

| LO | Branches | GitHub PRs (approx.) |
|----|----------|----------------------|
| LO7 | `lo7/1-scaffold-models`, `lo7/2-auth-middleware`, `lo7/3-task-api-docs` | #1–#3 |
| LO8 | `lo8/1-scaffold-ui`, `lo8/2-auth-pages`, `lo8/3-tasks-ui` | #4–#6 |
| LO9 | `lo9/1-branch-strategy`, `lo9/2-git-command-notes`, `lo9/3-evidence-checklist` | follow after push |

Repo: https://github.com/barshakoirala/jslearning

## QA / tester feedback template

Paste as a GitHub PR comment after smoke-testing:

```text
QA checklist
- [ ] Branch is based on latest main
- [ ] PR description explains the change
- [ ] Backend (if touched): `cd lo7-backend && npm run dev` — health OK on :5001
- [ ] Frontend (if touched): `cd lo8-frontend && npm run dev` — app loads on :5173
- [ ] Auth: register / login works
- [ ] Tasks: create / update status / delete works (when UI involved)
- [ ] No .env or secrets in the diff

Result: PASS / FAIL
Notes:
```

## Suggested terminal evidence

```bash
git checkout main
git pull origin main
git log --oneline --graph -20
git branch -vv
```

## Doc evidence in this folder

| File | Use for |
|------|---------|
| [BRANCH_STRATEGY.md](BRANCH_STRATEGY.md) | Branch naming + LO7/LO8 map |
| [GIT_NOTES.md](GIT_NOTES.md) | Commands practiced on this repo |
| [EVIDENCE.md](EVIDENCE.md) | This checklist |
