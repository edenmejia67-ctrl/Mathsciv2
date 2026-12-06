import type { ArcadeGameModule, ArcadeGameState } from "../../types/game.js";

function buildRound(round: number) {
  const stage = Math.min(5, 1 + Math.floor((round - 1) / 2));
  const a = 2 + ((round * 3 + stage) % (5 + stage * 2));
  const b = 2 + ((round * 2 + stage) % (5 + stage * 2));
  const answer = String(a * b);
  const options = [answer, String(a * b + stage * 2), String(Math.max(1, a * b - stage * 2))];
  return { prompt: `${a} × ${b} = ?`, options, answer, stage };
}

export const numberCatcherGame: ArcadeGameModule = {
  id: "number-catcher",
  title: "Number Catcher: Multiplication Rush",
  category: "Math",
  controls: ["LEFT", "RIGHT"],
  createState(): ArcadeGameState {
    const r = buildRound(1);
    return {
      gameId: "number-catcher",
      title: this.title,
      category: this.category,
      prompt: r.prompt,
      options: r.options,
      correctAnswer: r.answer,
      score: 0,
      combo: 0,
      lives: 3,
      round: 1,
      stage: r.stage,
      finished: false,
      meta: { basketLane: 1 },
    };
  },
  applyAction(state: ArcadeGameState, action: string): ArcadeGameState {
    if (state.finished) return state;
    const cmd = action.toUpperCase();
    if (cmd !== "LEFT" && cmd !== "RIGHT") return state;
    const currentLane = Number(state.meta.basketLane ?? 1);
    const nextLane = cmd === "LEFT" ? Math.max(0, currentLane - 1) : Math.min(2, currentLane + 1);
    const picked = state.options[nextLane];
    const hit = picked === state.correctAnswer;
    const nextCombo = hit ? state.combo + 1 : 0;
    const nextLives = hit ? state.lives : Math.max(0, state.lives - 1);
    const nextScore = hit ? state.score + 100 + (nextCombo - 1) * 25 : state.score;
    const nextRound = state.round + 1;
    const built = buildRound(nextRound);
    return {
      ...state,
      score: nextScore,
      combo: nextCombo,
      lives: nextLives,
      round: nextRound,
      stage: built.stage,
      prompt: built.prompt,
      options: built.options,
      correctAnswer: built.answer,
      finished: nextLives <= 0,
      meta: { ...state.meta, basketLane: nextLane },
    };
  },
};
