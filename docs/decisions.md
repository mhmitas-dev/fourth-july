# Architecture Decision Records

---

## ADR-006: Use Google OAuth as the sole sign-in method

**Date:** 2026-07-08  
**Status:** Accepted  
**Supersedes:** ADR-001 (which assumed email/password)

### Context

We originally planned email/password auth for simplicity. Before any code was written, the product direction changed: Google OAuth only.

### Decision

Google OAuth is the only sign-in method. No email/password, no magic links, no other providers for now.

### Reasoning

- Eliminates password management entirely (reset flows, hashing, breach risk).
- Users already have Google accounts; zero sign-up friction.
- A single provider keeps the auth surface small and the code simple.
- Appwrite's OAuth2 SSR flow handles the token exchange securely server-side.

### Trade-offs

- Users without a Google account cannot sign in. Acceptable for the MVP audience.
- If we need a second provider later (GitHub, Apple), Appwrite makes it straightforward to add one.

This document records significant technical decisions, along with the reasoning behind them. The goal is to help future contributors understand *why* things are the way they are, not just *what* they are.

---

## ADR-001: Use Appwrite as the backend

**Date:** 2026-07-08  
**Status:** Accepted

### Context

We need auth, a database, and eventually file storage. Options considered: Appwrite, Supabase, Firebase, PlanetScale + custom auth.

### Decision

Use Appwrite Cloud.

### Reasoning

- The project already has Appwrite skills configured (see `.agents/skills/`), which means the AI agent assisting development understands the SDK deeply.
- Appwrite provides auth, database, storage, and real-time subscriptions in one platform — fewer moving parts.
- It has a generous free tier suitable for an MVP.
- The `TablesDB` SDK is straightforward and explicit enough that we don't need an ORM on top.

### Trade-offs

- Appwrite is less widely known than Supabase or Firebase, so hiring or open-source contributions could be harder later.
- If we ever need very complex SQL queries (joins, aggregations), the `TablesDB` abstraction may become limiting.

---

## ADR-002: Use the Vercel AI SDK for all AI interactions

**Date:** 2026-07-08  
**Status:** Accepted

### Context

We need to integrate an LLM for natural language understanding and content generation. Options considered: direct OpenAI SDK, Anthropic SDK, Vercel AI SDK.

### Decision

Use the Vercel AI SDK (`ai` package) with the AI Gateway for model access.

### Reasoning

- The AI SDK provides a unified interface across providers. We can switch models or providers without changing application code.
- The AI Gateway lets us avoid managing multiple API keys during development.
- Built-in support for streaming, tool calling, and structured output exactly matches our needs.
- The `useChat` hook (or its App Router equivalent) handles client-side streaming state out of the box.
- The project already has an AI SDK skill configured (see `.agents/skills/ai-sdk/`).

### Trade-offs

- We're coupled to Vercel's abstraction layer. If the AI SDK makes a breaking change, we have to migrate.
- The AI Gateway adds a routing hop and is a Vercel product — fine for now, but worth reconsidering if we self-host.

---

## ADR-003: Store chat history in Appwrite, not in-memory

**Date:** 2026-07-08  
**Status:** Accepted

### Context

Chat messages could be kept only in React state (client-side) or persisted in the database. 

### Decision

Persist all chat messages in Appwrite (`chat_messages` table).

### Reasoning

- Users expect to return to a conversation after closing the browser.
- Per-card chats (attached to vocabulary cards) are only meaningful if they're persistent.
- The overhead is small — we're not storing large blobs.

### Trade-offs

- Every message requires a write to Appwrite. At MVP scale this is negligible, but it's worth noting.
- We need to think about pagination when chat histories get long. We'll defer that to a later milestone.

---

## ADR-004: Implement SM-2 spaced repetition in application code, not as an Appwrite Function

**Date:** 2026-07-08  
**Status:** Accepted

### Context

The spaced repetition scheduling logic (SM-2) needs to run somewhere. Options: client-side, Next.js Route Handler/Server Action, or an Appwrite Function.

### Decision

Implement it as pure TypeScript in `lib/srs.ts`, called from a Server Action or Route Handler.

### Reasoning

- SM-2 is pure deterministic logic with no I/O. It's a function that takes card state and a rating and returns updated card state. There's no reason to deploy it separately.
- Keeping it in the app makes it easier to test and easier for contributors to find.
- Appwrite Functions add deployment complexity and cold start latency. We avoid them unless there's a clear reason.

### Trade-offs

- If we later want to run scheduled review reminders (e.g., push notifications), we'll need an Appwrite Function or a cron service. We'll deal with that when the time comes.

---

## ADR-005: Use a single `chat_messages` table for both main chat and per-card chats

**Date:** 2026-07-08  
**Status:** Accepted

### Context

We have two chat contexts: the main "add words" chat and per-card focused chats. We could use two separate tables or one shared table.

### Decision

Use a single `chat_messages` table with a nullable `cardId` column.

### Reasoning

- The data model is identical in both cases: a message has an owner, a role, and content.
- A nullable `cardId` cleanly distinguishes the two contexts without duplicating schema.
- We avoid maintaining two nearly-identical tables.

### Trade-offs

- Queries are slightly more complex: you always filter by both `userId` and `cardId` (or `cardId IS NULL`).
- If the two chat types diverge significantly in the future (e.g., per-card chats need metadata that main chats don't), we may want to split the table. We'll do that only when we have a real reason.
