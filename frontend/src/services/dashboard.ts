import { api } from '@/lib/api';
import type { DashboardStats, RecentAnalysis, AnalysisFilters } from '@/types/treasury';
import type { PaginatedResponse } from '@/types/api';
import { mockDashboardStats, mockRecentAnalyses } from '@/data/mockData';

export const getDashboardStats = async (): Promise<DashboardStats> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        return new Promise(resolve => {
            setTimeout(() => resolve(mockDashboardStats), 500);
        });
    }

    const response = await api.get<DashboardStats>('/api/dashboard/stats');
    return response.data;
};

export const getRecentAnalyses = async (
    limit = 10,
    page = 1,
    filters: AnalysisFilters = {}
): Promise<PaginatedResponse<RecentAnalysis>> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
        const filteredAnalyses = mockRecentAnalyses.filter(analysis => {
            if (filters.status && analysis.status !== filters.status) return false;
            if (filters.dateFrom) {
                const analysisDate = new Date(analysis.uploadedAt);
                const fromDate = new Date(filters.dateFrom);
                if (analysisDate < fromDate) return false;
            }
            if (filters.dateTo) {
                const analysisDate = new Date(analysis.uploadedAt);
                const toDate = new Date(filters.dateTo);
                if (analysisDate > toDate) return false;
            }
            return true;
        });

        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + limit;
        const paginatedResults = filteredAnalyses.slice(startIndex, endIndex);

        return new Promise(resolve => {
            setTimeout(
                () =>
                    resolve({
                        results: paginatedResults,
                        page,
                        limit,
                        totalPages: Math.ceil(filteredAnalyses.length / limit),
                        totalResults: filteredAnalyses.length
                    }),
                300
            );
        });
    }

    const params = new URLSearchParams({
        limit: limit.toString(),
        page: page.toString(),
        ...Object.fromEntries(Object.entries(filters).filter(([_, value]) => value !== undefined))
    });

    const response = await api.get<PaginatedResponse<RecentAnalysis>>(`/api/analyses/recent?${params.toString()}`);
    return response.data;
};
