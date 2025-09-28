import { encodeParams } from '../lib/encodeParams';
import type { Board, Status, Difficulty } from '../types/types';

const BASE_URL = 'https://sugoku.onrender.com';

type BoardResponse = { board: Board };
type ValidateResponse = { status: Status };
type SolveResponse = { difficulty: Difficulty; solution: Board; status: Status };

async function apiClient<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, options);
  if (!res.ok) {
    throw new Error(`API error (${res.status}): ${path}`);
  }
  return res.json() as Promise<T>;
}

export async function getBoard(difficulty: Difficulty = 'random'): Promise<BoardResponse> {
  return apiClient<BoardResponse>(`/board?difficulty=${difficulty}`);
}

export async function validateBoard(board: Board): Promise<ValidateResponse> {
  return apiClient<ValidateResponse>(`/validate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: encodeParams(board),
  });
}

export async function solveBoard(board: Board): Promise<SolveResponse> {
  return apiClient<SolveResponse>(`/solve`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: encodeParams(board),
  });
}
