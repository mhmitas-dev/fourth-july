# Implementation Progress

A running log of what's been built. Updated after every meaningful change.

---

## Current Status: Phase 1 Complete — Google OAuth Authentication

The auth foundation is fully in place. Users can sign in with Google, are protected by an auth-guard layout, and can sign out. The `/chat` placeholder confirms the full round-trip works.

---

## Completed

### Phase 1 — Google OAuth Authentication (2026-07-08)
- Installed `node-appwrite`
- `lib/appwrite/config.ts` — typed env constants, single source of truth
- `lib/appwrite/server.ts` — `createAdminClient()` + `createSessionClient()` following Appwrite SSR pattern
- `app/api/auth/oauth/google/route.ts` — initiates Google OAuth, redirects to Google
- `app/api/auth/oauth/callback/route.ts` — exchanges token for session, sets `httpOnly` cookie
- `app/api/auth/logout/route.ts` — deletes session + clears cookie
- `app/(auth)/login/page.tsx` — clean login page with Google button; auto-redirects signed-in users
- `app/(app)/layout.tsx` — auth-guard layout for all protected routes
- `app/(app)/chat/page.tsx` — placeholder chat page showing signed-in user's name
- `app/page.tsx` — root redirect based on auth state
- TypeScript: 0 errors

### Documentation Foundation (2026-07-08)
- Created `docs/` with vision, architecture, decisions (ADRs), progress, and roadmap

---

## In Progress

Nothing active — ready for Phase 2 (AI chat + vocabulary storage).

---

## Change Log

| Date | Change | Notes |
|------|--------|-------|
| 2026-07-08 | Initial documentation | Vision, architecture, ADRs, progress, roadmap |
| 2026-07-08 | Phase 1: Google OAuth authentication | Full auth round-trip working; 0 TS errors |

---

> **Note for contributors:** When you complete a meaningful task, add an entry to both the "Completed" section and the Change Log. Keep entries brief — a sentence is enough.
