# M1-05 — Third-Person Player Movement and Camera

- Issue: [#5](https://github.com/dhruvkpujara/Knowledge-Quest/issues/5)
- Dependencies: #4
- Goal: implement predictable WASD movement, mouse camera and portal interaction.

## Implemented modules
- `src/player/createPlayer.js`: low-poly humanoid placeholder with suit, head, arms, legs and backpack.
- `src/player/playerMath.js`: camera-relative movement, diagonal normalisation, island clamping, obstacle resolution and nearest portal detection.
- `src/game/createGameScene.js`: keyboard lifecycle, camera follow/orbit, pointer lock, drag fallback and E interaction.

## Steps
1. Add a visible player placeholder at the central plaza.
2. Capture W/A/S/D without intercepting typing controls.
3. Make movement camera-relative and frame-rate independent.
4. Normalise diagonal movement.
5. Clamp movement to the island and resolve tree collisions.
6. Add mouse pointer-lock look with drag fallback.
7. Release held keys on blur and clean up listeners on disposal.
8. Detect nearby portals and enter with E.

## Acceptance criteria
- W/S move forward/backward relative to camera.
- A moves left and D moves right.
- Diagonal movement is not faster than straight movement.
- Player cannot leave the island boundary or pass through tree collision zones.
- Mouse look works through pointer lock or drag fallback.
- E opens the nearby portal discovery panel only when within interaction range.
- Unit tests cover movement vectors, bounds, obstacles and portal proximity.
