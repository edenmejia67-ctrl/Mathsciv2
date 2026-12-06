export type GameId =
  | "number-catcher"
  | "math-whack"
  | "element-shooter"
  | "dino-discovery"
  | "dont-press-it"
  | "reaction-trap";

export interface ArcadeGameState {
  gameId: GameId;
  title: string;
  category: "Math" | "Science" | "Tricky";
  prompt: string;
  options: string[];
  correctAnswer: string;
  score: number;
  combo: number;
  lives: number;
  round: number;
  stage: number;
  finished: boolean;
  meta: Record<string, unknown>;
}

export interface ArcadeGameModule {
  id: GameId;
  title: string;
  category: "Math" | "Science" | "Tricky";
  controls: readonly string[];
  createState: (seed?: number) => ArcadeGameState;
  applyAction: (state: ArcadeGameState, action: string, nowMs?: number) => ArcadeGameState;
}
