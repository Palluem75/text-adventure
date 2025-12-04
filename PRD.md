# Product Requirements Document (PRD): AI Text Adventure

## 1. Project Overview
We are building a web-based, text-only RPG adventure. An AI (LLM) acts as the "Game Master" (GM), narrating the story and reacting to user choices. The user has a character with specific stats that influence the outcome of actions.

## 2. Core Flows

### 2.1 Character Creation (Onboarding)
- **Step 1: Genre Selection:** User selects a genre (e.g., Fantasy, Sci-Fi, Mystery, Horror) via cards/buttons.
- **Step 2: Profile:** User enters a Character Name.
- **Step 3: Stats Allocation:** User distributes a fixed pool of points (e.g., 20 points) across 4 stats:
  - Intelligence (INT)
  - Strength (STR)
  - Charm (CHA)
  - Dexterity (DEX)
  - *Validation:* User cannot proceed unless all points are spent.

### 2.2 The Game Loop (Chat Interface)
- **UI Layout:** A chat-like interface.
  - *Top/Side:* Character Stats display (visible at all times).
  - *Center:* The scrolling story text.
  - *Bottom:* Input field for user actions.
- **Interaction:**
  1. System sends initial prompt to AI including User Name, Genre, and Stats.
  2. AI generates the opening scenario.
  3. User types an action (e.g., "I try to pick the lock").
  4. AI evaluates the action based on stats and narrates the result.

## 3. Tech Stack & Requirements
- **Framework:** Next.js (App Router).
- **Styling:** Tailwind CSS (Dark mode default for immersion).
- **AI:** Vercel AI SDK (`useChat` or `useCompletion` hooks).
- **State:** Global state to hold Character Data (Zustand or React Context).

## 4. Design Guidelines
- Minimalist, text-focused design.
- Retro/Terminal aesthetic or clean modern dark UI.
- Clear visual feedback when stats are used or changed.