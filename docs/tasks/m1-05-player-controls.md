# M1-05 — Third-Person Player Controls

- Issue: [#5](https://github.com/dhruvkpujara/Knowledge-Quest/issues/5)
- Dependencies: #4
- Goal: implement reliable WASD movement and mouse camera.

## Steps
1. Add a temporary player capsule/placeholder.
2. Capture keyboard input without intercepting text fields.
3. Implement frame-rate-independent movement.
4. Add mouse camera control with clear pointer-lock entry/exit.
5. Add ground/boundary collision behavior.
6. Add keyboard focus and pause handling.
7. Verify Safari and Chromium behavior.

## Acceptance criteria
- W forward, S backward, A left, D right.
- Camera orbit is stable and does not invert unexpectedly.
- Player cannot walk through island boundaries.
- Input is released safely on blur, pause, or pointer-lock exit.
