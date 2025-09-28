import React, { useReducer } from 'react';
import { gameInitialState, reducer } from './gameState';
import { GameContext } from './gameContext';

const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, gameInitialState);
  return <GameContext.Provider value={{ state, dispatch }}>{children}</GameContext.Provider>;
};

export { GameProvider };
