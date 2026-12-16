# Playwright POM Boilerplate

A ready-to-run **Playwright** Page Object Model (POM) starter with TypeScript.

## ✅ Prerequisites
- Node.js 18+

## 🚀 Setup
```bash
npm install
npm run install:browsers
# optional: set base url
export BASE_URL="http://localhost:3000"
```

## ▶️ Run
```bash
# headless
npm test

# UI Mode
npm run test:ui

# Show last report
npm run report
```

## 📁 Structure (POM)
- `pages/` — Page Objects
- `tests/e2e/` — Specs grouped by feature
- `fixtures/` — Test data (json)
- `utils/` — Helpers
- `reports/` — HTML report & artifacts

## 🧩 What’s included
- TypeScript config
- Multi-browser config (Chromium, Firefox, WebKit)
- HTML reporter
- Sample login & dashboard tests using POM

## Author

[BABOR-AIQA](https://github.com/BABOR-AIQA)
