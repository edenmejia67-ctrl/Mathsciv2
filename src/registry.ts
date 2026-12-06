import type { ArcadeGameModule, GameId } from "./types/game.js";
import { numberCatcherGame } from "./games/01-number-catcher/game.js";
import { mathWhackGame } from "./games/02-math-whack/game.js";
import { elementShooterGame } from "./games/03-element-shooter/game.js";
import { dinoDiscoveryGame } from "./games/04-dino-discovery/game.js";
import { dontPressItGame } from "./games/05-dont-press-it/game.js";
import { reactionTrapGame } from "./games/06-reaction-trap/game.js";

export const GAME_REGISTRY: Record<GameId, ArcadeGameModule> = {
  "number-catcher": numberCatcherGame,
  "math-whack": mathWhackGame,
  "element-shooter": elementShooterGame,
  "dino-discovery": dinoDiscoveryGame,
  "dont-press-it": dontPressItGame,
  "reaction-trap": reactionTrapGame,
};
