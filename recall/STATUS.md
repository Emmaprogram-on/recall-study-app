# ReCall — Study App Status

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
| Responsive layout for mobile | `in_progress` |
| Light mode redesign — light background, blue accent (#2563eb) | `in_progress` |
| Subject color palette update for light mode | `pending` |
| Auth system (user-provided, not in scope) | `pending` |
| Onboarding flow (user-provided, deferred) | `pending` |

---

## Milestone 8: Future Considerations
**Not in initial scope, but worth noting.**

| Task | Status |
|------|--------|
| Backend / cloud sync | `pending` |
| Import/export (CSV, Anki) | `pending` |
| Collaboration features | `pending` |
| AI-powered card generation refinement | `pending` |