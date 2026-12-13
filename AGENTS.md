# Marvelonaire project brief

Build Marvelonaire, a browser Marvel trivia game in the Crillionaire style. Rarer correct answers give more altitude. Start at Avengers Tower and climb to cosmic beings. Three wrong answers end the run.

## Stack

- React + Vite + TypeScript
- Tailwind CSS
- Framer Motion
- Fuse.js
- No backend

## Structure

- `src/data/questions.json`
- `src/data/tiers.ts`
- `src/game/engine.ts` and `src/game/matcher.ts` — pure TypeScript, no React
- `src/hooks/useGame.ts`
- `src/components/*`

## Rules

- A run contains 20 random, non-repeating questions.
- Each question has a 20-second timer.
- Players begin with 3 lives.
- A valid answer increases altitude by its points value (50–500).
- A wrong answer or timeout costs 1 life.
- Repeated answers award no points and cost no life; show “Already used”.
- Matching: normalize by lowercasing, trimming, and stripping punctuation; check exact names/aliases; then use Fuse.js at threshold `0.3`; otherwise mark wrong.
- Tiers: 0 Street Level; 1500 Sky; 3500 Orbit; 6000 Asgard; 9000 Beyond Time; 12000 Cosmic.

## Design constraints

- Theme: background `#0B0B0D`, text `#F2F0EA`, accent `#C62828`, secondary cyan.
- Use React Bits for backgrounds/UI effects, installed via `npx shadcn@latest add @react-bits/<Name>-TS-TW`.
- Do not use official Marvel art; use original SVG silhouettes and text only.
- No localStorage is necessary for play.
- Do not add libraries except those required by React Bits components.

## Response style

Keep replies minimal: list changed files and one sentence.
