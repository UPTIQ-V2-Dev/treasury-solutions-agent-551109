import { http, HttpResponse } from 'msw';
import { mockDashboardStats, mockRecentAnalyses } from '@/data/mockData';

export const handlers = [
    // Dashboard API handlers
    http.get('/api/dashboard/stats', () => {
        return HttpResponse.json(mockDashboardStats);
    }),

    http.get('/api/analyses/recent', ({ request }) => {
        const url = new URL(request.url);
        const limit = parseInt(url.searchParams.get('limit') || '10');
        const page = parseInt(url.searchParams.get('page') || '1');

        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + limit;
        const results = mockRecentAnalyses.slice(startIndex, endIndex);

        return HttpResponse.json({
            results,
            page,
            limit,
            totalPages: Math.ceil(mockRecentAnalyses.length / limit),
            totalResults: mockRecentAnalyses.length
        });
    })
];
