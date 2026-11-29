---
name: implement-one-task
description: Implement one Knowledge Quest GitHub Issue at a time with a small, reviewable diff.
---

# Implement One Task Skill

1. Read AGENTS.md, this skill, the linked Issue, its docs/tasks/ detail document, and relevant source files.
2. Confirm dependencies and acceptance criteria. If the issue is ambiguous, ask before coding.
3. Work on one focused branch named feature/<issue>-short-name, fix/<issue>-short-name, or chore/<short-name>.
4. Inspect the current implementation before editing. List the exact files expected to change.
5. Implement the smallest vertical slice that satisfies the task. Do not add placeholder interactions and call them complete.
6. Add/update tests alongside behavior. Keep data and gameplay logic independent from React/Three.js presentation where practical.
7. Run lint, format check, unit tests, and production build. Run relevant browser checks when available.
8. Fix failures at their source; do not disable tests or loosen rules without an approved reason.
9. Update the task detail document and roadmap status.
10. Open a PR that links the Issue, explains the change, lists verification evidence, and identifies untested areas.

## Completion report
State objective, files changed, implementation summary, exact commands and results, browser/device checks actually performed, remaining risks, and whether acceptance criteria are met. Never claim a commit, PR, or deployment unless the platform confirms it.
