import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { BarChart3, Clock, CheckCircle, AlertCircle, ArrowRight, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';
import type { RecentAnalysis } from '@/types/treasury';

interface RecentAnalysesProps {
    analyses?: RecentAnalysis[];
    loading?: boolean;
}

const getStatusIcon = (status: string) => {
    switch (status) {
        case 'completed':
            return <CheckCircle className='h-4 w-4 text-green-600' />;
        case 'processing':
            return <Clock className='h-4 w-4 text-yellow-600 animate-pulse' />;
        case 'analyzed':
            return <BarChart3 className='h-4 w-4 text-blue-600' />;
        case 'error':
            return <AlertCircle className='h-4 w-4 text-red-600' />;
        default:
            return <Clock className='h-4 w-4 text-gray-600' />;
    }
};

const getStatusBadge = (status: string) => {
    switch (status) {
        case 'completed':
            return (
                <Badge
                    variant='secondary'
                    className='bg-green-100 text-green-700'
                >
                    Completed
                </Badge>
            );
        case 'processing':
            return (
                <Badge
                    variant='secondary'
                    className='bg-yellow-100 text-yellow-700'
                >
                    Processing
                </Badge>
            );
        case 'analyzed':
            return (
                <Badge
                    variant='secondary'
                    className='bg-blue-100 text-blue-700'
                >
                    Analyzed
                </Badge>
            );
        case 'error':
            return <Badge variant='destructive'>Error</Badge>;
        default:
            return <Badge variant='outline'>{status}</Badge>;
    }
};

const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
};

export const RecentAnalyses = ({ analyses, loading }: RecentAnalysesProps) => {
    if (loading) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Recent Analyses</CardTitle>
                    <CardDescription>Latest client statement analyses and their status</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className='space-y-4'>
                        {[...Array(4)].map((_, i) => (
                            <div
                                key={i}
                                className='flex items-center space-x-4 p-3 rounded-lg border'
                            >
                                <Skeleton className='h-8 w-8 rounded' />
                                <div className='space-y-2 flex-1'>
                                    <Skeleton className='h-4 w-48' />
                                    <Skeleton className='h-3 w-32' />
                                </div>
                                <Skeleton className='h-6 w-20' />
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        );
    }

    if (!analyses || analyses.length === 0) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Recent Analyses</CardTitle>
                    <CardDescription>Latest client statement analyses and their status</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className='flex flex-col items-center justify-center py-8 text-center'>
                        <BarChart3 className='h-12 w-12 text-muted-foreground mb-4' />
                        <h3 className='text-lg font-medium mb-2'>No analyses yet</h3>
                        <p className='text-sm text-muted-foreground mb-4'>
                            Upload a client statement to get started with treasury analysis
                        </p>
                        <Button asChild>
                            <Link to='/upload'>Upload Statement</Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardHeader className='flex flex-row items-center justify-between'>
                <div>
                    <CardTitle>Recent Analyses</CardTitle>
                    <CardDescription>Latest client statement analyses and their status</CardDescription>
                </div>
                <Button
                    variant='outline'
                    size='sm'
                    asChild
                >
                    <Link to='/analysis'>
                        View All
                        <ArrowRight className='ml-2 h-4 w-4' />
                    </Link>
                </Button>
            </CardHeader>
            <CardContent>
                <div className='space-y-4'>
                    {analyses.map(analysis => (
                        <div
                            key={analysis.id}
                            className='flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors'
                        >
                            <div className='flex items-center space-x-4'>
                                <div className='flex-shrink-0'>{getStatusIcon(analysis.status)}</div>
                                <div className='min-w-0 flex-1'>
                                    <div className='flex items-center gap-2 mb-1'>
                                        <h4 className='text-sm font-medium truncate'>{analysis.clientName}</h4>
                                        {getStatusBadge(analysis.status)}
                                    </div>
                                    <div className='flex items-center gap-4 text-xs text-muted-foreground'>
                                        <span>
                                            {formatDistanceToNow(new Date(analysis.uploadedAt), { addSuffix: true })}
                                        </span>
                                        {analysis.totalRecommendations > 0 && (
                                            <span className='flex items-center gap-1'>
                                                <TrendingUp className='h-3 w-3' />
                                                {analysis.totalRecommendations} recommendations
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div className='flex flex-col items-end gap-1'>
                                {analysis.estimatedBenefit > 0 && (
                                    <div className='text-sm font-medium text-green-600'>
                                        {formatCurrency(analysis.estimatedBenefit)}
                                    </div>
                                )}
                                <Button
                                    variant='ghost'
                                    size='sm'
                                    asChild
                                    disabled={analysis.status === 'processing' || analysis.status === 'error'}
                                >
                                    <Link to={`/analysis/${analysis.id}`}>View Details</Link>
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>

                {analyses.length >= 4 && (
                    <div className='mt-4 pt-4 border-t'>
                        <Button
                            variant='outline'
                            className='w-full'
                            asChild
                        >
                            <Link to='/analysis'>
                                View All Analyses
                                <ArrowRight className='ml-2 h-4 w-4' />
                            </Link>
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>
    );
};
