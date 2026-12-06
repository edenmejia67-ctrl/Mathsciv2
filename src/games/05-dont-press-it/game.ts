import type { ArcadeGameModule, ArcadeGameState } from "../../types/game.js";

const RULES = [
  { prompt: "Press BLUE", expected: "BLUE", trap: false },
  { prompt: "TRAP SIGNAL! Do NOT press anything!", expected: "NONE", trap: true },
  { prompt: "Press GREEN", expected: "GREEN", trap: false },
  { prompt: "Newest rule: press YELLOW", expected: "YELLOW", trap: false },
];

export const dontPressItGame: ArcadeGameModule = {
  id: "dont-press-it",
  title: "Don't Press It!: The Logic Trap",
  category: "Tricky",
  controls: ["RED", "BLUE", "GREEN", "YELLOW"],
  createState(): ArcadeGameState {
    const r = RULES[0];
    return {
      gameId: "dont-press-it",
      title: this.title,
      category: this.category,
      prompt: r.prompt,
      options: ["RED", "BLUE", "GREEN", "YELLOW"],
      correctAnswer: r.expected,
      score: 0,
      combo: 0,
      lives: 3,
      round: 1,
      stage: 1,
      finished: false,
      meta: { trapActive: r.trap },
    };
  },
  applyAction(state: ArcadeGameState, action: string): ArcadeGameState {
    if (state.finished) return state;
    const cmd = action.toUpperCase();
    if (!["RED", "BLUE", "GREEN", "YELLOW"].includes(cmd)) return state;
    const trapActive = Boolean(state.meta.trapActive);
    const hit = !trapActive && cmd === state.correctAnswer;
    const nextCombo = hit ? state.combo + 1 : 0;
    const nextLives = hit ? state.lives : Math.max(0, state.lives - 1);
    const nextScore = hit ? state.score + 120 + (nextCombo - 1) * 25 : Math.max(0, state.score - 50);
    const nextRound = state.round + 1;
    const nextRule = RULES[(nextRound - 1) % RULES.length];
    return {
      ...state,
      score: nextScore,
      combo: nextCombo,
      lives: nextLives,
      round: nextRound,
      stage: Math.min(5, 1 + Math.floor((nextRound - 1) / 2)),
      prompt: nextRule.prompt,
      correctAnswer: nextRule.expected,
      finished: nextLives <= 0,
      meta: { ...state.meta, trapActive: nextRule.trap },
    };
  },
};
