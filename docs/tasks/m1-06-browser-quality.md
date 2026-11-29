# M1-06 — Browser Smoke Tests and Accessibility

- Issue: [#6](https://github.com/dhruvkpujara/Knowledge-Quest/issues/6)
- Dependencies: #2
- Goal: establish a reliable browser-level smoke test before interactive gameplay.

## Steps
1. Add Playwright and browser installation to CI.
2. Verify the app title and root mount.
3. Verify a canvas is present when WebGL is available.
4. Capture console errors and page exceptions.
5. Add viewport smoke coverage for desktop and mobile sizes.
6. Add reduced-motion and keyboard-accessibility checks for the UI shell.

## Acceptance criteria
- CI browser test passes on pull requests.
- Failures upload Playwright report and traces.
- Browser automation is not misreported as manual Safari testing.
