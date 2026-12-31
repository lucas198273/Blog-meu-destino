import { QueryClient } from '@tanstack/react-query';
import { ApiError } from './errors';

/**
 * Cliente global do TanStack Query:
 * cache longo (5 min fresco / 30 min em GC), sem refetch em foco ou reconexão
 * e uma única tentativa de retry por query.
 * 429 (limite de requisições) nunca é repetido: repetir só aumenta a contagem.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 30,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
      retry: (failureCount, error) => {
        if (error instanceof ApiError && error.status === 429) return false;
        return failureCount < 1;
      },
      retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 8000),
    },
  },
});
