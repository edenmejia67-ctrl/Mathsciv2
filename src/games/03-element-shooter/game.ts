import type { ArcadeGameModule, ArcadeGameState } from "../../types/game.js";

const BANK = [
  { prompt: "Which element has symbol Na?", answer: "Sodium", options: ["Sodium", "Neon", "Nitrogen", "Nickel"] },
  { prompt: "Which element has symbol Fe?", answer: "Iron", options: ["Fluorine", "Iron", "Fermium", "Francium"] },
  { prompt: "Which element has symbol O?", answer: "Oxygen", options: ["Osmium", "Gold", "Oxygen", "Oganesson"] },
  { prompt: "Atomic number 6 belongs to which element?", answer: "Carbon", options: ["Calcium", "Cobalt", "Copper", "Carbon"] },
];

export const elementShooterGame: ArcadeGameModule = {
  id: "element-shooter",
  title: "Element Shooter: Cosmic Chemistry",
  category: "Science",
  controls: ["LEFT", "RIGHT", "FIRE"],
  createState(): ArcadeGameState {
    const first = BANK[0];
    return {
      gameId: "element-shooter",
      title: this.title,
      category: this.category,
      prompt: first.prompt,
      options: first.options,
      correctAnswer: first.answer,
      score: 0,
      combo: 0,
      lives: 3,
      round: 1,
      stage: 1,
      finished: false,
      meta: { shipLane: 0 },
    };
  },
  applyAction(state: ArcadeGameState, action: string): ArcadeGameState {
    if (state.finished) return state;
    const cmd = action.toUpperCase();
    const lane = Number(state.meta.shipLane ?? 0);
    if (cmd === "LEFT") {
      return { ...state, meta: { ...state.meta, shipLane: Math.max(0, lane - 1) } };
    }
    if (cmd === "RIGHT") {
      return { ...state, meta: { ...state.meta, shipLane: Math.min(3, lane + 1) } };
    }
    if (cmd === "FIRE") {
      const target = state.options[lane];
      const hit = target === state.correctAnswer;
      const nextCombo = hit ? state.combo + 1 : 0;
      const nextLives = hit ? state.lives : Math.max(0, state.lives - 1);
      const nextScore = hit ? state.score + 100 + (nextCombo - 1) * 25 : state.score;
      const nextRound = state.round + 1;
      const nextItem = BANK[(nextRound - 1) % BANK.length];
      return {
        ...state,
        score: nextScore,
        combo: nextCombo,
        lives: nextLives,
        round: nextRound,
        stage: Math.min(6, 1 + Math.floor((nextRound - 1) / 2)),
        prompt: nextItem.prompt,
        options: nextItem.options,
        correctAnswer: nextItem.answer,
        finished: nextLives <= 0,
      };
    }
    return state;
  },
};
