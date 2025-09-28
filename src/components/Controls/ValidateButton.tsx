import { useMutation } from '@tanstack/react-query';
import { Button } from '@chakra-ui/react';
import { validateBoard } from '../../api/sudoku';
import { useGame } from '../../context/gameContext';

export default function ValidateButton() {
  const { state, dispatch } = useGame();

  const validateMutation = useMutation({
    mutationFn: () => validateBoard(state.board),
    onSuccess: (res) => {
      if (res) dispatch({ type: 'VALIDATE', payload: res.status });
    },
  });
  return (
    <Button variant="outline" borderWidth={2} flex={1} onClick={() => validateMutation.mutate()}>
      Validate
    </Button>
  );
}
