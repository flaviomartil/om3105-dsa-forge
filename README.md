# DSA Forge

A DSA (data structures and algorithms) learning app with two separate courses, **DSA with Python** and **DSA with Java**. I built it to prepare for placement interviews: a 60-day roadmap, lessons that start from zero, an in-browser code editor with a real judge, LeetCode problems that unlock only after you have learned what they need, and spaced repetition so topics don't fade.

**Live app:** https://dsa-forge-nu.vercel.app

**Start contributing** · [Local setup](#running-it-locally) · [Contribution guide](CONTRIBUTING.md) · [Security reports](SECURITY.md) · [Third-party software and licensing](THIRD_PARTY.md)

For a first change, try a regression test in `scripts/core.test.ts`. The test suite, type checker and web build run without an account or Firebase credentials.

## Why I built it

Most DSA prep I tried was either a list of 200 LeetCode links or a video course. Neither told me *when* I was ready for a problem, and I kept forgetting topics a week after finishing them. DSA Forge forces an order: understand the idea, see it run step by step, build it yourself, learn the pattern, practise with help, then solve the real problems and keep reviewing them.

## Features

- **Two independent courses.** Python and Java each have their own lessons, templates, problem tracker, flashcards, notes and progress. Switching course switches everything.
- **60-day roadmap** in four phases. If you miss a day, the rest of the plan moves back instead of piling up.
- **7-stage topic flow.** Understand (MCQ), Visualize (step-through with a predict mode), Build from scratch (hidden tests), Pattern (spot-the-pattern quiz), Guided practice (plan before coding, hint ladder), Solve (mapped LeetCode problems) and Recall (spaced repetition). Each stage unlocks the next.
- **Code editor and judge.** Monaco editor, sample and hidden tests, LeetCode-style results (wrong answer, runtime error, TLE, compile error with the line underlined).
- **LeetCode Map.** 230 LeetCode questions, each with a prerequisite path (lesson, template, warm-up problems, recall check). The link stays locked until the path is done. Map entries link to the original problems. See the contribution guide for content standards.
- **Spaced repetition** at 1, 3, 7, 15 and 30 days. Revision is always shown first on the home screen.
- **Interview mode** with a timer and a short self-review.
- **Accounts.** Email/password or Google sign-in; progress syncs through Firestore and works offline.
- **Works on phones.** Bottom tab bar, and the editor pages turn into Problem / Code tabs.

## Tech stack

| Part | What I used |
|---|---|
| Frontend | React 18, TypeScript, Vite, React Router, Monaco editor |
| Auth and data | Firebase Authentication, Cloud Firestore (offline cache on) |
| Code execution | Cloud runner on Render (Node + Python + JDK in Docker), with Pyodide for browser Python |
| Hosting | Vercel (web app), Render (runner) |

## How code execution works

You only write the solution (a function in Python, a `Solution` class in Java). Before running, the app appends a generated driver that reads each test case from stdin as JSON, converts it to real types (`list[int]`, `int[][]`, `ListNode`, `TreeNode`…), calls your code, times it and prints one marker line per test. All tests run in one process. Your code keeps its line numbers, so errors point at your own lines.

There are three engines, picked automatically (Settings → Code execution lets you force one):

1. **Cloud runner** (`runner/`), deployed on Render. It runs real CPython 3.11 and JDK 17. It only accepts requests that carry a valid Firebase ID token from this app, rate-limits each user, and runs code as an unprivileged user with time, memory, process and output limits. On Render's free plan it sleeps when idle, so the first run after a break can take up to a minute; during that time Python can fall back to the browser. Retry Java when the server is ready.
2. **In the browser** Python runs via Pyodide. The optional [local Java setup](THIRD_PARTY.md#optional-browser-java-for-private-local-development) is for private development only.
3. **Piston** (`piston/`), for local development: a Docker setup with stronger sandboxing. I couldn't host it on Render because it needs a privileged container, which is why the runner exists.

The runner speaks the same API as Piston, so the frontend has one client for both.

## Project structure

```
src/
  data/         roadmap, 231 problems, lessons, LeetCode map, topic-flow content
  lib/          judge + driver generator, execution engines, SRS, stats, Firebase auth
  store/        app state and storage (Firestore for accounts, IndexedDB before sign-in)
  pages/        one file per screen
  components/   editor, visualizer, shared UI
runner/         cloud code runner (deployed on Render)
piston/         local Piston setup (Docker)
scripts/        problem verification, expected-output generation, optional local Java adapter
public/         Pyodide worker, favicon and service worker
```

## Running it locally

```bash
# Use Node.js 24 and npm. Start in the repository root.
npm ci
npm test
cp -n .env.example .env        # fill in the Firebase web config
npm run dev                 # http://localhost:5173
```

For interactive use, register a web app in your own Firebase development project. Enable Firestore and Email/Password authentication, add localhost to the authorized domains and optionally enable Google sign-in. Apply the repository's Firestore rules to **your development project**. The checked-in Firebase CLI default targets the hosted project. Always specify your own project explicitly. Restart Vite after editing `.env`. All `VITE_*` values are public in the browser.

Python runs in the browser without Docker. For Java, configure a trusted server. Browser-only mode never sends code to the server.

Optional extras:

```bash
cd runner && docker build -t dsa-runner . \
  && docker run --rm -p 127.0.0.1:10000:10000 -e FIREBASE_PROJECT_ID=your-dev-id dsa-runner
```

For authenticated execution, set `VITE_RUNNER_URL=http://localhost:10000` before starting Vite and choose the same URL in Settings. Use HTTPS outside loopback. Only this build-configured base URL receives a Firebase token. Other custom endpoints still receive code and input, so use trusted endpoints and backups only.

Or use Piston locally: see [`piston/README.md`](piston/README.md).

## Deployment

- **Web app (Vercel):** `vercel.json` runs the web build and packages notices. The `VITE_FIREBASE_*` variables and `VITE_RUNNER_URL` are set in the Vercel project. Routing is hash-based, so no rewrites are needed.
- **Runner (Render):** a Docker web service from `runner/` (see `render.yaml`). `ALLOWED_ORIGINS` must list the Vercel URL. Setting `ALLOWED_EMAILS` restricts runs to specific accounts.
- **Firebase:** the deployed domain has to be in Authentication → Settings → Authorized domains, and `firestore.rules` is deployed with `npx firebase-tools deploy --only firestore:rules --project YOUR_PROJECT_ID`.

## Testing the problem set

Expected outputs are never typed by hand. `scripts/reference.py` holds reference solutions, `npm run gen:expected` regenerates `src/data/expected.json`, and

```bash
npm run verify:problems     # checks Python references, Java starters and sample solutions, and both build-task languages
npm run verify:map          # checks every LeetCode map entry points at real lessons and problems
npm run typecheck
npm test
npm run build
```

Only the problem verifier needs `python3`, `java` and `javac` (CI uses Python 3.12 and JDK 17). The standard web build does not download `tools.jar`.

## Data and privacy

Each user's data lives in Firestore under `users/{uid}`, and `firestore.rules` only lets a signed-in user read and write their own tree. The Firebase web config in `.env` identifies the project; it isn't a secret. **Settings → Export JSON backup** downloads everything.

## Known limitations

- The free Render instance sleeps after about 15 minutes idle and has very little CPU, so Java runs there take a few seconds.
- The runner's isolation is weaker than Piston's (code can reach the network), which is why it requires sign-in.
- Public builds need a reachable Java runner. Browser Java is local-only and supports Java 8 syntax.

## License

The [MIT license](LICENSE) covers original project software. See [scope and credits](THIRD_PARTY.md) for exclusions, instructional material and dependencies. The study map links to external sites. The current local exercises use separate prompts and test inputs.

## Upgrading an existing account

Export a backup before upgrading. Course and problem IDs are unchanged. Rewritten prompts can change expected behavior, so rerun saved solutions. Built-in flashcards use a hash of the question text. Retired cards no longer appear in the daily queue. On Flashcards, choose **Schedule** to enroll new cards for completed lessons. Saved personal cards and notes are separate.
