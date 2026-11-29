# M1-04 — Floating-Island Greybox

- Issue: [#4](https://github.com/dhruvkpujara/Knowledge-Quest/issues/4)
- Dependencies: #3
- Goal: block out a walkable central Knowledge Hub with four portal destinations.

## Implemented modules
- `src/worlds/createKnowledgeHub.js`: island body, grass surface, rock underside, central plaza, floating crystal, trees, stone paths and portal placement.
- `src/portals/createPortal.js`: reusable portal frame, energy disc, emissive ring and world label.

## Steps
1. Define a consistent island scale and safe radius.
2. Build layered island top, earth body and rocky underside.
3. Add central spawn plaza and Knowledge Crystal landmark.
4. Place Mathematics, Science, Logical Reasoning and Coding portals around the island.
5. Connect the plaza to portals with stepping-stone paths.
6. Add simple tree obstacles and collision radii.

## Acceptance criteria
- All four portals are physically represented in the 3D scene.
- Portal colours and labels distinguish the worlds.
- Player spawn and paths are readable from the third-person camera.
- Island boundary and tree obstacles are represented in movement collision data.
- The greybox remains lightweight enough for browser testing.
