import { Input } from '@chakra-ui/react';

type CellProps = {
  value: number;
  readOnly: boolean;
  rowIdx: number;
  columnIdx: number;
  onChange: (val: number) => void;
};

// Get Top and Left Borders
const getTopLeftBorder = (idx: number) =>
  idx === 0 ? '3px solid black' : idx % 3 === 0 ? '2px solid black' : '1px solid #aaa';

// Get Bottom and Right Borders
const getBottomRightBorder = (idx: number, lastIdx: number) =>
  idx === lastIdx ? '3px solid black' : '1px solid #aaa';

export default function Cell({ rowIdx, columnIdx, value, readOnly, onChange }: CellProps) {
  const top = getTopLeftBorder(rowIdx);
  const left = getTopLeftBorder(columnIdx);
  const bottom = getBottomRightBorder(rowIdx, 8);
  const right = getBottomRightBorder(columnIdx, 8);

  return (
    <Input
      value={value === 0 ? '' : value}
      readOnly={readOnly}
      aspectRatio={1}
      h="auto"
      textAlign="center"
      fontSize="xl"
      maxLength={1}
      borderTop={top}
      borderRight={right}
      borderBottom={bottom}
      borderLeft={left}
      borderRadius="0"
      bg="white"
      _readOnly={{ bg: 'gray.200', fontWeight: 'bold' }}
      _focus={{ bg: 'blue.100' }}
      onChange={(e) => {
        const num = Number(e.target.value);
        if (num >= 1 && num <= 9) onChange(num);
        if (e.target.value === '') onChange(0);
      }}
    />
  );
}
