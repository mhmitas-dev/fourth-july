# Project Vision

## What We're Building

**Fourth July** is an AI-powered English vocabulary learning app. The core idea is simple: instead of filling out flashcard forms manually, you have a natural conversation with an AI. You tell it what you want to learn, and it handles the rest — generating definitions, examples, and spaced-repetition reviews.

The name is a working title.

## The Problem We're Solving

Most vocabulary apps have the same friction: you find a new word, you have to stop, open the app, fill out a form, and manually create a flashcard. By the time you've done that, you've broken your reading flow and lost the context that made the word meaningful.

We want to remove that friction. The app should feel like talking to a language tutor, not like managing a spreadsheet.

## Long-Term Vision

A full-featured vocabulary and language learning companion:

- Natural conversation as the primary interface for adding and reviewing words
- Spaced repetition that adapts to your learning patterns
- Vocabulary organized into decks (by topic, source, or goal)
- Per-card mini-chats for deep dives when you need to understand something better
- Progress tracking and streaks
- Support for phrases, idioms, and collocations — not just single words
- Potentially: import words from text you paste, audio input, browser extension

We're not building all of this now. The long-term vision is here to inform decisions, not to dictate scope.

## MVP Scope (Milestone 1)

The first version is intentionally small. It should demonstrate the core loop end-to-end and nothing more.

**In scope:**
- Email/password account creation and sign-in
- A main chat interface where users converse with the AI
- The AI can recognize intent like "add meticulous" or "add take for granted" and create a vocabulary entry
- A vocabulary review screen with basic spaced repetition (SM-2 algorithm or equivalent)
- Each vocabulary card can open a focused chat with the AI for that specific word

**Out of scope for MVP:**
- Decks/organization (single flat vocabulary list is fine)
- OAuth / social login
- Progress tracking, streaks, or stats
- Import from external text
- Any kind of mobile app

## Design Philosophy

- **Conversation first.** Forms are a last resort. If the user can express intent in natural language, let them.
- **Incremental.** We build one solid thing at a time. It's better to have three features that work well than ten that are fragile.
- **Maintainable over clever.** Code should be easy for a new contributor to read and extend. Avoid abstractions that aren't immediately justified by real complexity.
- **Document as you build.** Documentation evolves alongside the code. It's not something we write at the end.
