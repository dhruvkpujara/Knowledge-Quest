# M1-07 — GitHub Pages Staging and Production

- Issue: [#7](https://github.com/dhruvkpujara/Knowledge-Quest/issues/7)
- Dependencies: #1 and #2
- Goal: publish a public staging preview and gate production releases.

## Intended flow
- staging branch deploys to /staging/ automatically after CI.
- main branch deploys to the site root only after the production environment approval.
- Pull requests run CI and retain build artifacts without replacing the public site.

## Acceptance criteria
- Vite base path is correct for both destinations.
- Pages source points to gh-pages branch root.
- staging and production environments exist.
- Production environment has the chosen reviewer configured.
- Both URLs are checked after deployment.

## Owner setup
Follow docs/DEPLOYMENT.md for Pages source, environments, branch rules, and Actions permissions. These repository Settings cannot be applied by the file-writing integration.
