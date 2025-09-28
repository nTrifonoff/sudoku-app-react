import type { GameState, Action, Board } from '../types/types';

const initialBoard: Board = Array.from({ length: 9 }, () => Array(9).fill(0));

const gameInitialState: GameState = {
  board: initialBoard,
  initial: initialBoard,
  selected: { row: 0, column: 0 },
  difficulty: 'random',
  status: 'unsolved',
};

const reducer = (state: GameState, action: Action): GameState => {
  switch (action.type) {
    case 'SET_BOARD':
      return {
        ...state,
        board: action.payload.board,
        initial: action.payload.initial,
        status: action.payload.status,
      };
    case 'SET_DIFFICULTY':
      return { ...state, difficulty: action.payload };
    case 'VALIDATE':
      return { ...state, status: action.payload };
    default:
      return state;
  }
};

export { initialBoard, gameInitialState, reducer };
