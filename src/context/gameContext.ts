import { createContext, useContext } from 'react';
import type { Action, GameState } from '../types/types';
import { gameInitialState } from './gameState';

export const GameContext = createContext<{
  state: GameState;
  dispatch: React.Dispatch<Action>;
}>({
  state: gameInitialState,
  dispatch: () => {},
});

export const useGame = () => useContext(GameContext);
