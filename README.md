# DECTOR — ZODIAC 4.0

**AI detects. Humans decide.**

Dector — ZODIAC 4.0 is a unified AI security and risk intelligence platform built on shared AI, computer vision, data analysis, and anomaly detection infrastructure. It brings five operational modules together under strict human-in-the-loop governance:

- **EDS** — Education Detection System (exam integrity monitoring)
- **SHL DEC** — Shopping and Shoplifting Detection (retail camera + self-checkout correlation)
- **POLI** — Police Intelligence System (authorized ID verification & officer-confirmed match alerts)
- **S-CAN** — Security Document Scanner (web & mobile document forgery inspection)
- **ANTI DEC** — Anti-Corruption & Financial Intelligence (cross-lingual screening & AML anomaly monitoring — *in active development*)

> **Note:** All interactive scenarios on this site are illustrative simulations (Concept UI) using strictly fictional data.

## Live Demo

- **Production (HTTPS):** https://abidguliyev01.github.io/dector-web/
- Press **`P`** (or click **Present** in the top bar) to launch 14-slide fullscreen Presentation Mode (`←` / `→` / `Space` to navigate, `1`–`5` to jump to modules, `?` for shortcuts, `Esc` to exit).

## Run Locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000/dector-web/ in your browser.

### Static Export Build

```bash
npm run typecheck
npm run lint
npm run build
```

The static site is exported to `/out` for GitHub Pages deployment.
