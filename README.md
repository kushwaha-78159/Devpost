# EduMind AI — Adaptive Learning Intelligence

**Learn Smarter. Improve Faster. Unlock Your Potential.**

EduMind AI is a responsive Class 9–12 learning companion. This hackathon MVP demonstrates the idea that each student should get a different next step: quiz answers update topic-level mastery, the weakest concept drives a practice recommendation, and the student can explore a tutor, planner, notes, flashcards, analytics, and a mock quiz.

> **MVP honesty:** This is a working demo, not a production education service. The demo profile and learning data are stored in the current browser only. The register/login screens do not create secure accounts. No shared PostgreSQL database, production roles, external reminders, or real PDF extraction are configured. The initial tutor works without a key using a small educational fallback; an optional server-side OpenAI or Gemini key can enable live responses. Sample dashboard data is illustrative, not evidence of learning gains. PLIS is an experimental progress indicator, not IQ or a clinically validated intelligence score.

## Quick start — GitHub Codespaces

1. Push this project to a GitHub repository (or open the repository where it already lives).
2. On GitHub, open the repository and choose **Code → Codespaces → Create codespace on main**. If your default branch has another name, create the Codespace from that branch instead.
3. Codespaces reads `.devcontainer/devcontainer.json`; its `postCreateCommand` installs packages with `npm install`. Wait for the post-create setup to finish. If you opened the Codespace before adding the devcontainer or package files, run the install step manually in the integrated terminal.
4. In the Codespaces terminal, start Next.js:

   ```bash
   npm run dev
   ```

5. When Codespaces detects port `3000`, open the **Ports** tab and click the forwarded URL (or accept the open-browser prompt). If it is not detected automatically, use **Forward a Port**, enter `3000`, then open the port's local address in the browser.
6. Start at `/`. Select **Explore the demo** to open `/dashboard`, or visit `/dashboard/quizzes` to try the adaptive Genetics quiz. Stop the dev server with `Ctrl+C` in the terminal.

If the Codespace has no lockfile yet, `npm install` generates `package-lock.json`; commit the lockfile and subsequent dependency changes so other Codespaces receive the same dependency tree.

## Run locally

Prerequisites: Node.js 22 LTS (Node 20.9 or later is required by the selected Next.js release), npm 10+, Git, and an internet connection for the first dependency installation.

```bash
git clone <your-repository-url>
cd edumind
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). For a production-style local build:

```bash
npm run typecheck
npm test
npm run build
npm start
```

`npm run dev` starts the development server. `npm run typecheck` runs the TypeScript compiler without emitting files. `npm test` runs the pure-function mastery/recommendation tests with Vitest. `npm run build` creates a Next.js production build; `npm start` serves that build. The hosted preview starts its declared `web` command on port 3000.

## Optional live AI tutor

The app works without any provider credentials. To enable live AI, copy the example file to a local-only `.env.local` file:

```bash
cp .env.example .env.local
```

Add **one** provider key to `.env.local` (do not paste keys into chat, commit them, or use a `NEXT_PUBLIC_` variable):

```dotenv
# OpenAI — optional
OPENAI_API_KEY=your_server_side_key
OPENAI_MODEL=gpt-4o-mini

# OR Google Gemini — optional
GEMINI_API_KEY=your_server_side_key
GEMINI_MODEL=gemini-2.5-flash
```

Restart `npm run dev` after changing environment variables. Keys are read only by `app/api/ai/route.ts` on the server. When no key is set—or the provider cannot be reached—the endpoint returns the documented demo fallback. The tutor limits the question length and sends only the question plus the selected subject/topic and teaching mode; do not submit sensitive personal information. Provider availability and model names can change; check your provider's current API documentation if a configured request returns an error.

## Try the demo

1. Open **Explore the demo** on the landing page. The seeded student profile shows Class 12 Biology and sample prior quiz answers.
2. The dashboard's topic list and next-best-step card are derived from the saved attempts. The sample Genetics profile highlights Mendelian inheritance as an area for more practice.
3. Open **Quiz Center**, start the five-question Genetics quiz, choose an answer for each question, and finish. The results explain every answer, then the new attempt is saved and mastery/recommendations recalculate from the attempted answers.
4. Try **AI Tutor**. Without an API key the platform labels and uses its educational demo fallback; with a server-side key, the API route calls the configured provider.
5. Check tasks off in **Study Planner**, flip and review cards in **Flashcards**, or paste a short passage into **Smart Notes** to create a text-based summary.
6. Open **Learning Gaps** or **Analytics** to review current calculated scores. **Settings** lets you change the display name or reset the browser demo back to its sample profile.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Project introduction and demo entry |
| `/register` | Create a browser-only demo profile |
| `/login` | Continue into the browser-only demo |
| `/dashboard` | Student overview, topic mastery, activities and next step |
| `/dashboard/tutor` | Biology tutor chat and suggested prompts |
| `/dashboard/courses` | Biology course and topic progress |
| `/dashboard/quizzes` | Interactive Genetics quiz, scoring, answer review and updated mastery |
| `/dashboard/insights` | Topic mastery, PLIS disclaimer and adaptive recommendation |
| `/dashboard/planner` | Browser-persisted study plan check-offs and revision rhythm |
| `/dashboard/notes` | Paste-text summary flow (no PDF extraction) |
| `/dashboard/flashcards` | Flip-and-review retrieval-practice cards |
| `/dashboard/mock-tests` | Short mock-quiz entry; timer functionality is not implemented in this demo |
| `/dashboard/analytics` | Current mastery and illustrative activity chart |
| `/dashboard/achievements` | Demo XP and sample learning milestones |
| `/dashboard/settings` | Demo preferences, storage notice and reset action |
| `/admin` | Illustrative, non-production admin view |
| `POST /api/ai` | Optional server-side AI Tutor endpoint with demo fallback |

## How the adaptive demo works

`lib/mastery.ts` groups quiz answer records by topic, weights answers by question difficulty and recency, calculates an illustrative mastery percentage, assigns an understandable status, and sorts the weakest topic first. `getRecommendation()` selects a next action from that mastery profile. `lib/seed.ts` supplies the clearly illustrative first-run Biology content; new quiz attempts are actual browser demo activity and update the derived scores. This is a rule-based learning signal—not a trained machine-learning model and not a validated measure of intelligence. The current browser storage is intentionally used to make the demo easy to run; it is not a database and does not sync across devices.

## Environment and privacy

- `.env.example` documents optional server-only AI settings. Keep real values in `.env.local` or Codespaces secrets/environment settings; `.env.local` is ignored by Git.
- Never add `OPENAI_API_KEY` or `GEMINI_API_KEY` to client code, `NEXT_PUBLIC_*`, screenshots, or source control.
- Student demo state uses the browser's `localStorage` key `edumind-demo-state-v1`; the demo display profile uses `edumind-demo-profile-v1`. Use **Settings → Reset demo activity** to clear them.
- There is no upload endpoint. The notes workspace accepts pasted text only.
- Do not use this sample app to store real student records or sensitive educational data.

## Project structure

```text
app/
  app/api/ai/route.ts          Optional server-side tutor API and fallback
  app/api/health/route.ts      Unauthenticated container readiness check
  dashboard/                 Student overview and learning feature routes
  admin/page.tsx             Demo-only operations view
  globals.css                Responsive dark violet/cyan design system
  login/, register/          Browser-only demo entry pages
