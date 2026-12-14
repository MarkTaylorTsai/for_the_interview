# Clock

[![CI](https://github.com/MarkTaylorTsai/for_the_interview/actions/workflows/ci.yml/badge.svg)](https://github.com/MarkTaylorTsai/for_the_interview/actions/workflows/ci.yml)

A decorative analog clock built with React and TypeScript, made as an interview exercise. It shows the time with rotating hands and shapes, a digital readout and today's date in large type, and the time can be set by hand. The interesting parts are a clock that can run at a custom time without drifting, an accessible time dialog, and a fixed-size design that scales to any screen.

## Features

- Analog clock: second, minute and hour hands that move like a real clock (the hour hand advances with the minutes)
- Decorative parts that turn with the time: a triangle (minutes), a square (seconds) and a ring of drops
- Digital time (`HH:MM:SS`) and the date (year, month, day)
- "時間調整" dialog (pencil button): set hours, minutes and seconds with validation, or go back to the real time
- The custom time keeps running without drifting, and the date follows it past midnight
- Accessible: the dialog traps focus, closes with Escape or a click outside, returns focus to the button, and makes the clock behind it inert; the clock and the date have screen-reader labels
- The 1100x700 design scales down to fit small windows and phones

## Screenshots

_Add a screenshot of the clock and of the time dialog here._

## Tech stack

| Area      | Tools                                                               |
| --------- | ------------------------------------------------------------------- |
| Framework | React 19, TypeScript (strict)                                       |
| Build     | Vite 8                                                              |
| Icons     | react-icons                                                         |
| Testing   | Vitest, React Testing Library, user-event, jsdom, axe-core          |
| Quality   | ESLint (typescript-eslint, react-hooks, jsx-a11y), Prettier         |
| CI        | GitHub Actions (format, lint, type check, tests, build), Dependabot |

## Quick start

Requires Node.js 22 (see `.nvmrc`).

```bash
npm ci
npm run dev       # http://localhost:5173
```

There are no environment variables.

## Scripts

| Script                 | What it does                                |
| ---------------------- | ------------------------------------------- |
| `npm run dev`          | Start the dev server                        |
| `npm run build`        | Type-check, then build to `dist/`           |
| `npm run preview`      | Serve the production build locally          |
| `npm run lint`         | ESLint                                      |
| `npm run typecheck`    | TypeScript (`tsc -b`)                       |
| `npm test`             | Run the tests once                          |
| `npm run test:watch`   | Run the tests in watch mode                 |
| `npm run coverage`     | Tests with a coverage report in `coverage/` |
| `npm run format`       | Format with Prettier                        |
| `npm run format:check` | Check formatting (used in CI)               |

## How it works

- `useClock` stores a custom time as an **offset** from the real clock (`offsetForTime`). Each tick shows `Date.now() + offset`, so the custom clock never drifts and re-renders only when the shown second changes.
- `getHandPositions` turns a `Date` into dial positions: `hour = (h % 12) + m / 60`, `minute = m + s / 60`. The `style/rotation.ts` helpers turn those into CSS rotations around a shared centre.
- `useStageScale` and `fitScale` shrink the fixed 1100x700 stage to the window (never enlarging it), so the absolute-positioned drawing stays intact.

## Project structure

```
index.html                    HTML shell (title, icon, font)
vite.config.ts                Vite + Vitest config
src/
  main.tsx                    Entry point
  App.tsx                     Stage layout, edit button, dialog state
  lib/time.ts                 Pure helpers: formatting, hand positions, offsets, validation, scaling
  components/Clock.tsx        Analog clock and digital time
  components/DateTime.tsx     Year / month / day display
  components/TimeDialog.tsx   "時間調整" dialog
  components/DashedCircle.tsx Ring of water-drop icons
  hooks/useClock.ts           Ticking clock that can be set to a custom time
  hooks/useStageScale.ts      Scales the stage to the window
  style/rotation.ts           Inline styles that position and rotate each part
  style/icons.ts              react-icons used by the app
  style/ClockStyling.css      Styles
  **/*.test.ts(x)             Tests
```

## Testing

```bash
npm test
npm run coverage
```

The tests cover the time helpers, the clock hook with fake timers (custom time, no drift, rollover at midnight, reset, cleanup), stage scaling, the clock and date rendering, the dialog (validation, Enter, Escape, backdrop, reset, focus trap) and an end-to-end flow through the app with axe-core accessibility checks.

## Deployment

`npm run build` writes a static site to `dist/` that any static host can serve (Netlify, Vercel, GitHub Pages, Cloudflare Pages). For GitHub Pages under a sub-path, set `base: '/for_the_interview/'` in `vite.config.ts`.

## Contributing and security

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).
