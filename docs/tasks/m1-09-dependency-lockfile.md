# M1-09 — Dependency Lockfile and Deterministic Installs

- Issue: [#10](https://github.com/dhruvkpujara/Knowledge-Quest/issues/10)
- Dependencies: initial React/Vite/Three.js bootstrap.
- Goal: make CI and developer installs reproducible.

## Steps
1. Use the repository's agreed Node/npm versions.
2. Run npm install locally from package.json.
3. Commit the generated package-lock.json.
4. Confirm lockfile and package manifest are in sync.
5. Replace npm install with npm ci in CI and Pages workflows.
6. Remove legacy peer dependency flags if possible; otherwise document the exact peer constraint and commit a repository .npmrc.
7. Add an npm audit step and review the dependency report.

## Acceptance criteria
- A clean checkout installs with npm ci.
- No package manifest changes are required during CI.
- CI, staging deployment, and production deployment use the same lockfile.
- Lint, formatting, tests, build, and audit policy pass.
- Dependency updates are reviewed through pull requests.

## Verification
Delete node_modules, run npm ci, then run npm run lint, npm run format:check, npm test, npm run build, and npm audit with the agreed severity threshold.
