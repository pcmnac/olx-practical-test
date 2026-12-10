# 0003. CI, code scanning and Dependabot policy

- Status: Accepted
- Date: 2026-12-09

## Context

The repo had no CI. Pins (0002) only help if something checks and moves them in a controlled way.

## Decision

- `ci.yml` runs on push to `main` and on pull requests with `contents: read`, a timeout and cancel-in-progress for PRs. It runs `npm ci`, `npm run check` and `npm audit` on Node 24. A `dependency-review` job runs on PRs.
- `codeql.yml` runs CodeQL code scanning.
- Every `uses:` is pinned by full commit SHA with a `# vX.Y.Z` comment.
- No deploy job and no secrets in CI.
- `dependabot.yml` covers `npm` and `github-actions`: weekly on Monday, 3-day cooldown (7 days for npm majors), `⬆️` commit prefix, `dependencies` label, minor and patch updates grouped, and `eslint` with `@eslint/js` grouped together.
- Semver-major updates of `eslint`, `@eslint/js`, `react`, `react-dom`, `react-redux` and `redux` are ignored as deliberate pins (commit of 2026-12-09).
- The default branch was renamed to `main` (2026-12-09).

## Consequences

- Action and dependency bumps arrive as PRs that must pass CI.
- The ignored majors need a manual decision.
- Vulnerability reports go through SECURITY.md (GitHub private reporting).
