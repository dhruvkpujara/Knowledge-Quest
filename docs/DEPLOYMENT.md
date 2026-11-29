# Deployment and GitHub Environments

## Intended URLs
- Staging: https://dhruvkpujara.github.io/Knowledge-Quest/staging/
- Production: https://dhruvkpujara.github.io/Knowledge-Quest/

## Branch flow
- Push/PR to staging: run CI; after merge, build and deploy to the /staging/ path.
- Push to main: run CI; then wait for approval in the production GitHub Environment before publishing to the production root.
- Pull requests: run quality checks and retain build artifacts; do not overwrite the public production site.

## One-time repository-owner setup
1. In Settings → Pages, set the source to Deploy from a branch, branch gh-pages, folder / (root).
2. In Settings → Environments, create staging (no required reviewers) and production (add the intended reviewer; enable required reviewers if available on the plan/repository visibility).
3. Protect main and staging with rulesets/branch protection: require pull requests, require both the Quality Gates check (Lint, format, test, and build) and CodeQL check (Analyze JavaScript and TypeScript), block force pushes, and prevent deletion. Keep main free of direct pushes.
4. Confirm Actions has permission to write repository contents so the deployment action can update gh-pages.
5. After the first successful staging deploy, verify the staging URL. After production approval and deployment, verify the production URL.

## Important limitations
GitHub Pages serves one site per repository. This workflow keeps staging under /staging/ and production at the site root on the same Pages site; it is not two independent hosting services. Staging content is publicly reachable. Do not put secrets, private test data, or unreleased confidential assets there.

The repository integration used to prepare files cannot configure repository Settings, required reviewers, Pages source, branch protection, or create a GitHub Projects board. Those are owner-level settings and must be completed in GitHub's web UI. The workflow references the named environments so they can be created/configured there.
