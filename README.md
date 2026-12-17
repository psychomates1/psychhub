# PSYCHHUB — Refined cinematic frontend

A responsive, static frontend preview for an independent and unofficial psychology student initiative.

## Included
- Teal and burnt-orange cinematic visual system with lighter, readable typography.
- Direct homepage entry; no opening intro/countdown.
- Refined navigation and responsive layouts for Home, Learn, Practise, Mind Lab, Community, Careers, Curriculum and About.
- Eight-semester course browser linking to the supplied original 83-page syllabus PDF.
- Demonstration interactions: sample flashcard flip, one sample quiz, local study checklist and basic reference formatter.
- Feature roadmap cards for student notes, previous papers, prediction papers, book library, research hub, psychology dictionary, case studies, experiments, study groups, noticeboard, gallery, events, student showcase and internships.

## Run locally
Open `index.html` in a browser, or upload the extracted `psychhub-refined` folder to Netlify Drop.

## Important limitations
This is a static frontend preview. No real accounts, uploads, shared notes, cloud saving, moderation, voting, live book catalogue, paper database, internship verification or admin dashboard are connected. Demonstration tools run locally in the browser and do not persist. Connect Supabase only after configuring authentication, database policies, storage access and moderation workflows.

## Source integrity
The supplied syllabus PDF is included unchanged. Course links open source pages rather than relying on potentially inaccurate automated transcription. The site clearly states it is independent and unofficial.

## Checks performed
HTML parser check, JavaScript syntax check and ZIP integrity check. Manual browser/device testing has not been performed in this environment.


## Updated reading room and Mind Lab
- Added a searchable catalogue linking to legally free/open psychology learning resources (OpenStax, NOBA, Open Textbook Library, OER Commons).
- Added three local browser games: memory sequence, attention counting, and word-colour interference. These are educational demonstrations, not validated psychological tests.
- Games run locally; no scores or personal data are transmitted.
- Student uploads, accounts, shared decks, and admin moderation still require a backend.

## Expanded book library
The reading room now separates academic psychology resources from psychological fiction and thriller novels. It includes searchable/filterable book cards with cover-image lookups, short descriptions, authors, and links to open-access texts, public-domain editions, library directories, or book-finding pages. Commercial fiction links are discovery links, not free full-text claims. Cover images are loaded from Open Library's Covers service; if a cover is unavailable, a branded fallback appears. The catalogue is a curated starter collection, not a complete library, and availability/rights remain with the linked providers.


Phase 7 adds local-first flashcards, a multi-question quiz, a study planner and an APA-style reference formatter. Progress remains in browser local storage and is not account-synced. See PHASE-7-LEARNING-TOOLS.txt.


## Psychology Dictionary
A searchable A–Z dictionary with 143 terms from the supplied student-edition DOCX is available at `#dictionary`.
