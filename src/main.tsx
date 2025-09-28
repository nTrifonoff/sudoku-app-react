import React from 'react';
import ReactDOM from 'react-dom/client';
import { ChakraProvider } from '@chakra-ui/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { system } from '@chakra-ui/react/preset';
import App from './App';
import { GameProvider } from './context/GameProvider';

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <ChakraProvider value={system}>
        <GameProvider>
          <App />
        </GameProvider>
      </ChakraProvider>
    </QueryClientProvider>
  </React.StrictMode>
);
