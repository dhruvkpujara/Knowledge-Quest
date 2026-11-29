# Quality Gates

## Required automated checks
1. Dependency installation completes.
2. ESLint passes with no errors.
3. Prettier check passes for application/config files.
4. Vitest unit tests pass.
5. Vite production build succeeds.
6. CodeQL scans JavaScript/TypeScript on pull requests, protected branches, and a weekly schedule.\n7. Browser smoke tests are added before the first interactive gameplay milestone.

## Required review checks
- Correctness against the linked Issue acceptance criteria.
- No broken imports, missing assets, or unhandled console errors.
- No unbounded animation loops or undisposed GPU resources.
- Responsive behavior checked at desktop and mobile viewport sizes.
- Safari checked for WebGL, pointer lock, keyboard input, and resize behavior where relevant.
- Question content and answer keys reviewed for accuracy.
- Economy rewards are idempotent and cannot be farmed through refresh/retry.

## Evidence policy
Report automated checks, browser automation, manual desktop testing, manual Safari testing, and live deployment verification separately. A passing build does not prove gameplay works. Never mark a task complete based only on code generation or compilation.

## Failure handling
A failing required check blocks merge. Fix the cause; do not weaken or remove the check just to obtain a green run. Document any intentionally skipped test with reason and a follow-up Issue.
