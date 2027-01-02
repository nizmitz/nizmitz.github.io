<div align="center">
  <img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Senior Cloud Infrastructure Portfolio

Professional portfolio of **Fattah Emir Yanuar**, a Senior Cloud Infrastructure Engineer specializing in architecting, automating, and securing high-availability hybrid and multi-cloud environments.

## 🚀 Overview

This repository contains the source code for my professional portfolio website, built with React and Vite. It is designed to be highly resilient, professional, and easy to deploy.

## 🛠 Features

- **Editorial Design**: A refined visual system built on Fraunces (display serif) and Instrument Sans, with a warm paper and teal color palette.
- **Multi-Format Résumé Export**: Generate International, Europass (EU), or Japan rirekisho résumés as PDF or Word — built client-side on click via lazy-loaded chunks, no server round-trip.
- **Cover Letter Generator**: A fillable form produces a matching cover letter alongside the résumé.
- **Single Content Source**: All copy — profile, experience, skills, certifications — lives in `src/data.ts` and feeds both the website and every generated document.
- **Prerendered**: The build renders the page to static HTML (`scripts/prerender.mjs`), so crawlers, link previews and applicant-tracking systems read the résumé without running JavaScript. React hydrates it in the browser.
- **Secure Headers**: `public/_headers` sets a Content-Security-Policy, Permissions-Policy and framing rules.
- **Automated Deployment**: GitHub Actions deploys to Cloudflare Workers static assets.

## 💻 Local Development

### Prerequisites

- Node.js 24 (or `nix develop`)

### Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Run the development server:**
   ```bash
   npm run dev
   ```

## 🧪 Quality & Testing

Ensuring code quality through automated checks:

- **Linting**: Run `npm run lint` to check for style and potential errors.
- **Testing**: Run `npm run test` for unit tests powered by Vitest.
- **CI/CD**: Pre-commit hooks via Husky ensure only quality code is committed.

## 🚀 Deploy

Pushes to `master` deploy to Cloudflare Workers (see `wrangler.jsonc` and `.github/workflows/deploy.yml`). The deploy job runs in the `production` environment, which only allows `master`. It reads the repo secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`, which `terraform-cloudflare` creates. Pull requests run lint, tests, the build and `wrangler deploy --dry-run`.

`npm run build` runs three steps: the client build, a server build of `src/entry-server.tsx`, and `scripts/prerender.mjs`, which writes the rendered HTML into `dist/index.html`. Preview the result with `npx wrangler dev`.

The link-preview card `public/og-image.png` is rendered from `scripts/og-image.html`; the command is in that file.

## 🔐 Security & Maintenance

- **SAST**: Regular dependency auditing via `npm audit` and `npm-check-updates`.

---
© 2026 Fattah Emir Yanuar. All rights reserved.
