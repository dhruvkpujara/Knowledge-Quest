# Knowledge Quest — Product Specification

## Vision
Create an inviting, polished 3D educational adventure where students learn by interacting with distinct game mechanics instead of completing a conventional quiz interface.

## Player and presentation
- Stylized-realistic 3D art direction.
- Third-person camera with mouse look and WASD movement.
- Single-player for the first release; keep gameplay systems modular so multiplayer can be considered later.
- Responsive browser experience, prioritising desktop Safari and Chromium, with mobile support planned and tested explicitly.

## World structure
The central Knowledge Hub contains four main portals. Each portal leads to a separate world with ten sequentially interconnected levels. After five successful challenges in a level, the exit portal activates. Entering it transitions to the next level. Level 10 completion awards the world finale and returns the player to the Hub. World progress is independent.

### Mathematics
Grade selection: 3–10. The player collects relevant operation symbols, then solves grade-appropriate questions. Content difficulty rises by level while remaining appropriate to the selected grade.

### Science
Grade selection: 3–10. Five coloured-liquid beakers are placed in each level. Each beaker is collected after the player correctly answers its science question. Content spans biology, physics, chemistry, and earth/environmental science according to grade.

### Logical Reasoning
Difficulty selection: Beginner, Intermediate, Advanced. The player answers a reasoning question to unlock a football shot, then must score against a fair goalkeeper AI. Five successful goals complete the level.

### Coding
Difficulty selection: Beginner, Intermediate, Advanced. The player arranges visual commands to guide a car around obstacles, reaches the goal, and answers a coding question. Five successful challenges complete the level. Concepts progress from sequences to loops, conditions, functions, algorithms, and debugging.

## Economy and customisation
- Currency: Knowledge Coins (KC).
- Award coins for first-time level completion and defined performance/milestone bonuses.
- Completing all ten levels in one world awards the largest world-completion bonus.
- Players may spend earned in-game coins on a deterministic reward-wheel animation. The exact cosmetic reward and price are shown before confirmation; the animation is a reveal only, not a random chance mechanic.
- No real-money purchases, loot boxes, chance-based paid rewards, or gambling-like mechanics. Prevent duplicate rewards from wasting a purchase and keep all rewards cosmetic and age-appropriate.
- Each world grants one exclusive full outfit on first completion: Math Master, Science Explorer, Logic Champion, and Code Master.
- The wardrobe supports preview, equip/unequip, and saved loadout.

## Achievements
Each completed world grants a trophy and a printable achievement certificate containing the player's chosen display name, world title, completion date, challenge count, and certificate identifier. Completing all four worlds grants a Grand Champion achievement/certificate.

## Learning quality
Every question has a stable ID, portal, grade/difficulty, level, topic, prompt, options where applicable, correct answer, explanation, and source/review status. Question sets must be age-appropriate, accurate, unambiguous, and checked before release. A wrong answer must not count as a successful challenge.

## Non-goals for the first milestone
No complete portal gameplay, account system, multiplayer, paid purchases, or final art asset production. First establish a stable renderer and project quality gates.
