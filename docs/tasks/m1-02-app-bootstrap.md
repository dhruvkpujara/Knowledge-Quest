# M1-02 — React, Vite, and Three.js App Bootstrap

- Issue: [#2](https://github.com/dhruvkpujara/Knowledge-Quest/issues/2)
- Dependencies: #1
- Goal: establish the React/Vite shell and a maintainable Three.js lifecycle.

## Implemented modules
- `src/App.jsx`: application shell and status/UI boundary.
- `src/game/createGameScene.js`: scene lifecycle and renderer orchestration.
- `src/core/gameConfig.js`: declarative product configuration.
- `vite.config.js`: Vite and Vitest configuration.

## Acceptance criteria
- React application mounts with no console/page errors.
- Three.js renderer is created once per mounted app and disposed on unmount.
- ResizeObserver updates renderer size and camera projection.
- Device pixel ratio is capped.
- Lint, formatting, unit tests, browser smoke tests, and production build pass.
- No portal challenge gameplay is added at this stage.

## Verification
`npm ci --legacy-peer-deps`, `npm run lint`, `npm run format:check`, `npm test`, `npm run test:e2e`, and `npm run build`.
