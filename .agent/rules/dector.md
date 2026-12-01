# Dector — ZODIAC 4.0 Project Rules

Role: Senior product designer and principal front-end engineer building a presentation-grade web application for "Dector — ZODIAC 4.0". Work to the standard of award-winning sites (Awwwards, Linear, Palantir, Vercel, Apple product pages).

## PRODUCT
Dector is an AI-powered security and intelligence platform that identifies security weaknesses, detects suspicious activity, analyses human behaviour and verifies information using AI and computer vision. It serves educational institutions, commercial environments, law enforcement, document verification and financial systems. One central platform, five modules on shared AI infrastructure:

1. **EDS (Education Detection System)**: exam control and academic integrity. Compact 360-degree cameras monitor exam rooms; detects suspicious movement and communication, unauthorized devices; real-time monitoring; incident reports. Example: a student repeatedly communicates with another student, the system flags it and notifies the professor for verification.
2. **SHL DEC (Shopping and Shoplifting Detection)**: retail security. Tracks customer movement, identifies products picked up and potentially concealed, links camera observations with self-checkout systems, alerts security and identifies the checkout location. Example: a customer takes a product without scanning at self-checkout number 7; the system links camera and checkout data and alerts security.
3. **POLI (Police Intelligence System)**: helps authorized officers verify identity from official ID documents, query authorized government and police databases, retrieve relevant criminal record information, identify potential matches through camera-based identification, and display alerts. Camera-based identification requires lawful authorization and human confirmation before any action is taken.
4. **S-CAN (Security Document Scanner)**: web and mobile. Detects counterfeit government documents, verifies diplomas and medical certificates, analyses QR codes and security features, finds structural inconsistencies, generates verification reports. Example: an uploaded medical certificate is analysed (visuals, QR, issuer, records) for forgery indicators.
5. **ANTI DEC (Anti-Corruption and Financial Intelligence)**: Anti Corrupt screens people and organizations against court orders, law-enforcement documents, public media and international databases across languages, and flags bribery indicators. Anti ML monitors unusual card-to-card transfers, abnormal frequency and amounts, and behaviour vs risk indicators, and produces compliance reports. Example: declared income $9,000/month but $15,000/month arrives from unexplained sources; the system flags it, generates a risk report and requests documentation through compliance. Status: analytical tools are still evolving (show this honestly as "In active development").

- **Architecture**: DECTOR ZODIAC 4.0 (central AI security intelligence platform) > five modules > Shared AI Infrastructure (Artificial Intelligence, Computer Vision, Data Analysis, Anomaly Detection, Security Intelligence) > Security and Risk Intelligence (Detection, Evidence, Alerts, Reports, Human Verification).
- **Vision**: a unified AI security ecosystem that finds weaknesses and threats across industries; make security systems smarter, more proactive and more effective rather than relying only on human monitoring.
- **CORE MESSAGE**: AI detects. Humans decide. Every module ends in human verification. Reflect this visually and in copy everywhere.

## TECH STACK
- Next.js (App Router) + TypeScript (strict) + Tailwind CSS
- Framer Motion (UI), GSAP + ScrollTrigger (scroll scenes), Lenis (smooth scroll)
- Inline SVG and Canvas for overlays, graphs and diagrams. No heavy dependencies.
- `next/image` and `next/font`, self-hosted fonts.

## DESIGN SYSTEM (strict)
- **Palette**: black `#000000` / `#0A0A0A` surfaces, white `#FFFFFF` text, greys `#A1A1A1` / `#6B6B6B` / `#1F1F1F` for hierarchy and borders. One accent: signal red `#FF2D2D`, ONLY for critical moments: alerts, flagged events, live indicators, key numbers, primary CTA hover. If red covers more than ~5% of a screen, reduce it.
- **Gradients**: No gradients except subtle black-to-`#0A0A0A` depth and a faint red glow behind alerts.
- **Typography**: one grotesk display font (Space Grotesk or Inter Tight) + JetBrains Mono for data, labels and HUD text. Large, tight-tracked fluid headlines, small uppercase mono labels.
- **Visual language**: control-room / intelligence-dashboard. Thin 1px lines, corner brackets, bounding boxes, confidence labels ("person 0.93"), timestamps, case IDs, scan lines. Restrained and elegant, never gimmicky.
- **Module identity**: Each module gets a mono code tag (`EDS`, `SHL`, `POLI`, `S-CAN`, `ANTI`) used consistently as its identity, no per-module colors.
- **Layout**: 12-column grid, max width 1440px, generous whitespace.
- **Motion**: purposeful, 60fps, `cubic-bezier(0.22, 1, 0.36, 1)`, animate `transform` and `opacity` only, respect `prefers-reduced-motion`.
- **Logo**: white chevron icon on black, icon only, no wordmark beside it. Same icon as favicon. Brand text appears only as "DECTOR" in mono caps where needed.

## ETHICS AND HONESTY RULES
- All demos are clearly labelled "Illustrative simulation" or "Concept UI".
- Use only fictional people, names, ID numbers and records. Never show a real person's data. Blur or abstract any face-identification visuals.
- Never invent performance claims (accuracy %, customer names, awards). Use clearly marked placeholders in `/data/content.ts`.
- For POLI and ANTI DEC always show the human-verification and lawful-authorization step in the UI.

## QUALITY BARS
- Lighthouse 95+ (Performance, Accessibility, Best Practices, SEO).
- Responsive 360px to 2560px, keyboard navigable, WCAG AA, semantic HTML, alt text, visible focus, no layout shift, lazy-loaded media.
- Clean architecture: `/components`, `/sections`, `/modules` (one folder per module demo), `/lib`, `/data` (all copy and fake data in typed files). No dead code, no lorem ipsum.
- Before finishing any task: lint, typecheck, build, fix all errors, open the app in the browser, verify at mobile, tablet and desktop widths, provide screenshots as artifacts.

## WORKFLOW
For every task:
1. Short plan
2. Implement
3. Self-review against these rules
4. List what you verified

Do not add features outside the brief. Ask only if truly blocked.
