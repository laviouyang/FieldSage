# Stage 13 — FieldSage SI: rename + new dashboard design (Version 2.0)

Date: 2026-12-09. Branch: `v2-redesign` (made from `v3`, because no branch called `v2` exists and
`v3` is the branch that already has the Version 2.0 prediction ranges and safety & privacy
features, which the brief says must stay). Not merged, not pushed.

**Rule #1 of the brief: every function stays the same.** This stage is a rename, a change of
user-facing wording ("AI" → "SI") and a new look. No feature, page, tool, API route, model file,
flag rule, forecast model, photo classifier, account logic or agent tool was changed or removed.
Details at the end ("Confirmation that no functions changed").

---

## 1. Rename to "FieldSage SI"

- Every name a user can see: page titles (`<title>` and per-page titles in `Site.jsx`), the
  sidebar, the phone top bar, the footer, logo link labels ("FieldSage SI home"), the homepage,
  About / How It Works / Sources / Login pages, "What's New in Version 2.0", error messages from
  the website and the backend, the agent's name and label, the downloaded data file
  (`fieldsage-si-my-data.json`), README, CLAUDE.md, docs/STATUS.md.
- Tagline: **"See field problems before they spread."**
- Footer: **"FieldSage SI · Version 2.0 · December 2026"** (with "© 2026 Yuanzhi Ouyang" beside it).
- The About page and the "What's New" card still say the app *was called* SpectralTurf AI (history).

**Left with the old name on purpose (renaming could break deploys or saved logins):**
the project folder and GitHub repository (`SpectralTurf`), Python modules, folders,
environment variables, database tables, API routes (`/api/ai/...` stays), `START_SPECTRALTURF.bat`,
the database file `spectralturf.db`, the browser storage key `spectralturf_token` (changing it
would log everyone out), code names such as `AskSpectralTurf.jsx` / `askSpectralTurf()`, the
router's internal event name, code comments and older docs.
**Render:** `render.yaml` has the service names `spectralturf-backend` / `spectralturf-frontend`
and the rewrite URL `https://spectralturf-backend.onrender.com` — left alone, as asked.

## 2. "AI" → "SI" in user-facing text

### Changed (labels and wording about FieldSage SI's own features)

Frontend:
| Where | Before | After |
|---|---|---|
| App tabs (sidebar / phone bar) | AI Check, AI Diagnosis | SI Check, SI Diagnosis |
| Panels | AI Weather Check, AI Priority Ranking, Photo AI Check, Ask TurfSage SI — Agent | SI Weather Check, SI Priority Ranking, Photo SI Check, Ask FieldSage SI — Agent |
| Weather check text | AI-estimated NDVI, AI expected …, AI expects …, AI estimate (not a measurement), "How sure is the AI?" | SI-estimated NDVI, SI expected …, SI expects …, SI estimate (not a measurement), "How sure is the SI model?" |
| What-If / My Fields | "what the AI model estimates", "Running the AI model…", "The AI checks each field…", "The AI only works April–October" | SI model / FieldSage SI |
| Region notices | "The AI model was trained only on…" | "The SI model was trained only on…" |
| Login / account text | "the AI checks and AI Diagnosis" | "the SI checks and SI Diagnosis" |
| Homepage | Satellite + AI Analysis, AI Weather Check, AI Priority Ranking, Weather AI, Photo AI, Photo AI Diagnosis, AI agent, "AI Model" (results table), "Every AI forecast / estimate" | SI everywhere (Weather SI, Photo SI, SI agent, SI Model, …) |
| How It Works | Satellite + AI Analysis, Ask the AI Agent, The Weather AI, The Photo AI, The AI Assistant | SI versions |
| About | Photo AI, AI checks, AI agent, "Checks on the AI", "how sure the AI is" | Photo SI, SI checks, SI agent, "Checks on SI Answers", "how sure the SI model is" |
| Sources | Weather AI, Photo AI, AI Assistant, "… AI Test Results" links | Weather SI, Photo SI, SI Assistant, "… SI Test Results" |
| Footer | "Photo AI results are preliminary", "Photo AI image features" | Photo SI |
| `index.html` description | "images and AI show…" | "images and the SI model show…" |
| Region data (`turfRegions.json`, `backend/turf_regions.json`, `scripts/make_turf_regions.py`) | "… and AI model were made from Denver-area fields" | "… and SI model …" |

