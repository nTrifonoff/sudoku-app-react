import { Container, HStack, Heading, VStack } from '@chakra-ui/react';
import Board from '../components/Board/Board';
import Controls from '../components/Controls/Controls';

export default function Game() {
  return (
    <Container py={10} centerContent height={'100vh'}>
      <HStack
        spaceX={{ base: 0, md: 5 }}
        spaceY={{ base: 5, md: 0 }}
        display={{ base: 'block', md: 'flex' }}
      >
        <VStack>
          <Heading fontWeight="normal" size="5xl">
            Sudoku
          </Heading>
          <Board />
        </VStack>
        <Controls />
      </HStack>
    </Container>
  );
}
