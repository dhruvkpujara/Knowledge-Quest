# M1-03 — 3D Scene, Camera, and Lighting

- Issue: [#3](https://github.com/dhruvkpujara/Knowledge-Quest/issues/3)
- Dependencies: #2
- Goal: create a stable 3D world foundation.

## Steps
1. Create scene, background, and fog.
2. Add a perspective camera with sensible framing.
3. Add hemisphere and directional lighting.
4. Configure capped device pixel ratio and shadow settings.
5. Start a single render loop.
6. Handle resize with ResizeObserver.
7. Dispose renderer, listeners, geometries, and materials on unmount.

## Acceptance criteria
- No blank canvas on supported WebGL browsers.
- Resize and unmount do not leak listeners or GPU resources.
- Frame loop is not duplicated by React remounts.
- Visual verification is recorded separately from unit tests.
