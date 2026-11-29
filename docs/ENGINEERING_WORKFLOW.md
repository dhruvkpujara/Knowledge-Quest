# Engineering Workflow

## Branch model
- main: production-ready source; protected; no direct feature commits.
- staging: integration branch; changes arrive by pull request and deploy to the staging path on GitHub Pages.
- feature/<issue>-short-name: one focused product task.
- fix/<issue>-short-name: one focused defect.
- chore/<short-name>: repository maintenance and tooling.

Create branches from staging for product work. Open a PR to staging. After staging CI and human testing pass, promote staging to main through a separate PR. Emergency fixes should still use a PR and be back-merged to staging.

## Task traceability
Every implementation task must have:
1. A GitHub Issue with objective, scope, acceptance criteria, dependencies, and test plan.
2. A detail document under docs/tasks/ with design notes, exact file boundaries, implementation steps, failure cases, and verification commands.
3. A row in docs/IMPLEMENTATION_ROADMAP.md linking both the issue and detail document.
4. A branch and PR referencing the issue (Closes #N only when the PR truly completes it).

GitHub Projects should be used as the kanban view of these Issues. Recommended columns: Backlog, Ready, In Progress, In Review, Staging QA, Done, Blocked. Keep the Issue as the source of truth for acceptance criteria.

## Pull request checklist
- One issue / one focused objective per PR where practical.
- Link issue and task detail document.
- Explain behavior changes and risks.
- Include screenshots/video for visual changes.
- Include tests and actual browser/device verification performed.
- Update docs when architecture or commands change.
- Do not claim browser testing that was not performed.

## Merge gates
- CI checks pass.
- No unresolved critical review comments.
- Acceptance criteria are verified.
- Staging deployment and manual review pass for gameplay/UI changes.
- Production promotion requires the configured GitHub Environment reviewer.

## Commit conventions
Use Conventional Commit prefixes: feat:, fix:, docs:, test:, chore:, refactor:, perf:. Keep commits focused and descriptive.
