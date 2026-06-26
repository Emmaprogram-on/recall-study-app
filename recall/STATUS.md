# ReCall — Study App Status

---

## Latest Update — 2026-06-19
**What we worked on today:**

| Task | Status |
|------|--------|
| Reorganized pending items: moved Auth system and Onboarding flow into Milestone 10 (Future Considerations) | `done` |
| Built missing landing page sections: How It Works, Why ReCall, For Students, Contact, and Footer | `done` |
| Fixed dashboard stuck on loading when accessed via local network IP — added `allowedDevOrigins` to `next.config.ts` | `done` |

---

## Milestone 1: Foundation
**Core data structures, storage, and the spaced repetition engine.**

| Task | Status |
|------|--------|
| Data models (types.ts) — Subject, Topic, Card, ReviewLog, UserStats | `done` |
| localStorage abstraction (storage.ts) | `done` |
| SM-2 spaced repetition algorithm (spaced-repetition.ts) | `done` |

---

## Milestone 2: Challenge Engine
**Turning notes into active recall challenges.**

| Task | Status |
|------|--------|
| Card generation engine (card-generator.ts) — fill-in-blank, explain concept, true/false, short answer | `done` |
| Notes parser — extract key terms, facts, sequences from raw text | `done` |
| Card type router — decide which challenge type fits which content | `done` |
| OCR integration — upload image, extract text via Gemini 2.0 Flash | `done` |

---

## Milestone 3: Review System
**Daily review queue and session flow.**

| Task | Status |
|------|--------|
| Review session UI — show challenge, accept answer, rate difficulty | `done` |
| Queue builder — fetch due cards sorted by SM-2 schedule + interleaving | `done` |
| Session summary — cards reviewed, accuracy, time spent | `done` |
| Interleave mode — mix subjects intentionally within a session | `done` |

---

## Milestone 4: Feynman Mode
**Explain-and-critique workflow.**

| Task | Status |
|------|--------|
| Feynman mode UI — text input for topic explanation | `done` |
| Feynman analyzer (feynman-analyzer.ts) — detect gaps, undefined terms, skipped concepts | `done` |
| Critique display — highlight weak spots in plain language | `done` |

---

## Milestone 5: Notes Input
**Clean editor for raw study material.**

| Task | Status |
|------|--------|
| Notes editor per subject/topic | `done` |
| Subject/topic management (create, rename, delete) | `done` |
| Auto-save notes to storage | `done` |
| Generate challenges from saved notes (trigger card generation) | `done` |

---

## Milestone 6: Dashboard & Progress
**Streaks, mastery maps, and stats.**

| Task | Status |
|------|--------|
| Dashboard page — today's queue, streak counter, weekly stats | `done` |
| Daily streak tracker with persistence | `done` |
| Session log — challenges completed, time studied, accuracy over time | `done` |
| Subject mastery map — visual breakdown of strong/weak/due topics per subject | `done` |
| Mastery score per topic (derived from SM-2 performance) | `done` |

---

## Milestone 7: Polish & UX
**Quality-of-life improvements.**

| Task | Status |
|------|--------|
| Responsive layout for mobile | `done` |
| Light mode redesign — light background, blue accent (#2563eb) | `done` |
| Subject color palette update for light mode | `done` |

---

## Milestone 8: Landing Page
**Hero section, social proof, nav, and full scrollable sections.**

| Task | Status |
|------|--------|
| Navbar with logo(ReCall), nav links (Features, How It Works, Why ReCall, For Students, Contact), and Login/Sign Up buttons | `done` |
| Hero section — headline, subheadline, and two CTA buttons | `done` |
| Social proof row — avatar stack with "Used by over 5k students globally" text | `done` |
| Trusted universities logo strip (MIT, Harvard, Princeton, etc.) | `done` |
| Hero illustration — right-side graphic (Studying-pana.svg in /public) | `done` |
| Features section — app preview screenshot with feature intro | `done` |
| How It Works section — 4-step active recall workflow | `done` |
| Why ReCall section — value proposition with stats grid | `done` |
| For Students section — use-case cards (exam prep, language learning, self-study) | `done` |
| Contact / final CTA section and footer | `done` |

## Milestone 9: Dashboard Redesign
**Full-width Layout A with blue accent and clean stat icons.**

| Task | Status |
|------|--------|
| Replace centered layout with full-width dashboard that fills the entire screen | `done` |
| Update accent color from teal to `#2563eb` across all dashboard components | `done` |
| Hero banner — dark blue background, welcome text, daily goal ring, and 3 CTA buttons | `done` |
| 6-column stat row — streak, due today, reviewed today, total cards, study time, avg accuracy | `done` |
| Replace emoji icons in stat cards with clean SVG icons on a light blue `#eff6ff` background | `done` |
| "All caught up" banner with blue-tinted background | `done` |
| Weekly activity bar chart — blue for cards, amber for time (min) | `done` |
| Study streak heatmap grid — 50-dot grid with blue intensity scale | `done` |
| Card maturity bar — purple (New), amber (Learning), blue (Mastered) with subject mastery breakdown below | `done` |
| Upcoming reviews bar chart — 7-day lookahead | `done` |
| Recent sessions list — date, card count, study time, accuracy | `done` |

## Milestone 10: Future Considerations
**Not in initial scope, but worth noting.**

| Task | Status |
|------|--------|
| Auth system (user-provided, not in scope) | `pending` |
| Onboarding flow (user-provided, deferred) | `pending` |
| Backend / cloud sync | `pending` |
| Import/export (CSV, Anki) | `pending` |
| Collaboration features | `pending` |
| AI-powered card generation refinement | `pending` |

hybee001