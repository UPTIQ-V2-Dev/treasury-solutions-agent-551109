import { describe, it, expect, beforeEach, vi } from 'vitest';
import { getDashboardStats, getRecentAnalyses } from '../dashboard';
import { mockDashboardStats, mockRecentAnalyses } from '@/data/mockData';
import * as api from '@/lib/api';

// Mock the API module
vi.mock('@/lib/api', () => ({
    api: {
        get: vi.fn()
    }
}));

const mockedApi = vi.mocked(api.api);

describe('Dashboard Service', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        // Reset environment variable
        import.meta.env.VITE_USE_MOCK_DATA = 'false';
    });

    describe('getDashboardStats', () => {
        it('returns mock data when VITE_USE_MOCK_DATA is true', async () => {
            import.meta.env.VITE_USE_MOCK_DATA = 'true';

            const result = await getDashboardStats();

            expect(result).toEqual(mockDashboardStats);
            expect(mockedApi.get).not.toHaveBeenCalled();
        });

        it('calls API when VITE_USE_MOCK_DATA is false', async () => {
            import.meta.env.VITE_USE_MOCK_DATA = 'false';
            mockedApi.get.mockResolvedValueOnce({ data: mockDashboardStats });

            const result = await getDashboardStats();

            expect(mockedApi.get).toHaveBeenCalledWith('/api/dashboard/stats');
            expect(result).toEqual(mockDashboardStats);
        });

        it('handles API errors properly', async () => {
            import.meta.env.VITE_USE_MOCK_DATA = 'false';
            const error = new Error('API Error');
            mockedApi.get.mockRejectedValueOnce(error);

            await expect(getDashboardStats()).rejects.toThrow('API Error');
            expect(mockedApi.get).toHaveBeenCalledWith('/api/dashboard/stats');
        });
    });

    describe('getRecentAnalyses', () => {
        it('returns mock data when VITE_USE_MOCK_DATA is true', async () => {
            import.meta.env.VITE_USE_MOCK_DATA = 'true';

            const result = await getRecentAnalyses(4, 1, {});

            expect(result.results).toEqual(mockRecentAnalyses.slice(0, 4));
            expect(result.page).toBe(1);
            expect(result.limit).toBe(4);
            expect(result.totalResults).toBe(mockRecentAnalyses.length);
            expect(mockedApi.get).not.toHaveBeenCalled();
        });

        it('calls API with correct parameters when VITE_USE_MOCK_DATA is false', async () => {
            import.meta.env.VITE_USE_MOCK_DATA = 'false';
            const mockResponse = {
                results: mockRecentAnalyses.slice(0, 2),
                page: 1,
                limit: 2,
                totalPages: 2,
                totalResults: 4
            };
            mockedApi.get.mockResolvedValueOnce({ data: mockResponse });

            const result = await getRecentAnalyses(2, 1, {});

            expect(mockedApi.get).toHaveBeenCalledWith('/api/analyses/recent?limit=2&page=1');
            expect(result).toEqual(mockResponse);
        });

        it('applies filters correctly in mock mode', async () => {
            import.meta.env.VITE_USE_MOCK_DATA = 'true';

            const result = await getRecentAnalyses(10, 1, { status: 'completed' });

            const completedAnalyses = result.results.filter(a => a.status === 'completed');
            expect(completedAnalyses.length).toBe(result.results.length);
        });

        it('applies date filters correctly in mock mode', async () => {
            import.meta.env.VITE_USE_MOCK_DATA = 'true';

            const result = await getRecentAnalyses(10, 1, {
                dateFrom: '2024-03-20T00:00:00Z',
                dateTo: '2024-03-22T23:59:59Z'
            });

            result.results.forEach(analysis => {
                const analysisDate = new Date(analysis.uploadedAt);
                const fromDate = new Date('2024-03-20T00:00:00Z');
                const toDate = new Date('2024-03-22T23:59:59Z');

                expect(analysisDate.getTime()).toBeGreaterThanOrEqual(fromDate.getTime());
                expect(analysisDate.getTime()).toBeLessThanOrEqual(toDate.getTime());
            });
        });

        it('handles pagination correctly in mock mode', async () => {
            import.meta.env.VITE_USE_MOCK_DATA = 'true';

            const page1 = await getRecentAnalyses(2, 1, {});
            const page2 = await getRecentAnalyses(2, 2, {});

            expect(page1.results).toHaveLength(2);
            expect(page1.page).toBe(1);
            expect(page2.page).toBe(2);
            expect(page1.results[0].id).not.toBe(page2.results[0]?.id);
        });

        it('includes filters in API query parameters', async () => {
            import.meta.env.VITE_USE_MOCK_DATA = 'false';
            const mockResponse = {
                results: [],
                page: 1,
                limit: 10,
                totalPages: 0,
                totalResults: 0
            };
            mockedApi.get.mockResolvedValueOnce({ data: mockResponse });

            await getRecentAnalyses(10, 1, {
                status: 'completed',
                clientId: 'client-1',
                relationshipManager: 'John Doe'
            });

            expect(mockedApi.get).toHaveBeenCalledWith(
                '/api/analyses/recent?limit=10&page=1&status=completed&clientId=client-1&relationshipManager=John+Doe'
            );
        });

        it('handles API errors in real mode', async () => {
            import.meta.env.VITE_USE_MOCK_DATA = 'false';
            const error = new Error('Network Error');
            mockedApi.get.mockRejectedValueOnce(error);

            await expect(getRecentAnalyses()).rejects.toThrow('Network Error');
        });

        it('uses default parameters when not provided', async () => {
            import.meta.env.VITE_USE_MOCK_DATA = 'true';

            const result = await getRecentAnalyses();

            expect(result.limit).toBe(10);
            expect(result.page).toBe(1);
        });

        it('returns correct pagination metadata in mock mode', async () => {
            import.meta.env.VITE_USE_MOCK_DATA = 'true';

            const result = await getRecentAnalyses(2, 1, {});

            expect(result.totalPages).toBe(Math.ceil(mockRecentAnalyses.length / 2));
            expect(result.totalResults).toBe(mockRecentAnalyses.length);
            expect(result.limit).toBe(2);
            expect(result.page).toBe(1);
        });
    });
});
