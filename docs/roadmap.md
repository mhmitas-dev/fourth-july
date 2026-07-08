# Roadmap

This is a high-level plan of where we're going. It's intentionally light on dates — we prioritize quality over speed. Each milestone should be a shippable increment, not a big-bang release.

---

## Milestone 1 — Core Loop (MVP) 🚧

**Goal:** A working end-to-end experience. A user can sign up, talk to the AI to add words, and review them.

### Tasks
- [ ] Set up Appwrite project (auth, database, tables)
- [ ] Install and configure `node-appwrite`, `appwrite`, and `ai` packages
- [ ] Implement auth: signup, login, logout (email/password)
- [ ] Protect app routes with auth guard layout
- [ ] Build main chat UI (`/chat`)
- [ ] Create `/api/chat` Route Handler with streaming + tool calling
- [ ] Implement `addVocabularyEntry` AI tool
- [ ] Build vocabulary review screen (`/review`) with SM-2 algorithm
- [ ] Build per-card chat (open focused chat from review card)
- [ ] Wire up Appwrite Appwrite `chat_messages` persistence

**Definition of done:** A user can sign up, type "add meticulous," see it added to their vocabulary, review it the next day, and open a chat to ask about it.

---

## Milestone 2 — Polish & Stability

**Goal:** Make the MVP feel like a real product.

### Ideas (not committed)
- Responsive design and mobile layout improvements
- Better error handling and loading states
- Empty states and onboarding copy
- Review session summary screen (how many cards reviewed, how many due tomorrow)
- Toast notifications for successful word additions

---

## Milestone 3 — Organization

**Goal:** Let users organize their vocabulary.

### Ideas (not committed)
- Deck/list system (e.g., "Business English," "Movies")
- Tags on vocabulary cards
- Ability to delete or edit a card

---

## Milestone 4 — Richer Learning

**Goal:** Make the review experience more engaging.

### Ideas (not committed)
- Multiple review modes (fill-in-the-blank, multiple choice)
- Progress stats and streaks
- AI-generated quiz questions per card
- "I already know this" option to skip cards during onboarding

---

## Milestone 5 — Import & Discovery

**Goal:** Make it easy to add words from real reading.

### Ideas (not committed)
- Paste a paragraph, AI extracts and adds unfamiliar words
- Browser extension to add words while reading
- Import from Anki or CSV

---

> **How to read this:** Milestone 1 is firm. Everything after it is directional — the order and content will change based on what we learn from using the MVP. We commit to one milestone at a time.
