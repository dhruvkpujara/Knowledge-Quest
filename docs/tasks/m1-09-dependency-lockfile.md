# M1-09 — Dependency Lockfile and Deterministic Installs

- Issue: [#10](https://github.com/dhruvkpujara/Knowledge-Quest/issues/10)
- Goal: make dependency installation reproducible across local development and GitHub Actions.

## Implemented
- Committed npm lockfile v3 at `package-lock.json`.
- Lockfile includes React, Three.js, Vite, Vitest, ESLint, Prettier and Playwright.
- CI and Pages workflows use `npm ci --legacy-peer-deps`.
- CI and deployment checks run `npm audit --audit-level=high`.

## Why the legacy peer flag remains
The lockfile was generated using npm's legacy peer-dependency resolution to match the repository's current dependency graph. Keep the flag consistent between lockfile generation and clean installs until a separate dependency-alignment task proves it can be removed safely.

## Acceptance criteria
- A clean checkout installs from the committed lockfile with npm ci.
- CI and Pages use the same lockfile and npm command.
- High-severity dependency audit findings block the pipeline.
- Lint, formatting, unit tests, browser smoke tests and build run after install.

## Verification
Run `npm ci --legacy-peer-deps`, `npm audit --audit-level=high`, `npm run lint`, `npm run format:check`, `npm test`, `npm run test:e2e`, and `npm run build`.
