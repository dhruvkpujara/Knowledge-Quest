# Technical Architecture

## Technology baseline
- React + Vite + JavaScript for application and UI.
- Three.js for rendering and scene composition.
- Rapier may be introduced when player/vehicle physics requires it; do not add physics before a tested need exists.
- GLTF/GLB assets for authored 3D models.
- Vitest for unit tests; Playwright for browser-level tests when the browser harness is introduced.
- LocalStorage for the first local single-player save; versioned schema and migration boundary required. Add a backend only when accounts/cloud saves are approved.

## Architectural boundaries
- core/: application lifecycle, renderer, scene and camera services.
- player/: character input, movement, animation and interaction.
- worlds/: Hub and four world scene compositions.
- portals/: reusable portal state, activation and transition orchestration.
- gameplay/: subject-specific challenge mechanics.
- learning/: question schema, selection, validation and explanations.
- progression/: challenge/level/world state, XP, coins and achievements.
- economy/: ledger, rewards, spins and prices.
- customization/: inventory, wardrobe and outfit loading.
- certificates/: certificate data and printable export.
- ui/: menus, HUD, profile, shop and feedback.
- data/: declarative level, question, reward and outfit definitions.

## State ownership
Gameplay systems emit domain events (challenge-succeeded, level-completed, world-completed, reward-granted). Progression is the authority for unlock state. Economy is the authority for coin balance and transactions. Inventory is the authority for owned/equipped cosmetics. UI reads state and dispatches user intent; it must not independently award currency or unlock levels.

## Portal progression invariant
A level exit is unavailable until exactly five successful challenges have been recorded for that level. A level completion and first-time rewards must be idempotent. World completion is granted only after all ten levels are completed. Each world has independent grade/difficulty and progress keys. Portal transitions must not silently skip or reset levels.

## Knowledge Coins invariant
Use an append-only transaction ledger with unique transaction IDs and source completion IDs. Balance is derived from ledger entries. A first-time completion can grant its reward once only. Spending must be atomic with inventory/reward grant. Replays may grant limited performance rewards only if explicitly configured and cannot enable unlimited farming.

## Future multiplayer boundary
Do not add networking in the first release. Keep domain state transitions separate from rendering and input. Do not assume LocalStorage is authoritative for competitive multiplayer; server-authoritative progression and economy would be required before multiplayer launch.

## Performance principles
Load only the active world and shared assets. Reuse geometries/materials, dispose GPU resources on world unload, cap pixel ratio, avoid per-frame allocations, and profile on Safari. Accessibility and reduced-motion preferences apply to UI transitions.
