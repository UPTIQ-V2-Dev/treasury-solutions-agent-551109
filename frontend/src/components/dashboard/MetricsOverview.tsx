import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, Minus, Clock, DollarSign, Target, Zap } from 'lucide-react';
import type { DashboardStats } from '@/types/treasury';

interface MetricsOverviewProps {
    stats?: DashboardStats;
}

export const MetricsOverview = ({ stats }: MetricsOverviewProps) => {
    if (!stats) return null;

    const completionRate = (stats.completedAnalyses / (stats.completedAnalyses + stats.activeAnalyses)) * 100;
    const avgSavingsPerClient = stats.totalSavingsRealized / stats.totalClients;

    const metrics = [
        {
            title: 'Analysis Completion Rate',
            value: `${completionRate.toFixed(1)}%`,
            description: 'Successfully completed analyses',
            progress: completionRate,
            icon: Target,
            trend: (completionRate > 90 ? 'up' : completionRate > 75 ? 'neutral' : 'down') as 'up' | 'neutral' | 'down',
            detail: `${stats.completedAnalyses} of ${stats.completedAnalyses + stats.activeAnalyses} total`
        },
        {
            title: 'Average Processing Time',
            value: `${stats.avgProcessingTime}min`,
            description: 'Time to complete analysis',
            progress: Math.max(0, 100 - (stats.avgProcessingTime / 10) * 100),
            icon: Clock,
            trend: (stats.avgProcessingTime < 5 ? 'up' : stats.avgProcessingTime < 8 ? 'neutral' : 'down') as
                | 'up'
                | 'neutral'
                | 'down',
            detail: 'Target: < 5 minutes'
        },
        {
            title: 'Avg Savings per Client',
            value: `$${(avgSavingsPerClient / 1000).toFixed(0)}K`,
            description: 'Realized savings per relationship',
            progress: Math.min(100, (avgSavingsPerClient / 100000) * 100),
            icon: DollarSign,
            trend: (avgSavingsPerClient > 60000 ? 'up' : avgSavingsPerClient > 40000 ? 'neutral' : 'down') as
                | 'up'
                | 'neutral'
                | 'down',
            detail: `Total: $${(stats.totalSavingsRealized / 1000000).toFixed(1)}M`
        },
        {
            title: 'Recommendation Efficiency',
            value: `${(((stats.totalClients - stats.pendingRecommendations) / stats.totalClients) * 100).toFixed(0)}%`,
            description: 'Recommendations processed',
            progress: ((stats.totalClients - stats.pendingRecommendations) / stats.totalClients) * 100,
            icon: Zap,
            trend: (stats.pendingRecommendations < 10
                ? 'up'
                : stats.pendingRecommendations < 20
                  ? 'neutral'
                  : 'down') as 'up' | 'neutral' | 'down',
            detail: `${stats.pendingRecommendations} pending approval`
        }
    ];

    const getTrendIcon = (trend: 'up' | 'down' | 'neutral') => {
        switch (trend) {
            case 'up':
                return <TrendingUp className='h-3 w-3 text-green-600' />;
            case 'down':
                return <TrendingDown className='h-3 w-3 text-red-600' />;
            default:
                return <Minus className='h-3 w-3 text-yellow-600' />;
        }
    };

    const getTrendColor = (trend: 'up' | 'down' | 'neutral') => {
        switch (trend) {
            case 'up':
                return 'text-green-600';
            case 'down':
                return 'text-red-600';
            default:
                return 'text-yellow-600';
        }
    };

    return (
        <div className='grid gap-4 md:grid-cols-2'>
            {metrics.map(metric => (
                <Card key={metric.title}>
                    <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                        <div className='space-y-1'>
                            <CardTitle className='text-sm font-medium'>{metric.title}</CardTitle>
                            <CardDescription className='text-xs'>{metric.description}</CardDescription>
                        </div>
                        <div className='flex items-center space-x-2'>
                            {getTrendIcon(metric.trend)}
                            <metric.icon className='h-4 w-4 text-muted-foreground' />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className='space-y-3'>
                            <div className='flex items-baseline space-x-2'>
                                <div className='text-2xl font-bold'>{metric.value}</div>
                                <Badge
                                    variant='outline'
                                    className={getTrendColor(metric.trend)}
                                >
                                    {metric.trend === 'up'
                                        ? 'Good'
                                        : metric.trend === 'down'
                                          ? 'Needs Attention'
                                          : 'Fair'}
                                </Badge>
                            </div>

                            <div className='space-y-2'>
                                <Progress
                                    value={metric.progress}
                                    className='w-full'
                                />
                                <p className='text-xs text-muted-foreground'>{metric.detail}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
};