Backend (text only; no logic):
| File | Changed text |
|---|---|
| `assistant.py` | System prompt: "You are "FieldSage SI", the assistant inside the FieldSage SI app"; all "TurfSage SI" → "FieldSage SI"; the tool labels "AI estimate …" → "SI estimate …" (and the prompt rules that name them); "photo check (AI)" → "photo check (SI)"; "the AI's answer did not pass …" → "the SI agent's answer …"; "The AI needed too many steps" → "The SI agent needed …"; "AI weather check" in the tool description → "SI weather check". |
| `predict.py` | LABEL "SI estimate based on satellite + weather history…", CLOUDY_LABEL "SI estimate, not a measurement", WHAT_IF_LABEL "Scenario estimate from the SI model…", PATTERN_NOTE "The SI model learned patterns…", and the messages "outside what the SI model saw in training", "No SI estimate…", "the SI model can't be trusted there", "budget for the SI check", "Excluded areas were NOT used for the SI check…", "The SI model has not been trained yet". |
| `ml/ranges.py` | The "how sure" sentence: "In tests on data the SI model never saw…" (the numbers are unchanged; they are read from the model file). |
| `limits.py` | "SI checks (weather check, What if?, My Fields)"; "Ask FieldSage SI questions"; "FieldSage SI has reached today's limit…". |
| `privacy.py` | "Questions to the SI agent…", "app": "FieldSage SI", file name `fieldsage-si-my-data.json`. |
| `photo_classifier.py` | LABEL "Photo check (SI): looks most like… — preliminary AI result". |
| `main.py`, `accounts.py`, `indices.py` | The app title / docstring name "FieldSage SI". |

