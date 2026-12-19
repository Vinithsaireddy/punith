# Verification — 19 December 2026

Production build: `tsc -b && vite build` passed. npm dependency audit reported zero vulnerabilities at installation.

## Browser checks

All 19 Playwright checks passed on the updated interactive badge build.

- 360px, 768px, 1440px widths, each in light and dark mode.
- No document horizontal overflow, checked at each section.
- Zero axe violations in all six layout/theme combinations and the open command dialog.
- Cmd/Ctrl+K, search, arrow selection, Enter, Escape, Tab focus trap and return focus.
- Copy email with clipboard permission; project note expansion.
- Theme persisted across reload; system preference used initially.
- Theme initialized even with application JavaScript blocked; blocked localStorage handled.
- Reduced-motion rendering and normal-motion scroll reveal.
- Full-page screenshots visually inspected at all three widths.

## Interactive badge checks

- Supplied lanyard source integrated with work-history data.
- Pointer and keyboard flips, Escape to return, working back-face contact links.
- Reel pull/retraction, horizontal drag, mobile swipe and carousel dots.
- Optional Play/Pause tour, automatically stopped by badge interaction.
- Front/back axe checks in both themes at 360px, 768px and 1440px.
- Reduced-motion support and visible-face-only screen-reader content.
- The decorative barcode and QR-style graphic are retained from the source; they are not scannable contact codes.

## Lighthouse

Production preview, Chrome headless, Lighthouse mobile configuration. Standard four categories:

| Category | Score |
|---|---:|
| performance | 98 |
| accessibility | 100 |
| best-practices | 100 |
| seo | 100 |

Machine load and hosting can change scores. These are local lab results, not hosted-production measurements. Full HTML and JSON reports are included alongside this file.

## Remaining inputs

- Nippon India title, dates and impact, and Locobuzz end date need confirmation. Placeholders are visible rather than inventing facts.
- GitHub Pages deployment configured for https://vinithsaireddy.github.io/punith/.
