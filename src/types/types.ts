type Board = Array<Array<number>>;

type Difficulty = 'easy' | 'medium' | 'hard' | 'random';
type Status = 'unsolved' | 'broken' | 'unsolvable' | 'solved';

type GameState = {
  board: Board;
  initial: Board;
  selected: { row: number; column: number } | null;
  difficulty: Difficulty;
  status: Status;
};

type Action =
  | { type: 'SET_BOARD'; payload: { board: Board; initial: Board; status: Status } }
  | { type: 'SET_DIFFICULTY'; payload: Difficulty }
  | { type: 'VALIDATE'; payload: Status };

export type { Board, Difficulty, Status, GameState, Action };
