# Architecture

This document describes the technical architecture of the project. It will evolve as we build. The goal is to keep it honest — it reflects what's actually built, not just what's planned.

## Tech Stack

| Layer | Technology | Notes |
|-------|-----------|-------|
| Framework | Next.js 16, App Router | All routing and rendering goes through the App Router |
| Language | TypeScript | Strict mode enabled |
| Styling | Tailwind CSS v4 | Utility-first, configured via PostCSS |
| AI | Vercel AI SDK (`ai` package) | Exact version TBD once installed; docs live in `node_modules/ai/docs/` |
| Backend / DB | Appwrite (Cloud) | Auth, database (`TablesDB`), and eventually storage |
| Appwrite SDK (server) | `node-appwrite` | Used in Route Handlers and Server Actions |
| Appwrite SDK (client) | `appwrite` | Used in Client Components where needed |

## Guiding Architectural Principles

1. **Server-first.** Route Handlers and Server Actions handle all data mutations and sensitive operations. Client Components are reserved for interactivity.
2. **Keep it flat.** We don't over-structure. Files are grouped by feature once there's a reason to, not preemptively.
3. **Appwrite for persistence, AI SDK for intelligence.** The AI generates content; Appwrite stores it. These two concerns are kept separate.
4. **No ORM.** We use the Appwrite `TablesDB` SDK directly. It's simple enough that a wrapper would add cost without benefit.

## Project Structure (Current)

```
fourth-july/
├── app/                    # Next.js App Router root
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Landing / home page (currently boilerplate)
│   └── globals.css         # Global styles
├── docs/                   # Project documentation (this folder)
│   ├── vision.md           # Product vision and MVP scope
│   ├── architecture.md     # This file
│   ├── decisions.md        # Architecture Decision Records (ADRs)
│   ├── progress.md         # Implementation progress
│   └── roadmap.md          # Future milestones
├── public/                 # Static assets
└── .agents/                # AI agent skills (Appwrite CLI, AI SDK, etc.)
```

> This structure will grow. When a folder gets complex enough to warrant sub-organization, we'll document it here.

## Current Structure

```
app/
├── (auth)/
│   └── login/page.tsx      # Login page with Google sign-in button
├── (app)/
│   ├── layout.tsx          # Auth guard — redirects to /login if no session
│   └── chat/page.tsx       # Placeholder; will become the main AI chat
├── api/auth/
│   ├── oauth/google/route.ts   # Initiates Google OAuth flow
│   ├── oauth/callback/route.ts # Exchanges token for session, sets cookie
│   └── logout/route.ts         # Deletes session + clears cookie
├── page.tsx                # Root redirect (→ /chat or → /login)
├── layout.tsx              # Root layout + metadata
└── globals.css
lib/
└── appwrite/
    ├── config.ts           # Typed env constants (endpoint, project ID, cookie name)
    └── server.ts           # createAdminClient() + createSessionClient()
```

## Planned Additions (Phase 2+)

```
app/
├── (app)/
│   └── review/page.tsx     # Spaced repetition review screen
├── api/
│   └── chat/route.ts       # AI SDK streaming route handler
lib/
├── appwrite/
│   └── db.ts               # Typed database helpers
└── srs.ts                  # SM-2 spaced repetition algorithm
```

## Authentication Flow

We use Appwrite's SSR auth pattern with two server-side clients:

- **Admin client** (`node-appwrite` + API key): initiates OAuth flows, creates/deletes sessions. Created once per request, never shared across requests.
- **Session client** (`node-appwrite` + session cookie): reads the current user, acts on their behalf. Created per-request.

### Google OAuth flow

1. User visits `/login`, clicks "Continue with Google"
2. `GET /api/auth/oauth/google` — calls `account.createOAuth2Token(Google, ...)` and redirects to Google
3. User approves on Google
4. Google redirects to Appwrite, which redirects to `GET /api/auth/oauth/callback?userId=...&secret=...`
5. Callback handler calls `account.createSession(userId, secret)` to create a real session
6. Sets `a_session_<PROJECT_ID>` cookie (`httpOnly`, `secure`, `sameSite: strict`)
7. Redirects user to `/chat`

Session cookies are read in `createSessionClient()` via Next.js `cookies()` from `next/headers`.

## AI Integration

The Vercel AI SDK handles all AI communication. The main patterns we use:

- `streamText` in a Route Handler at `/api/chat` to stream responses to the client
- Tool calling to let the AI trigger `addVocabularyEntry` when it detects intent
- `useChat` (or its App Router equivalent) on the client to consume the stream

The AI does not have direct database access. It calls tools, and the tools call our Appwrite helpers. This keeps the AI layer thin and testable.

## Spaced Repetition

We implement a simplified version of the SM-2 algorithm entirely in `lib/srs.ts`. It lives in the app — not in an Appwrite Function — because it's pure logic with no external dependencies. Each vocabulary card stores:

- `nextReviewAt`: ISO timestamp of the next scheduled review
- `interval`: days until the next review
- `easeFactor`: SM-2 ease factor (starts at 2.5)
- `repetitions`: number of successful reviews in a row

## Data Model (Appwrite)

### Database: `vocab`

| Table | Purpose |
|-------|---------|
| `vocabulary_cards` | One row per word/phrase |
| `chat_messages` | Stores message history per card (for per-card chats) |

### `vocabulary_cards` columns

| Column | Type | Notes |
|--------|------|-------|
| `userId` | `varchar(36)` | Appwrite user ID — used to filter per user |
| `term` | `varchar(255)` | The word or phrase |
| `definition` | `text` | AI-generated definition |
| `example` | `text` | AI-generated example sentence |
| `nextReviewAt` | `datetime` | Scheduled review date |
| `interval` | `integer` | SM-2 interval in days |
| `easeFactor` | `float` | SM-2 ease factor |
| `repetitions` | `integer` | Consecutive successful reviews |

### `chat_messages` columns

| Column | Type | Notes |
|--------|------|-------|
| `userId` | `varchar(36)` | Owner |
| `cardId` | `varchar(36)` | Links to a `vocabulary_cards` row; `null` for the main chat |
| `role` | `varchar(16)` | `"user"` or `"assistant"` |
| `content` | `text` | Message text |

> **Note:** `cardId` being nullable lets us reuse this table for both the main chat and per-card chats. This is a deliberate simplification for the MVP.
