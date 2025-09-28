import type { Board } from '../types/types';

export function encodeParams(board: Board) {
  return `board=${encodeURIComponent(JSON.stringify(board))}`;
}
