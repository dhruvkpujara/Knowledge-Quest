---
name: qa-verification
description: Verify Knowledge Quest code quality, 3D lifecycle, gameplay invariants, and browser behavior without overstating evidence.
---

# QA Verification Skill

## Automated gates
Run npm run lint, npm run format:check, npm test, and npm run build. Run browser tests when the Playwright suite exists.

## 3D checks
- Renderer/canvas mounts once and is removed on unmount.
- Resize updates renderer size and camera projection.
- Animation loops, observers, listeners, geometries, and materials are disposed.
- Device pixel ratio is capped and rendering remains responsive.

## Gameplay invariants
- A level exit cannot activate before five successful challenges.
- Incorrect answers do not count as success.
- A world is complete only after all ten levels.
- A first-time reward cannot be granted twice after refresh/retry.
- Coin spending cannot create a negative balance or duplicate purchase.
- Owned/equipped cosmetics and certificates restore from valid save data.

## Browser evidence
Report Chromium automation, manual Chromium, manual Safari, mobile viewport, and live deployment as separate checks. A unit test or successful build is not proof of real browser gameplay. Record browser/version, viewport, steps, result, and screenshots/logs where available.

## Failure policy
A failed required check blocks completion. Record a reproducible failure and fix it. Do not suppress console errors or change assertions merely to pass CI.
