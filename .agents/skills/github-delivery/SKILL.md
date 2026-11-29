---
name: github-delivery
description: Follow the Knowledge Quest issue, branch, pull request, staging, and production release process.
---

# GitHub Delivery Skill

1. Every task starts from a GitHub Issue and its detail document.
2. Use focused feature/fix/chore branches; do not commit feature work directly to main.
3. Product work targets staging first. main receives a promotion PR after staging checks and manual review pass.
4. PRs must include Closes #N only when all issue acceptance criteria are complete.
5. Required CI checks must pass before merge.
6. Staging deployment is a public preview at /staging/; never put secrets or private data there.
7. Production deployment targets the site root and must wait for approval in the protected production Environment.
8. Record the deployment URL and verify the live site after release.
9. If repository Settings (Pages source, environments, reviewers, branch protection, Projects board) require owner action, document the exact steps; do not claim they were configured by editing workflow files.
10. Keep task docs, roadmap status, and PR description aligned.
