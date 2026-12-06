# NEUROCADE Six Games

Standalone GitHub repository containing the gameplay state, round/prompt logic, scoring, penalties, and controller action handlers for all six **NEUROCADE** games:

1. **Number Catcher** (`src/games/01-number-catcher/game.ts`) — Multiplication Rush (`LEFT`, `RIGHT`)
2. **Math Whack** (`src/games/02-math-whack/game.ts`) — Molecule Mayhem (`HOLE_1`–`HOLE_6`)
3. **Element Shooter** (`src/games/03-element-shooter/game.ts`) — Cosmic Chemistry (`LEFT`, `RIGHT`, `FIRE`)
4. **Dino Discovery** (`src/games/04-dino-discovery/game.ts`) — Nutrient Rush (`JUMP`, `SLIDE`, Nitrogen/Phosphorus/Potassium/Water)
5. **Don't Press It!** (`src/games/05-dont-press-it/game.ts`) — The Logic Trap (`RED`, `BLUE`, `GREEN`, `YELLOW`, trap detection)
6. **Reaction Trap** (`src/games/06-reaction-trap/game.ts`) — Split-Second (`ACTION`, reaction timing, false-start detection)

## Setup & Run

```bash
npm install
npm run typecheck
npm test
```
