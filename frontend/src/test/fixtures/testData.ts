import type { DashboardStats, RecentAnalysis } from '@/types/treasury';

export const mockDashboardStatsTest: DashboardStats = {
    totalClients: 10,
    activeAnalyses: 3,
    completedAnalyses: 25,
    pendingRecommendations: 5,
    totalSavingsRealized: 500000,
    avgProcessingTime: 3.5
};

export const mockRecentAnalysesTest: RecentAnalysis[] = [
    {
        id: 'test-1',
        clientName: 'Test Corp',
        status: 'completed',
        uploadedAt: '2024-03-20T14:30:00Z',
        totalRecommendations: 2,
        estimatedBenefit: 50000
    },
    {
        id: 'test-2',
        clientName: 'Another Client',
        status: 'processing',
        uploadedAt: '2024-03-21T10:15:00Z',
        totalRecommendations: 0,
        estimatedBenefit: 0
    }
];
