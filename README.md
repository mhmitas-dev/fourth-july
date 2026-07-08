# Fourth July

An AI-powered English vocabulary learning app. Instead of filling out flashcard forms, you talk to an AI tutor. It understands what you want to add, generates the vocabulary entry, and schedules it for spaced repetition review.

## Stack

- **Next.js 16** (App Router, TypeScript)
- **Vercel AI SDK** — streaming chat, tool calling
- **Appwrite** — authentication, database

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> You'll need Appwrite credentials and an AI Gateway API key. See `docs/architecture.md` for the environment variables needed once they're set up.

## Documentation

All project documentation lives in [`docs/`](./docs/):

| Document | Purpose |
|----------|---------|
| [`vision.md`](./docs/vision.md) | Product vision and MVP scope |
| [`architecture.md`](./docs/architecture.md) | Tech stack, file structure, data model |
| [`decisions.md`](./docs/decisions.md) | Architecture Decision Records (why things are the way they are) |
| [`progress.md`](./docs/progress.md) | Implementation progress log |
| [`roadmap.md`](./docs/roadmap.md) | Upcoming milestones |

## Project Structure

```
app/             # Next.js App Router
docs/            # Project documentation
public/          # Static assets
.agents/         # AI agent skills (Appwrite, AI SDK)
```
