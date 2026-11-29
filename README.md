# Centralis

Centralizing project of notes, documents and books for students of the
Faculty of Information Systems Engineering, with RAG-assisted study.

Course: Web Programming (Sprint 2 - Week 2).

## Monorepo structure

```text
centralis-monorepo/
├── .github/workflows/   # branch-guard, ci-quality, jira-link
├── apps/
│   ├── web/             # Frontend (React + Vite + Tailwind CSS)
│   └── api/             # Backend (core API, auth, documents)
├── infra/               # Docker Compose, SQL scripts, deploy configs
├── docs/                # C4 diagrams (Context, Containers, Components), ADRs
├── .editorconfig
├── .env.example
├── .gitignore
└── README.md
```

## Architecture (C4)

C4 diagrams (Context, Containers, Components) and ADRs live in `docs/`.
`apps/web` talks to `apps/api`; the API persists to PostgreSQL and the
vector store (see `infra/`).

## Git flow (protected branches)

```text
feature/CENT-<N>-<short-desc>  ->  develop  ->  test  ->  main
fix/CENT-<N>-<short-desc>      ->  develop
```

- No direct pushes to `develop`, `test` or `main`. Everything via Pull Request
  with at least 1 approval and green checks.
- `develop` accepts PRs only from `feature/CENT-*` or `fix/CENT-*`.
- `test` accepts PRs only from `develop`. `main` accepts PRs only from `test`.
- Enforced by `.github/workflows/branch-guard.yml`.

## Commit and PR convention (Conventional Commits + Jira)

```text
feat(CENT-45): add monorepo skeleton
fix(CENT-46): reject non-institutional emails
chore | docs | test (CENT-<N>): <imperative description>
```

PR titles follow the same format so GitHub for Jira links them to the ticket.

## Code rules

1. Max 100 lines per source file (checked in CI).
2. Code, comments, tests and docs in English.
3. Stay inside your assigned folder (web / api / infra).
4. Unit tests for every new functional module.
5. No secrets, `node_modules/` or `__pycache__/` in Git.
