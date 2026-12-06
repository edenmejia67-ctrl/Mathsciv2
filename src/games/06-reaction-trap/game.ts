import type { ArcadeGameModule, ArcadeGameState } from "../../types/game.js";

export const reactionTrapGame: ArcadeGameModule = {
  id: "reaction-trap",
  title: "Reaction Trap: Split-Second",
  category: "Tricky",
  controls: ["ACTION"],
  createState(nowMs = Date.now()): ArcadeGameState {
    return {
      gameId: "reaction-trap",
      title: this.title,
      category: this.category,
      prompt: "WAIT... Look for GO!",
      options: ["ACTION"],
      correctAnswer: "GO",
      score: 0,
      combo: 0,
      lives: 3,
      round: 1,
      stage: 1,
      finished: false,
      meta: { goStartMs: nowMs + 1000, goEndMs: nowMs + 5000, trials: [] as number[], falseStarts: 0 },
    };
  },
  applyAction(state: ArcadeGameState, action: string, nowMs = Date.now()): ArcadeGameState {
    if (state.finished || action.toUpperCase() !== "ACTION") return state;
    const goStartMs = Number(state.meta.goStartMs ?? 0);
    const goEndMs = Number(state.meta.goEndMs ?? 0);
    const trials = [...((state.meta.trials as number[]) ?? [])];
    const falseStarts = Number(state.meta.falseStarts ?? 0);

    if (nowMs < goStartMs || nowMs > goEndMs) {
      const nextLives = Math.max(0, state.lives - 1);
      return {
        ...state,
        score: Math.max(0, state.score - 75),
        combo: 0,
        lives: nextLives,
        prompt: "FALSE START! Wait for GO!",
        finished: nextLives <= 0,
        meta: { ...state.meta, falseStarts: falseStarts + 1 },
      };
    }

    const rt = Math.max(140, Math.min(1200, nowMs - goStartMs + 180));
    trials.push(rt);
    const done = trials.length >= 3;
    const nextRound = state.round + 1;
    return {
      ...state,
      score: state.score + Math.max(100, Math.round(600 - rt * 0.3)),
      combo: state.combo + 1,
      round: nextRound,
      stage: Math.min(3, trials.length + 1),
      prompt: done ? "3 Trials Complete!" : `GO HIT (${rt} ms)! Wait for next GO...`,
      finished: done,
      meta: {
        ...state.meta,
        trials,
        goStartMs: nowMs + 1200,
        goEndMs: nowMs + 5200,
      },
    };
  },
};
