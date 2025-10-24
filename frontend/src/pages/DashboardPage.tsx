import { useQuery } from '@tanstack/react-query';
import { WelcomeHeader } from '@/components/dashboard/WelcomeHeader';
import { RecentAnalyses } from '@/components/dashboard/RecentAnalyses';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { MetricsOverview } from '@/components/dashboard/MetricsOverview';
import { getDashboardStats, getRecentAnalyses } from '@/services/dashboard';

export const DashboardPage = () => {
    const {
        data: stats,
        isLoading: statsLoading,
        error: statsError
    } = useQuery({
        queryKey: ['dashboard', 'stats'],
        queryFn: getDashboardStats,
        refetchInterval: 5 * 60 * 1000, // Refetch every 5 minutes
        staleTime: 2 * 60 * 1000 // Consider data stale after 2 minutes
    });

    const {
        data: recentAnalysesData,
        isLoading: analysesLoading,
        error: analysesError
    } = useQuery({
        queryKey: ['dashboard', 'recent-analyses'],
        queryFn: () => getRecentAnalyses(4), // Get 4 most recent analyses
        refetchInterval: 2 * 60 * 1000, // Refetch every 2 minutes
        staleTime: 1 * 60 * 1000 // Consider data stale after 1 minute
    });

    if (statsError || analysesError) {
        console.error('Dashboard error:', { statsError, analysesError });
    }

    return (
        <div className='flex-1 space-y-6 p-6'>
            {/* Welcome Header with Quick Stats */}
            <WelcomeHeader stats={statsLoading ? undefined : stats} />

            {/* Main Content Grid */}
            <div className='grid gap-6 lg:grid-cols-3'>
                {/* Left Column - Recent Analyses (2/3 width) */}
                <div className='lg:col-span-2 space-y-6'>
                    <RecentAnalyses
                        analyses={recentAnalysesData?.results}
                        loading={analysesLoading}
                    />

                    {/* Metrics Overview */}
                    {stats && <MetricsOverview stats={stats} />}
                </div>

                {/* Right Column - Quick Actions (1/3 width) */}
                <div className='space-y-6'>
                    <QuickActions />
                </div>
            </div>
        </div>
    );
};
