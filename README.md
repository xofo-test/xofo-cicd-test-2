# XOFO CI/CD test

A throwaway app for trying XOFO's CI/CD by hand (`docs/CICD_TEST_GUIDE.md` in XOFO).

- `public/` is the app: a static page, published as it stands.
- `npm start` serves `public/` on `PORT` (default 3000) for running it locally.
- `src/` and `test/` hold a little logic and its tests, run by `npm test`.
- `.github/workflows/ci.yml` runs the tests on every pull request: the required check `test`, which holds XOFO's Code Review.
- `.github/workflows/deploy.yml` is what XOFO starts to deploy. It publishes `public/` at the given commit to the
  environment's folder on GitHub Pages, with a `version.json` saying which commit and deployment is live:

| Environment | Address |
|---|---|
| QA | https://xofo-test.github.io/xofo-cicd-test-2/qa/ |
| Staging | https://xofo-test.github.io/xofo-cicd-test-2/staging/ |
| Production | https://xofo-test.github.io/xofo-cicd-test-2/production/ |
