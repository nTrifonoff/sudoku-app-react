import { Box, Text } from '@chakra-ui/react';
import { useGame } from '../../context/gameContext';

export default function StatusBox() {
  const { state } = useGame();
  return (
    <Box
      bg="blue.50"
      borderRadius="md"
      p={2}
      textAlign="center"
      borderWidth="2px"
      borderColor="blue.200"
    >
      <Text color="blue.700" fontWeight="medium">
        Status: {state.status}
      </Text>
    </Box>
  );
}
