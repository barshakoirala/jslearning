# LO9 — Branch strategy

How feature work was organized on `barshakoirala/jslearning` for Career Development Learning (Git / GitHub skills).

## Naming convention

| Prefix | Purpose |
|--------|---------|
| `lo7/...` | Backend (Express + MongoDB) slices |
| `lo8/...` | Frontend (React) slices |
| `lo9/...` | Git / GitHub workflow documentation |

Branches are numbered in merge order, for example `lo7/1-scaffold-models` then `lo7/2-auth-middleware`.

## Standard flow

1. Start from up-to-date `main` (`git pull origin main`)
2. Create a feature branch for one clear change
3. Commit on that branch only
4. Push and open a pull request into `main`
5. Review / QA notes on the PR
6. Merge the PR
7. Pull `main` again before the next feature branch

```text
main → feature branch → commit → push → PR → QA → merge → pull main → next branch
```

## Why small stacked PRs

- Each PR is easy to review and screenshot for LO9 evidence
- Failures stay isolated (auth vs tasks vs docs)
- Matches how teams ship incremental features for QA

## LO7 / LO8 branch map

### LO7 — Backend (Task Manager API)

| Branch | What it shipped |
|--------|-----------------|
| `lo7/1-scaffold-models` | Express scaffold, MongoDB connect, User / Task schemas |
| `lo7/2-auth-middleware` | Register / login JWT, protect middleware, error handler |
| `lo7/3-task-api-docs` | Owner-scoped task CRUD + backend evidence README |

Merged as GitHub PRs **#1–#3**.

### LO8 — Frontend (TaskFlow React UI)

| Branch | What it shipped |
|--------|-----------------|
| `lo8/1-scaffold-ui` | Vite + React, routing shell, layout / base styles |
| `lo8/2-auth-pages` | AuthContext, API client, login / register, route guards |
| `lo8/3-tasks-ui` | Task board UI wired to `/api/tasks` CRUD |

Merged as GitHub PRs **#4–#6**.

## LO9 branches (this learning outcome)

| Branch | What it ships |
|--------|----------------|
| `lo9/1-branch-strategy` | This document |
| `lo9/2-git-command-notes` | Command notes used on this project |
| `lo9/3-evidence-checklist` | Screenshot / QA checklist + folder README |