Tests updated only where they compare visible text: `test_assistant.py` (2 strings),
`test_predict.py` (2 labels), `test_privacy.py` ("Checks on SI Answers"), `test_multipart.py`
(a check's description).

### Left as "AI" on purpose, and why

| Text | Where | Why |
|---|---|---|
| "**Preliminary AI result** — it can be wrong. Confirm with a turf expert before treating." | `PhotoCheck.jsx` (AI_DISCLAIMER), `photo_classifier.NOT_A_DIAGNOSIS`, the agent's required photo wording, `test_photo_classify.py` | Honest disclosure: the photo result comes from an AI model built on OpenAI's CLIP. It is also the exact safety wording the student and mentor approved on 2026-11-26, and the agent's answer checks require it. |
| "**AI-generated** explanation based on FieldSage SI data. Confirm in person." | label under every agent answer (`assistant.UI_LABEL`, `AskFieldSage.jsx`) | Honest disclosure: the answer text is written by Google's Gemini model. |
| "**AI Models**" heading (and its table-of-contents link) | Sources page | It is the disclosure list of the outside AI tools used: Gemini, OpenAI CLIP, and our own gradient-boosting model. |
| "Google Gemini", "OpenAI" / "CLIP ViT-B/32" | About, Sources, footer, agent panel | Names of real third-party products. |
| "SpectralTurf AI" | About ("called SpectralTurf AI before Version 2.0"), "What's New" card | The app's old name (history). |
| `/api/ai/...`, `AIWeatherCheck.jsx`, `ai_estimate`, `AI_DISCLAIMER`, `AI_CACHE_DIR`, ids like `aicheck`, `#weather-ai` | code | Code identifiers, file names, API routes and env variables must not change (brief). |
| Code comments, docstrings, older docs (`docs/STAGE_10…`, `STAGE_11…`, `STAGE_12…`, `HANDOFF.md`) | developer text | Not user-facing; they record what happened when. |

Note for judges: "SI" replaces "AI" as the *name of the app's features*. The app still says
plainly where AI models are used (photo disclaimer, "AI-generated" label, Sources → AI Models,
About → "What Is Sent to Gemini").

## 3. The new look

Direction: a calm, data-first "mission control" dashboard.

- **Layout.** The old top navigation bar is gone. On desktop a dark navy **left sidebar**
  (`SideNav.jsx`) holds the logo at the top, icons + labels for every page (Home, Features, How It
  Works, Sources, About) and, inside the app, the four tool tabs (Analyze, My Fields, SI Check,
  SI Diagnosis), with the account at the bottom. Between 761 and 1100 px it becomes a slim icon
  sidebar. On phones (≤ 760 px) it collapses to a slim top bar (logo + account) and a **bottom tab
  bar** (website: Home, How It Works, Sources, About, App; app: the 4 tools + Home).
- **App.** The map is now a **large card**; the tool/results panel sits **beside it** on the right
  (440 px; 380 px on tablets), with a header naming the open tab and a button to hide it. On phones
  the map card is on top and the panel stacks below it (the page scrolls). The account pop-up opens
  next to the sidebar. The map tells Leaflet when its size changes (ResizeObserver in `MapView.jsx`).
- **Cards.** 16 px rounded corners, soft shadows, generous spacing.
- **Colors ("Satellite Blue", tokens in `theme.css` :root):** background #F8FAFC, cards #FFFFFF,
  text #0B1D2A, muted text #5B6B7A, primary #2563EB, secondary #22C55E, warning #EAB308, danger =
  the existing red. **Data colors did not change:** NDVI/NDMI/inspection map pixels (made by the
  backend), the legends, the chart series (#125C49 dots, dashed line, gray range band), the photo
  bars and the region map.
- **Contrast.** `node scripts/check_contrast.mjs` checks 37 text/background pairs (15 new ones for
  the sidebar, tab track, pills and focus rings) against WCAG AA: all pass (lowest text pair 4.75:1).
  It is a calculation over the palette, not a screen-by-screen audit.
- **Fonts.** Space Grotesk for headings, Inter for text (Google Fonts). Numbers in stat cards and
  tables use tabular figures.
- **Homepage.** New hero: the tagline as a big headline, one sentence, a "Start an Inspection"
  button (plus "See How It Works") and the real Sentinel-2 preview; then a row of **4 tool cards**
  (Inspection, SI Weather Check, What-If Simulator, SI Diagnosis + Ask FieldSage SI); "What's New in
  Version 2.0"; a **3-step strip** (Satellite Image → SI Analysis → Clear Report). All earlier
  sections stay below (who it's for, grass regions, all features, test results, call to action).
  The old long intro paragraph moved under "Four Tools, One Field".
- **Results.** Big stat cards: Inspection Result (pill), Median NDVI, Low Pixels (the share of
  checked pixels notably less green than the field, = the pink layer; `inspection.low_fraction`),
  then smaller cards for image date, NDMI and clear pixels. Same numbers as before.
- **Risk pills.** Every risk level is a pill with an **icon + word** (`RiskPill.jsx`): High (warning
  triangle), Medium (eye), Low (check), Unknown (question mark); the inspection result as
  "Inspect: Most of Field / Inspect: Some Areas / No Area Stands Out / Not Enough Clear Data".
  Never color alone. Used in Results, SI Weather Check, My Fields ranking and What-If.
- **Controls.** One style for buttons (primary / secondary / ghost / danger), inputs, selects,
  sliders (custom track + thumb), tab tracks (map layer choice and the preview toggle) and toasts.
  Visible keyboard focus rings everywhere (blue on light, light blue on the dark sidebar).
- **Motion.** 150–250 ms transitions on hover and a short fade when a tab opens; all motion is
  switched off for `prefers-reduced-motion` (existing rule in `theme.css`).
- **Logo.** New original `frontend/public/logo.svg`: a green leaf inside a blue satellite orbit
  ring with a small satellite, on a white disc so it reads on the dark sidebar and on white. It is
  also the favicon. (The student's earlier `logo.png` is still in `frontend/public/`.)

New files: `frontend/src/SideNav.jsx`, `frontend/src/RiskPill.jsx`, `frontend/src/redesign.css`
(loaded last in `main.jsx`). Old CSS files were not deleted; the new file overrides them.

## Follow-up (2026-12-13, student request)

- "How It Works" is now **4 steps** everywhere: Draw Your Field → Satellite + SI Analysis (now also
  says the map highlights where to look first; the old step 3 "Inspect the Right Spots First" was
  folded into it) → Check a Photo → Ask the SI Agent. Same 4 steps in the homepage strip (it replaced
  the 3-step "Satellite Image → SI Analysis → Clear Report" strip) and on /how-it-works. 2 x 2 on
  medium screens, 1 column on phones.
- **"Version 2.0" removed from the website:** footer now "FieldSage SI · December 2026"; homepage
  section "What's New" (eyebrow "December 2026"); About says "formerly called SpectralTurf AI".
  (Code comments and docs still say Version 2.0; users don't see them.)

## Follow-up (2026-12-15): the rest of the repo renamed

Section 1's "left with the old name" list describes 2026-12-09. Since then the GitHub repository is
`FieldSage`, and `START_FIELDSAGE.bat`, `AskFieldSage.jsx` / `askFieldSage()`, the router event,
comments and older docs were renamed too. Still kept: `spectralturf.db`, the Render service names and
backend address, the two browser storage keys and the local folder name.

## Screenshots

`docs/redesign_screenshots/` (NOT committed: 12 PNGs, about 6 MB; git-ignored):
`before_*` / `after_*` × `home_desktop`, `home_desktop_full`, `app_empty_desktop`,
`app_analysis_desktop` (a real analysis of Village Greens South Park, image 2026-08-05) and
`home_mobile`, `app_mobile` (390 × 844). Made with headless Chrome against a throwaway database.

## Checks done (2026-12-09)

1. All backend tests, ml tests, frontend node tests and the build pass (counts in docs/STATUS.md).
2. Clicked through in Chrome on test ports (backend 8001 with a throwaway database, Vite 5175):
   sign up → app; place search; draw a rectangle; exclude a rectangle; save to My Fields; real
   analysis (2026-08-01..10 → image 2026-08-05) with every map layer (Inspection, NDVI, NDMI, True
   Color, None); inspection card + data quality; SI Weather Check (chart, range band, verdict "Weather
   explains this", next-week risk pill, "How sure is the SI model?"); What-If (field on the map +
   saved field, Low pills); SI Priority Ranking; photo upload (a synthetic grass picture → Uncertain,
   bars, disclaimer; the accounts database was byte-for-byte the same afterwards); Ask FieldSage SI
   with real Gemini (answers as "FieldSage SI", ranges quoted); Download My Data (file downloaded,
   then deleted); Show on Map from My Fields and from the account menu; delete a saved field; log
   out (🔒 on 3 tabs) and log in; Delete My Account with a wrong password (refused) and the right
   one (deleted, notice shown); About, How It Works, Sources, Home.
   Test account and database deleted afterwards.

**Not checked by hand:** a real phone (only a 390 px headless-Chrome screenshot), Safari/Firefox,
keyboard-only use of every screen, the "Take a photo" camera button, Render.

**Seen during testing, NOT caused by this stage and not fixed (Rule #1):** the backend sometimes
logs `sqlite3.ProgrammingError: SQLite objects created in a thread can only be used in that same
thread` when two SI Weather Check requests arrive at once (React's development mode sends every
request twice). It also happened in the "before" run, before any change. One of the two requests
then fails, and the panel can show "Could not reach the backend" until you press Check again.
Worth fixing in the backend later (with the student's OK).

## Confirmation that no functions changed

- No API route, request or response field was added, removed or renamed. Only text values
  (labels and messages) changed, as listed above.
- No model file, flag rule, threshold, forecast, range math, photo classifier or account logic
  changed. `accounts.py` changed only in its docstring title.
- The agent still has the same tools; only its name and label wording changed.
- Frontend: every component, tab, button and handler is still there and does the same thing.
  `App.jsx` only moved the tab buttons and account menu into the sidebar and put the map in a card
  beside the panel. `MapView.jsx` only gained a resize watcher. `Results.jsx` shows the same numbers,
  some as big cards. The risk level text is the same word, now inside a pill.
