import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Upload, TrendingUp, Clock, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { DashboardStats } from '@/types/treasury';

interface WelcomeHeaderProps {
    stats?: DashboardStats;
}

export const WelcomeHeader = ({ stats }: WelcomeHeaderProps) => {
    const currentHour = new Date().getHours();
    const greeting = currentHour < 12 ? 'Good morning' : currentHour < 18 ? 'Good afternoon' : 'Good evening';

    return (
        <div className='space-y-6'>
            <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
                <div>
                    <h1 className='text-3xl font-bold tracking-tight'>{greeting}, John</h1>
                    <p className='text-muted-foreground'>Here's what's happening with your treasury solutions today.</p>
                </div>

                <div className='flex flex-col gap-2 sm:flex-row'>
                    <Button asChild>
                        <Link to='/upload'>
                            <Upload className='mr-2 h-4 w-4' />
                            Upload Statement
                        </Link>
                    </Button>
                    <Button
                        variant='outline'
                        asChild
                    >
                        <Link to='/analysis'>
                            <TrendingUp className='mr-2 h-4 w-4' />
                            View Analysis
                        </Link>
                    </Button>
                </div>
            </div>

            {/* Quick Stats Cards */}
            <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-4'>
                <Card>
                    <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                        <CardTitle className='text-sm font-medium'>Total Clients</CardTitle>
                        <Users className='h-4 w-4 text-muted-foreground' />
                    </CardHeader>
                    <CardContent>
                        <div className='text-2xl font-bold'>{stats?.totalClients || 0}</div>
                        <p className='text-xs text-muted-foreground'>Active relationships</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                        <CardTitle className='text-sm font-medium'>Active Analyses</CardTitle>
                        <TrendingUp className='h-4 w-4 text-muted-foreground' />
                    </CardHeader>
                    <CardContent>
                        <div className='text-2xl font-bold'>{stats?.activeAnalyses || 0}</div>
                        <p className='text-xs text-muted-foreground'>Currently processing</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                        <CardTitle className='text-sm font-medium'>Pending Recommendations</CardTitle>
                        <Clock className='h-4 w-4 text-muted-foreground' />
                    </CardHeader>
                    <CardContent>
                        <div className='text-2xl font-bold'>{stats?.pendingRecommendations || 0}</div>
                        <p className='text-xs text-muted-foreground'>Awaiting approval</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                        <CardTitle className='text-sm font-medium'>Total Savings</CardTitle>
                        <div className='h-4 w-4 text-green-600'>$</div>
                    </CardHeader>
                    <CardContent>
                        <div className='text-2xl font-bold'>
                            ${((stats?.totalSavingsRealized || 0) / 1000000).toFixed(1)}M
                        </div>
                        <p className='text-xs text-muted-foreground'>Realized through recommendations</p>
                    </CardContent>
                </Card>
            </div>

            {/* System Health Indicator */}
            {stats && (
                <Card>
                    <CardHeader>
                        <CardTitle className='text-lg'>System Performance</CardTitle>
                        <CardDescription>Current processing efficiency and system health</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className='flex items-center justify-between'>
                            <div className='flex items-center gap-2'>
                                <Badge
                                    variant='secondary'
                                    className='bg-green-100 text-green-700'
                                >
                                    Operational
                                </Badge>
                                <span className='text-sm text-muted-foreground'>All systems running normally</span>
                            </div>
                            <div className='text-right'>
                                <div className='text-sm font-medium'>Avg Processing Time</div>
                                <div className='text-xs text-muted-foreground'>{stats.avgProcessingTime} minutes</div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
};
