# Zero Checkers

A two-player hot-seat strategy game of asymmetric movement and power: **Corporation** versus **Hackers**. Built with React, TypeScript, and Vite, with a dark neon operations-console interface and complete English/Russian localization.

Zero Checkers is based on the restored Guerrilla Checkers rules included in this repository. The original reference PDFs, screenshots, archived webpage, and restored rules are preserved for traceability.

## Features

- Local hot-seat play on one device; no server or account required.
- Interactive 8 × 8 board with a 9 × 9 intersection lattice.
- Corporation diagonal movement, jumping, and compulsory capture chains.
- Hacker deployment, four-corner surrounds, and a 66-piece supply.
- Legal-move highlighting and an encirclement monitor.
- Round, reserve, capture, and victory tracking.
- Operation log translated into the selected language.
- English/Russian switch with the selection saved between visits.
- Keyboard-accessible controls and responsive desktop/mobile layouts.
- Reduced-motion support and accessible rules/victory dialogs.

## Quick start

Requires **Node.js 20 or newer** and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Production build

```bash
npm run typecheck
npm run build
npm run preview
```

The production client is generated in `packages/client/dist`. The preview server runs at [http://localhost:4173](http://localhost:4173).

## How to play

The **Hackers** player moves first. Players alternate complete turns until one side wins.

### Hackers

- Start with 66 pieces off the board.
- Place exactly two pieces per turn on separate empty intersections.
- Hackers never move after placement.
- Capture a Corporation unit by occupying all four corners of its square, including for edge and corner squares.
- Win by eliminating all six Corporation units.

### Corporation

- Starts with six units in the center of the board.
- Moves one unit per turn to an empty diagonally adjacent square, in any diagonal direction.
- Captures a Hacker by crossing its intersection during a diagonal move into an empty square.
- Starting a capture is optional, but once a unit captures, it must continue capturing with that unit until no further capture is available.
- If no legal move exists, the Corporation passes.
- Wins by capturing every deployed Hacker or by keeping at least one unit alive after all 33 Hacker turns.

See the in-game **Rules / Правила** dialog or `guerrilla-checkers-rules.md` for the complete restoration notes and table rulings.

## Controls

- **Hackers:** Select two empty intersections, then choose **End deployment**.
- **Corporation:** Select a unit, then select a highlighted destination. Capture chains remain active until complete.
- **EN / РУ:** Switch between English and Russian.
- **New game / Новая игра:** Reset the current match.
- Keyboard users can focus interactive board locations and activate them with **Enter** or **Space**.

## Technology

| Layer | Stack |
| --- | --- |
| Rules engine | Dependency-free, deterministic TypeScript |
| Client | React 18, Vite 5 |
| Language | TypeScript in strict mode |
| Board | Interactive SVG |
| Styling | Custom CSS with neon effects and reduced-motion support |
| Localization | Typed English/Russian dictionaries |
| Verification | Scripted engine scenarios and Playwright browser checks |

The rules engine is independent of React and performs immutable state transitions. The client translates structured gameplay events rather than relying on pre-rendered engine messages.

## Project structure

```text
packages/
├── engine/
│   └── src/
│       ├── engine.ts       # Movement, deployment, captures, and victories
│       ├── index.ts        # Public engine API
│       └── types.ts        # Game state and domain types
└── client/
    └── src/
        ├── components/     # Board, header, panels, help, and victory UI
        ├── i18n/           # English and Russian dictionaries
        ├── App.tsx         # Game interaction and language state
        └── styles.css      # Neon visual theme and responsive layout
```

## Verification

Run the standard checks before committing changes:

```bash
npm run typecheck
npm run build
```

Gameplay should additionally be checked in a browser for both languages, including deployment, diagonal movement, jumping, capture chains, surrounding, passing, victory conditions, and mobile layout.

## Source materials

- `Guerrilla Checkers Handout.pdf` — original core rules and strategic themes.
- `guerrilla-checkers.html` — archived game webpage.
- `GC image terroristf89c.png` and `Guerrilla-Checkers-website228e.jpg` — original interface references.
- `ECCO Facilitator Worksheets.pdf` — facilitated-play worksheet.
- `guerrilla-checkers-rules.md` — restored rules, including clearly identified table rulings.

Original game materials are from Global ECCO / Naval Postgraduate School. Zero Checkers applies a Corporation-versus-Hackers presentation and a new software implementation to the restored mechanics.
