import type { ArcadeGameModule, ArcadeGameState } from "../../types/game.js";

function buildRound(round: number) {
  const stage = Math.min(5, 1 + Math.floor((round - 1) / 2));
  const divisor = 2 + (round % (3 + stage));
  const quotient = 2 + ((round * 2) % (5 + stage * 2));
  const dividend = divisor * quotient;
  const answer = String(quotient);
  const options = [
    answer,
    String(quotient + 1),
    String(Math.max(1, quotient - 1)),
    String(quotient + 2),
    String(Math.max(1, quotient - 2)),
    String(quotient + 3),
  ];
  return { prompt: `${dividend} ÷ ${divisor} = ?`, options, answer, stage };
}

export const mathWhackGame: ArcadeGameModule = {
  id: "math-whack",
  title: "Math Whack: Molecule Mayhem",
  category: "Math",
  controls: ["HOLE_1", "HOLE_2", "HOLE_3", "HOLE_4", "HOLE_5", "HOLE_6"],
  createState(): ArcadeGameState {
    const r = buildRound(1);
    return {
      gameId: "math-whack",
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
      meta: { lastHole: null },
    };
  },
  applyAction(state: ArcadeGameState, action: string): ArcadeGameState {
    if (state.finished) return state;
    const match = /^HOLE_([1-6])$/.exec(action.toUpperCase());
    if (!match) return state;
    const holeIdx = Number(match[1]) - 1;
    const picked = state.options[holeIdx];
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
      meta: { ...state.meta, lastHole: holeIdx + 1 },
    };
  },
};
