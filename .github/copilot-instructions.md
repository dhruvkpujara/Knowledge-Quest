# Copilot Instructions — Knowledge Quest

Follow the repository root AGENTS.md and the relevant skills in .agents/skills/ before making changes. Every task must be linked to a GitHub Issue and a detail document under docs/tasks/.

Preserve the approved architecture: React + Vite + Three.js; stylized-realistic 3D; third-person WASD and mouse camera; single-player first; four independent worlds; grade selection for Mathematics/Science (3–10); difficulty selection for Reasoning/Coding; ten sequential portal-linked levels per world; five successful challenges per level; Knowledge Coins, cosmetic spins/clothing, world-exclusive outfits, trophies, and certificates.

Keep domain logic independent of Three.js rendering. Do not let UI components award coins or unlock levels directly. Require tests and truthful verification reports. Never bypass a failing quality gate to make CI green.
