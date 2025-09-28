import { SimpleGrid } from '@chakra-ui/react';
import Cell from './Cell';
import { useGame } from '../../context/gameContext';

export default function Board() {
  const { state, dispatch } = useGame();
  const board = state.board;

  const handleCellChange = (rowIdx: number, columnIdx: number, value: number) => {
    const newBoard = board.map((row) => [...row]);
    newBoard[rowIdx][columnIdx] = value;
    dispatch({
      type: 'SET_BOARD',
      payload: { board: newBoard, initial: state.initial, status: state.status },
    });
  };

  return (
    <SimpleGrid columns={9} maxW="540px">
      {board.map((row, rowIdx) =>
        row.map((column, columnIdx) => {
          const readOnly = state.initial[rowIdx][columnIdx] !== 0;
          return (
            <Cell
              key={`${rowIdx}-${columnIdx}`}
              rowIdx={rowIdx}
              columnIdx={columnIdx}
              value={column}
              readOnly={readOnly}
              onChange={(val) => handleCellChange(rowIdx, columnIdx, val)}
            />
          );
        })
      )}
    </SimpleGrid>
  );
}
