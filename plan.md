# EduMind AI — Build Plan

## Product scope

Build EduMind AI as a responsive hackathon MVP for Classes 9–12 that tells one coherent student journey: open the platform, explore a Biology learning dashboard, attempt a Genetics quiz, see topic mastery update from the actual answers, receive a targeted next step, and use an AI-style tutor for a focused explanation. The supplied brief makes adaptive, evidence-based learning—not a static mock dashboard—the central differentiator.

The first release will include a landing page, a clearly labeled interactive demo entry, a student dashboard, and navigable learning workspaces for Courses, AI Tutor, Quiz Center, Learning Gaps, Study Planner, Smart Notes, Flashcards, Mock Tests, Analytics, Achievements, and Settings. Include a compact Admin overview as a clearly marked demo-only management view. A small seeded Class 12 Biology profile provides a useful first-run experience; the student can reset it. Persist demo profile preferences, quiz attempts, mastery, study plan check-offs, and flashcard review state in browser local storage, with a versioned storage key and a reset action. The adaptive engine will calculate per-topic mastery from saved attempts (weighted by recency and difficulty), surface weak concepts, and recommend a relevant next action. Do not claim an experimental learning score is IQ or validated intelligence.

Tutor and content-generation interactions will use a server route with an optional server-side OpenAI-compatible provider credential. If no key is present, the app will use a small transparent educational fallback that remains functional; UI copy must distinguish demo responses from a configured AI provider. API keys are never sent to client code. This MVP does not claim secure production authentication, a shared PostgreSQL database, real PDF extraction, email/push reminders, or a production admin permission system. Demo access is not a real account system. Document these limits and the path to add managed auth/database and provider credentials in README.

## Technical approach

Use Next.js App Router, TypeScript, React, and Tailwind CSS in the flexible project scaffold. Use typed domain modules for question sets, mastery scoring/recommendations, demo seed data, and versioned local persistence. Build reusable application shell, navigation, KPI cards, progress visualizations, empty/loading/error states, and responsive components. Use Lucide icons where appropriate and lightweight CSS/SVG charts rather than adding heavy chart dependencies unless the project scaffold already provides them. Keep browser-only storage access behind client-side hooks/components; server components and API routes must not read local storage.

Recommended project structure:

- `app/` — landing page, grouped dashboard routes, API route, global styles and metadata.
- `components/` — responsive shell, navigation, dashboard cards, topic/progress visuals, tutor and quiz UI.
- `lib/` — typed student/domain data, quiz evaluation, mastery and recommendation engine, demo persistence helpers, AI provider/fallback logic and validation.
- `public/` — route manifest, favicon and static assets.
- `README.md`, `.env.example`, `.gitignore`, and `package.json` — setup and reproducibility, including GitHub Codespaces instructions.

Use browser local storage as the MVP's data store and a Next.js server endpoint for any optional provider call. Validate incoming API requests, set safe length limits, and return a clear fallback/error response when provider configuration is absent or fails. Add unit tests for pure scoring/recommendation logic if the available project tooling supports them without disrupting the Codespaces setup.

## Visual design

### Design alternatives

- **Chosen — Futuristic dark learning cockpit (0.07):** a calm ink-blue canvas with vivid violet/cyan learning signals and a warm coral accent; designed for focused study rather than a generic AI control panel.
- **Premium light editorial (0.06):** white paper surfaces, cobalt typography and restrained lavender for a classroom-friendly feel.
- **Hybrid chapter atlas (0.04):** a light reading canvas with a dark, immersive analytics and focus mode.

### Chosen direction: Futuristic dark learning cockpit

- **Design movement:** contemporary Swiss information design blended with restrained neo-futurist product interfaces.
- **Core principles:** show the next useful study action before the full metric inventory; make progress legible without ranking students; pair every weakness signal with a concrete practice path; keep interactive controls calm and obvious.
- **Color philosophy:** deep navy/ink frames the app as a focused study space; violet marks AI guidance and personalized paths; cyan indicates measured progress; soft coral is reserved for due revisions or attention—not failure. Use high-contrast text and avoid using color alone to convey status.
- **Layout paradigm:** asymmetric two-rail dashboard—narrow persistent navigation on desktop, a broad content canvas with an offset “next best step” feature panel, and a compact bottom/slide-in navigation on small screens. Keep top-level metrics in a compact horizontal ribbon, not a uniform card wall.
- **Signature elements:** a luminous “learning orbit” progress ring for the illustrative PLIS; topic mastery bars with calm status labels and subtle colored end caps; a violet/cyan halo around the single recommended next step.
- **Interaction philosophy:** visible results follow user actions immediately; each quiz answer produces specific feedback and updates mastery; side navigation preserves the current student context; include accessible focus, reduced-motion support, and clear undo/reset affordances.
- **Animation:** short, subtle opacity/translate transitions for route content and progress fills; no endless pulsing; respect `prefers-reduced-motion`; animate counters only when the value changes due to an actual saved attempt.
- **Typography:** use a clean sans display face (e.g. Geist/Inter) for headings and UI, with a readable system sans fallback for all content. Establish a clear scale: compact uppercase section eyebrow, strong 30–40px page title, 20–24px panel title, 14–16px body, 12–13px labels; preserve comfortable line height for learning material.
- **Brand essence:** a practical adaptive learning companion for secondary students that turns evidence of mistakes into the next useful lesson; **curious, supportive, precise**.
- **Brand voice:** encouraging and evidence-led, never judgmental. Example lines: “Your next step is already clear.” and “Genetics needs a little more practice—not a perfect score.”
- **Wordmark & logo:** “EduMind” wordmark with “AI” in a violet-to-cyan treatment; a custom simple open-book/brain orbit mark drawn as an inline SVG or CSS icon, not a default sparkle glyph.
- **Signature brand color:** electric violet `#8B5CF6`, balanced by midnight navy `#0B1020` and bright learning cyan `#48D6E8`.

## README and Codespaces delivery

Write a complete English `README.md` that describes the product and truthful MVP scope; lists prerequisites; gives exact GitHub Codespaces launch steps and terminal commands; covers local Node/npm setup; documents environment variables and server-side key handling; explains the demo journey, sample data, persistence and reset; lists routes and project structure; includes build/lint/test commands that actually exist; provides common troubleshooting guidance; and separates current functionality from production roadmap. Include the standard “Code” → “Codespaces” → “Create codespace on main” workflow and how to expose the running port through the Codespaces Ports tab when prompted.

## Demo video

After the actual UI is built, produce one short landscape English YouTube demo/teaser clip. Free-plan video generation permits one five-second MiniMax H3 clip; treat this as a brief channel teaser, not a full walkthrough. Base it on the real product identity and avoid fabricated performance claims or tiny, garbled interface text. Use an opening hook about a student’s weak Genetics topic, show learning mastery shifting into a specific practice recommendation, and end on EduMind AI / “Learn Smarter. Improve Faster. Unlock Your Potential.” Keep spoken English concise and generate audio; supply the final MP4 and, if feasible within the video tool output, keep the delivered project assets separate from the app source.

## Delivery structure

The main routes comprise `/`, `/register`, `/login`, `/dashboard`, and the dashboard workspaces under `/dashboard/*`, plus `/admin`. Provide a `public/manus-routes.json` manifest synchronized to the implemented page routes before starting the dev server. The application must run in the managed Preview and from GitHub Codespaces using a documented `npm install`/`npm run dev` flow. Save application and README changes to the project's canonical remote checkpoint when ready; do not claim public deployment unless publication succeeds.
