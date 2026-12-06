import type { ArcadeGameModule, ArcadeGameState } from "../../types/game.js";

const NUTRIENTS = ["nitrogen", "phosphorus", "potassium", "water"] as const;

export const dinoDiscoveryGame: ArcadeGameModule = {
  id: "dino-discovery",
  title: "Dino Discovery: Nutrient Rush",
  category: "Science",
  controls: ["JUMP", "SLIDE"],
  createState(): ArcadeGameState {
    return {
      gameId: "dino-discovery",
      title: this.title,
      category: this.category,
      prompt: "JUMP over hazards, SLIDE under high obstacles, collect nutrients!",
      options: ["JUMP", "SLIDE"],
      correctAnswer: "SURVIVE",
      score: 0,
      combo: 0,
      lives: 3,
      round: 1,
      stage: 1,
      finished: false,
      meta: { pose: "RUN", shieldCharges: 0, nutrients: { nitrogen: 0, phosphorus: 0, potassium: 0, water: 0 } },
    };
  },
  applyAction(state: ArcadeGameState, action: string): ArcadeGameState {
    if (state.finished) return state;
    const cmd = action.toUpperCase();
    if (cmd !== "JUMP" && cmd !== "SLIDE") return state;
    const nutrient = NUTRIENTS[(state.round - 1) % NUTRIENTS.length];
    const counts = { ...(state.meta.nutrients as Record<string, number>) };
    counts[nutrient] = (counts[nutrient] ?? 0) + 1;
    let shieldCharges = Number(state.meta.shieldCharges ?? 0);
    let lives = state.lives;
    if (nutrient === "potassium") shieldCharges = Math.min(2, shieldCharges + 1);
    if (nutrient === "water" && lives < 3) lives += 1;
    const combo = state.combo + 1;
    const gain = nutrient === "nitrogen" ? 150 : 100;
    const nextRound = state.round + 1;
    return {
      ...state,
      score: state.score + gain + (combo - 1) * 20,
      combo,
      lives,
      round: nextRound,
      stage: Math.min(5, 1 + Math.floor((nextRound - 1) / 3)),
      prompt: `${cmd} • Collected ${nutrient.toUpperCase()}!`,
      meta: { ...state.meta, pose: cmd, shieldCharges, nutrients: counts },
    };
  },
};
