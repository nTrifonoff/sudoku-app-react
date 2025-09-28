import { HStack, Stack } from '@chakra-ui/react';
import { DifficultySelect, NewGameButton, ValidateButton, SolveButton, StatusBox } from '.';

export default function Controls() {
  return (
    <Stack>
      <DifficultySelect />
      <NewGameButton />
      <HStack pt={2}>
        <ValidateButton />
        <SolveButton />
      </HStack>
      <StatusBox />
    </Stack>
  );
}
