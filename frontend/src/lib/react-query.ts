import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 5 * 60 * 1000, // 5 minutes
            gcTime: 10 * 60 * 1000, // 10 minutes (previously cacheTime)
            retry: (failureCount, error) => {
                // Don't retry on 4xx errors except 429 (rate limiting)
                if (error && typeof error === 'object' && 'status' in error) {
                    const status = (error as any).status;
                    if (status >= 400 && status < 500 && status !== 429) {
                        return false;
                    }
                }
                return failureCount < 3;
            },
            refetchOnWindowFocus: false
        },
        mutations: {
            retry: 1
        }
    }
});