components/
  dashboard-shell.tsx         Sidebar, responsive navigation, top bar
  learning-provider.tsx       Browser persistence and shared demo activity
  ui.tsx                      Reusable brand and visual components
  workspace-page.tsx          Interactive learning workspaces
lib/
  mastery.ts                  Difficulty/recency weighted adaptive logic
  seed.ts                     Biology examples and demo content
public/manus-routes.json      Managed Preview route manifest
.devcontainer/devcontainer.json  Node 22 Codespaces setup and port forwarding
.env.example                  Optional server-only AI settings
Dockerfile                    Production Next.js container build and start
```

## Production container contract

The repository includes a multi-stage `Dockerfile` for a production Next.js server image. It installs the exact npm version recorded by the project, installs from `package-lock.json`, builds the app, and runs the production server on the port supplied by `PORT` (default `3000`). The unauthenticated `GET /api/health` route returns `{"status":"ok"}` for container readiness checks. The optional tutor keys remain runtime-only; do not copy development credentials into production. The demo's browser-local student data is not a shared or durable production database.

## Troubleshooting

| Problem | What to try |
| --- | --- |
| Codespaces opens but the app is not running | In the integrated terminal run `npm install`, then `npm run dev`; open/forward port `3000` from the Ports tab. |
| `npm install` fails or package versions cannot be resolved | Check the terminal output and internet access, then run `npm install` again. If you changed dependencies, update and commit `package-lock.json`. |
| Port `3000` is already in use | Stop the other process using the port, then start `npm run dev` again; keep the app on the configured port for the current Codespaces forwarding setup. |
| The dashboard shows the sample name/data | This is expected on a new browser. Register a demo profile or update it in Settings. |
| A quiz seems to reset after switching browsers/devices | Activity is stored locally in one browser; it is not synced to an account/database. |
| AI tutor uses the built-in explanation | No provider key is configured, the key/model is invalid, or the provider request failed. Check server logs and your provider settings. |
| CSS/TypeScript errors after opening a new Codespace | Wait for `npm install` to finish, then restart the editor's TypeScript service or reopen the Codespace. |

## Roadmap to a production platform

A production release would need secure account/session management and role-based access, a provisioned PostgreSQL database and migrations, authorization checks and privacy controls, provider quotas/rate limits, upload validation plus PDF extraction, real notification delivery, teacher/admin permissions and analytics, and an ML recommendation model evaluated on consented learning data. Those systems are not claimed by this local-first hackathon demo.


## YouTube demo asset

The approved project includes a short landscape English teaser at `media/edumind-ai-youtube-demo.mp4`. It shows the actual EduMind dashboard visual, highlights the weak-topic-to-practice recommendation, includes English narration, and closes with the project tagline. It is a concise promotional teaser rather than a full-length walkthrough.

Suggested YouTube title: **EduMind AI — Your Next Step in Learning**

Suggested description: **Meet EduMind AI, your personal adaptive learning companion. See how quiz answers can surface a topic to practice next. Learn Smarter. Improve Faster. Unlock Your Potential.**

The clip contains no fabricated improvement statistics. Review and add any channel-specific thumbnail, attribution, music/licensing notes, or captions you require before publishing.
live demo site visit
https://edumind-wy4vydxu.manus.space
