# M1-06 — Browser Smoke Tests and Accessibility

- Issue: [#6](https://github.com/dhruvkpujara/Knowledge-Quest/issues/6)
- Dependencies: #2
- Goal: verify the app shell and Knowledge Hub in a real headless Chromium browser during CI.

## Implemented modules
- `playwright.config.js`: Chromium browser configuration with software WebGL for CI.
- `tests/e2e/knowledge-hub.spec.js`: desktop and mobile viewport smoke tests.
- `package.json`: `test:e2e` script.
- `.github/workflows/ci.yml`: browser installation, smoke test execution and diagnostic artifact upload.

## Acceptance criteria
- Browser tests verify the app title, all four portal labels and rendered canvas.
- Mobile viewport test verifies the learning portal interface and canvas.
- Page exceptions fail the test.
- Playwright traces, screenshots and HTML report are retained when available.
- Automated Chromium tests are not described as manual Safari verification.
