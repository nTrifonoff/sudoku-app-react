import { useEffect } from 'react';
import { Button } from '@chakra-ui/react';
import { useMutation } from '@tanstack/react-query';
import type { Difficulty } from '../../types/types';
import { useGame } from '../../context/gameContext';
import { getBoard } from '../../api/sudoku';

export default function NewGameButton() {
  const { state, dispatch } = useGame();

  const newBoardMutation = useMutation({
    mutationFn: (difficulty: Difficulty) => getBoard(difficulty),
    onSuccess: (data) => {
      dispatch({
        type: 'SET_BOARD',
        payload: {
          board: data.board,
          initial: data.board.map((row) => [...row]),
          status: 'unsolved',
        },
      });
    },
  });

  useEffect(() => {
    dispatch({ type: 'SET_DIFFICULTY', payload: 'random' });
    newBoardMutation.mutate('random');
  }, []);

  return (
    <Button colorPalette={'blue'} onClick={() => newBoardMutation.mutate(state.difficulty)}>
      New Game
    </Button>
  );
}
