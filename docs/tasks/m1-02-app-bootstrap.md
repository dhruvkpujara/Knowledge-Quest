# M1-02 — React, Vite, and Three.js App Bootstrap

- Issue: [#2](https://github.com/dhruvkpujara/Knowledge-Quest/issues/2)
- Dependencies: #1
- Goal: establish a minimal working app without adding portal gameplay.

## Steps
1. Confirm Node LTS and package manager policy.
2. Configure React and Vite.
3. Add Three.js as the rendering dependency.
4. Create the React entry point and app shell.
5. Add renderer mount/unmount lifecycle and responsive resize handling.
6. Add ESLint, Prettier, and Vitest scripts.
7. Add a basic product-configuration unit test.

## Acceptance criteria
- Install, lint, formatting, tests, and production build pass.
- Scene canvas mounts and disposes cleanly.
- Resizing updates camera aspect and renderer dimensions.
- No gameplay systems are added prematurely.

## Verification
Run npm install, npm run lint, npm run format:check, npm test, and npm run build; then inspect the running app in Safari and Chromium.
