import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ComingSoonPageProps {
    title: string;
    description?: string;
    expectedFeatures?: string[];
}

export const ComingSoonPage = ({
    title,
    description = 'This feature is currently under development and will be available soon.',
    expectedFeatures = []
}: ComingSoonPageProps) => {
    return (
        <div className='flex-1 flex items-center justify-center p-6'>
            <Card className='max-w-2xl w-full'>
                <CardHeader className='text-center'>
                    <div className='flex justify-center mb-4'>
                        <div className='h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center'>
                            <Clock className='h-8 w-8 text-primary' />
                        </div>
                    </div>
                    <CardTitle className='text-2xl'>{title}</CardTitle>
                    <CardDescription className='text-base mt-2'>{description}</CardDescription>
                </CardHeader>
                <CardContent className='space-y-6'>
                    {expectedFeatures.length > 0 && (
                        <div>
                            <h3 className='text-sm font-medium mb-3'>Expected Features:</h3>
                            <div className='grid gap-2 sm:grid-cols-2'>
                                {expectedFeatures.map((feature, index) => (
                                    <div
                                        key={index}
                                        className='flex items-center gap-2'
                                    >
                                        <Badge
                                            variant='outline'
                                            className='text-xs'
                                        >
                                            Coming Soon
                                        </Badge>
                                        <span className='text-sm text-muted-foreground'>{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className='flex flex-col sm:flex-row gap-2 pt-4'>
                        <Button asChild>
                            <Link to='/'>
                                <ArrowLeft className='mr-2 h-4 w-4' />
                                Back to Dashboard
                            </Link>
                        </Button>
                        <Button
                            variant='outline'
                            asChild
                        >
                            <Link to='/upload'>Upload Statement</Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};
