import assert from "node:assert/strict";
import test from "node:test";
import { GAME_REGISTRY } from "../src/registry.js";
import { numberCatcherGame } from "../src/games/01-number-catcher/game.js";
import { mathWhackGame } from "../src/games/02-math-whack/game.js";
import { elementShooterGame } from "../src/games/03-element-shooter/game.js";
import { dinoDiscoveryGame } from "../src/games/04-dino-discovery/game.js";
import { dontPressItGame } from "../src/games/05-dont-press-it/game.js";
import { reactionTrapGame } from "../src/games/06-reaction-trap/game.js";

test("all six NEUROCADE games initialize and process actions", () => {
  assert.equal(Object.keys(GAME_REGISTRY).length, 6);

  // 1. Number Catcher: start at basketLane 1; LEFT moves to lane 0 (correct answer "54" for round 1: 9 x 6 = 54)
  const s1 = numberCatcherGame.applyAction(numberCatcherGame.createState(), "LEFT");
  assert.equal(s1.round, 2);
  assert.equal(s1.score, 100);

  // 2. Math Whack: HOLE_1 picks options[0] (correct answer for round 1) -> 100 pts on first hit
  const s2 = mathWhackGame.applyAction(mathWhackGame.createState(), "HOLE_1");
  assert.equal(s2.score, 100);
  assert.equal(s2.round, 2);

  // 3. Element Shooter: shipLane starts at 0; options[0] is "Sodium" (correct answer) -> 100 pts on first hit
  const s3 = elementShooterGame.applyAction(elementShooterGame.createState(), "FIRE");
  assert.equal(s3.score, 100);
  assert.equal(s3.round, 2);

  // 4. Dino Discovery: JUMP collects first nutrient ("nitrogen" -> 150 pts)
  const s4 = dinoDiscoveryGame.applyAction(dinoDiscoveryGame.createState(), "JUMP");
  assert.equal(s4.round, 2);
  assert.equal(s4.score, 150);

  // 5. Don't Press It!: BLUE matches first rule ("Press BLUE") -> 120 pts
  const s5 = dontPressItGame.applyAction(dontPressItGame.createState(), "BLUE");
  assert.equal(s5.score, 120);
  assert.equal(s5.round, 2);

  // 6. Reaction Trap: ACTION inside GO window records 1 trial and awards points
  const start = 10000;
  const init6 = reactionTrapGame.createState(start);
  const s6 = reactionTrapGame.applyAction(init6, "ACTION", start + 1500);
  assert.equal(s6.meta.trials.length, 1);
  assert.ok(s6.score >= 100);
});
