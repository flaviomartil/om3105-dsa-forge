# Runner

The code execution server used by the hosted app. It exposes the two Piston endpoints the frontend
already uses:

- `GET /api/v2/runtimes` lists Python and Java
- `POST /api/v2/execute` runs one submission (needs `Authorization: Bearer <Firebase ID token>`)

Why not just Piston? Piston sandboxes with isolate/cgroups and needs a privileged container, which
Render doesn't allow. This server is simpler: each run gets a temp directory, runs as the
unprivileged `sandbox` user under `prlimit` (memory, process count, file size), is killed at the
time limit, and its output is capped at 1 MB. Runs are queued one at a time because the free
instance has 512 MB of RAM.

A warm compiler (`CompileServer.java`) compiles Java submissions. Each submission runs in a fresh JVM.

## Environment

| Variable | Default | Meaning |
|---|---|---|
| `PORT` | `10000` | listen port |
| `FIREBASE_PROJECT_ID` | `dsa-forge-2026` | tokens must be issued for this project |
| `ALLOWED_ORIGINS` | `http://localhost:5173` | comma separated origins allowed by CORS |
| `ALLOWED_EMAILS` | empty | if set, only these accounts may run code |

## Run locally

Replace `your-dev-id` with the frontend development project ID and set `VITE_RUNNER_URL=http://localhost:10000` in the frontend environment before starting Vite.

```bash
docker build -t dsa-runner .
docker run --rm -p 127.0.0.1:10000:10000 -e FIREBASE_PROJECT_ID=your-dev-id dsa-runner
```
