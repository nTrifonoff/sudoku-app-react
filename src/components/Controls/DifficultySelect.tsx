import { useState } from 'react';
import { createListCollection, Portal, Select } from '@chakra-ui/react';
import type { Difficulty } from '../../types/types';
import { useGame } from '../../context/gameContext';

const options = createListCollection({
  items: [
    { label: 'Easy', value: 'easy' },
    { label: 'Medium', value: 'medium' },
    { label: 'Hard', value: 'hard' },
    { label: 'Random', value: 'random' },
  ],
});

export default function DifficultySelect() {
  const { dispatch } = useGame();

  const [difficulty, setDifficulty] = useState<Difficulty[]>(['random']);

  const handleDifficultyChange = (newDifficulty: Difficulty) => {
    setDifficulty([newDifficulty]);
    dispatch({ type: 'SET_DIFFICULTY', payload: newDifficulty });
  };
  return (
    <Select.Root
      collection={options}
      minW="300px"
      value={difficulty}
      onValueChange={(e) => handleDifficultyChange(e.value[0] as Difficulty)}
    >
      <Select.Label>Difficulty</Select.Label>
      <Select.Control>
        <Select.Trigger>
          <Select.ValueText />
        </Select.Trigger>
        <Select.IndicatorGroup>
          <Select.Indicator />
        </Select.IndicatorGroup>
      </Select.Control>
      <Portal>
        <Select.Positioner>
          <Select.Content>
            {options.items.map((option) => (
              <Select.Item item={option} key={option.value}>
                {option.label}
                <Select.ItemIndicator />
              </Select.Item>
            ))}
          </Select.Content>
        </Select.Positioner>
      </Portal>
    </Select.Root>
  );
}
