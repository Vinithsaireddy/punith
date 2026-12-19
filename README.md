# Punith — personal profile

An editorial portfolio built with Vite, React, TypeScript, Tailwind CSS v4, and lucide-react. Fraunces and DM Mono are bundled locally, with no runtime font requests. Warm paper, dark ink, and a rust accent carry through both themes.

## Run locally

Use Node.js 22 LTS and npm.

```bash
npm ci
npm run dev
```

Open the URL Vite prints. Production build and preview:

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Put the **contents of this directory** at the root of your GitHub repository, including `.github/workflows/deploy.yml` and `package-lock.json`.
2. Push to `main` (or update the branch in the workflow).
3. In repository Settings → Pages, choose **GitHub Actions** as the source.
4. Run the “Deploy to GitHub Pages” workflow, or push a commit. The deployment job provides the site URL.

Vite uses `base: './'`, so generated asset URLs work at both `/` and `/repository-name/`. Navigation uses section anchors; there is no client router or special 404 requirement. The workflow builds with `npm ci` and `npm run build`, uploads `dist`, and publishes it with the official Pages actions. Repository: https://github.com/Vinithsaireddy/punith. GitHub Pages: https://vinithsaireddy.github.io/punith/.

GitHub project sites use the account's root `robots.txt` for crawling rules; the included permissive file is useful for root/custom-domain deployments and local audits.

## Structure and editing

- `src/lib/profile.ts`: name, role, three technical skills, social links, projects, and work history.
- `src/App.tsx`: sections, theme state, contact actions, and project note disclosure.
- `src/components/ui/popup-cards.tsx`: supplied source, with internals preserved unchanged. Motion parameters are passed by the caller. External CSS keeps keyboard-focused cards upright and disables motion for reduced-motion users.
- `src/components/ui/team-lanyard-rail.tsx`: supplied interactive component, adapted for larger work-experience badges. Retains spring physics, dragging/collisions, retractable reels, front/back flipping, mobile swipes and dots, keyboard controls, controlled props and autoplay. Supplied company logos replace team portraits, with initials as a loading/error fallback; all tones use the site accent. Accessible content follows the visible face, and extra stage space prevents reel clipping.
- `src/components/work-experience-rail.tsx`: maps work history to badge data and adds an optional Play/Pause tour. User interaction stops autoplay; reduced-motion preferences disable the tour and spring animations.
- `src/components/ui/command-palette.tsx`: native modal dialog, search, arrow-key selection, Enter activation, Escape dismissal, focus trapping and focus restoration.
- `src/index.css`: Tailwind import, semantic theme tokens, responsive layout, and reduced-motion rules.
- `components.json`: shadcn configuration. `@` resolves to `src` in both Vite and TypeScript; `@/components/ui` resolves to `src/components/ui`. No duplicate top-level components folder is needed.

You can add shadcn components with `npx shadcn@latest add <component>`. The project already contains its framework, Tailwind, TypeScript, alias, and utility setup.

The component showcase demo supplied with PopupCards is not used as the portfolio layout; its stock dance photos and blue lighting do not fit the requested design. Project visuals are lightweight CSS illustrations with no remote assets.

## Content to confirm

The supplied message says **Nippon India** is current, while the résumé says **Locobuzz, Jan 2024–Present**. The message takes precedence. Nippon's title, start date and impact, plus Locobuzz's end date, are deliberately marked as unconfirmed in the page. Edit these before publishing. Project metrics and education come from the supplied résumé; social links come from the message. The three technical skills are editable actual résumé skills rather than invented experience.

Salary details, the phone number, and the résumé file are not included in the public source or site.

## Theme and commands

A small synchronous script in `index.html` applies a saved theme (or the operating-system preference) before styles and React render. It catches blocked-storage errors. The React state follows the selected theme, and system changes are honored until an explicit preference is saved.

Press Cmd/Ctrl+K or use the keyboard button. Search for a section, theme, or email. Up/Down selects; Enter runs; Escape closes. The clipboard action reports failure with the email visible if permission is unavailable. GitHub Pages HTTPS supports the clipboard API.

## Verification

```bash
npx playwright install chromium
# In a separate terminal:
npm run preview -- --port 4173
# Then:
npm run test:e2e
```

To use an existing Chrome installation, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to its path. Tests cover 360px, 768px and 1440px in both themes; overflow; axe accessibility; keyboard commands; theme persistence; pre-React theme initialization; unavailable localStorage; clipboard; project disclosure; and reduced motion. The lanyard tests also cover pointer flipping, back links, keyboard selection, autoplay, reel extension/retraction, horizontal dragging, mobile swipes, and front/back accessibility in both themes.

Run Lighthouse against the production preview:

```bash
npx lighthouse http://localhost:4173 --only-categories=performance,accessibility,best-practices,seo --output=html --output-path=lighthouse.html
```

See `verification.md` for measured results. Lighthouse is a lab measurement, not a guarantee across hosts, machines, or future content changes.
