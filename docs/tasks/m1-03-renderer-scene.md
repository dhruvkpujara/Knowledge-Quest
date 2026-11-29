# M1-03 — 3D Scene, Camera, and Lighting

- Issue: [#3](https://github.com/dhruvkpujara/Knowledge-Quest/issues/3)
- Dependencies: #2
- Goal: provide a stable third-person 3D scene with a controlled render lifecycle.

## Implemented modules
- `src/game/createGameScene.js`: scene, perspective camera, renderer, lights, frame loop, resize observer, input lifecycle and disposal.
- `src/worlds/createKnowledgeHub.js`: Hub environment composition.
- `src/portals/createPortal.js`: portal meshes and label textures.

## Steps
1. Create scene background and distance fog.
2. Add perspective camera and hemisphere/directional lighting.
3. Configure tone mapping, capped pixel ratio and shadow map.
4. Start exactly one requestAnimationFrame loop.
5. Handle resize through ResizeObserver.
6. Dispose listeners, observer, animation frame, textures, materials, geometries and renderer.

## Acceptance criteria
- Renderer produces a visible canvas on supported WebGL browsers.
- Camera and renderer respond to container resizing.
- Scene loop is stopped and GPU resources are disposed on unmount.
- Browser smoke tests detect page exceptions and missing canvas.
- Automated and manual browser verification are reported separately.
