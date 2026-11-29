---
name: knowledge-quest-architecture
description: Apply Knowledge Quest's approved product and technical architecture when planning or changing game systems.
---

# Knowledge Quest Architecture Skill

1. Read AGENTS.md, docs/PRODUCT_SPEC.md, and docs/ARCHITECTURE.md before proposing structural changes.
2. Preserve the boundaries between core renderer, player, worlds, portals, gameplay, learning, progression, economy, customization, certificates, UI, and declarative data.
3. Treat each world as an independent progression track with ten sequentially connected levels.
4. Enforce five successful challenges before a level exit can activate.
5. Make first-time level/world rewards idempotent. Use unique completion IDs and a transaction ledger for Knowledge Coins.
6. Keep cosmetics cosmetic. Reward-wheel animations must reveal a guaranteed, pre-disclosed item; do not add random chance purchases, loot boxes, real-money purchases, or gambling-like mechanics.
7. Keep multiplayer out of the initial scope. Avoid designs that make later server-authoritative state impossible.
8. Prefer data-driven level/question/reward definitions and reusable systems over copied per-level code.
9. Document architecture changes and update the roadmap before broad refactors.

## Required output when planning
- Current system boundary.
- Proposed change and affected modules.
- Data/state ownership.
- Failure and migration considerations.
- Tests and acceptance criteria.
