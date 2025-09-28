import { Button } from '@chakra-ui/react';
import { useMutation } from '@tanstack/react-query';
import { solveBoard } from '../../api/sudoku';
import { useGame } from '../../context/gameContext';

export default function SolveButton() {
  const { state, dispatch } = useGame();

  const solveMutation = useMutation({
    mutationFn: () => solveBoard(state.board),
    onSuccess: (res) => {
      dispatch({
        type: 'SET_BOARD',
        payload: { board: res.solution, initial: state.initial, status: res.status },
      });
    },
  });
  return (
    <Button variant="outline" borderWidth="2px" flex={1} onClick={() => solveMutation.mutate()}>
      Solve
    </Button>
  );
}
