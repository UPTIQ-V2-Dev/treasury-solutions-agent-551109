import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, BarChart3, FileText, Users, Plus, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const QuickActions = () => {
    const actions = [
        {
            title: 'Upload Statement',
            description: 'Upload client bank statements for analysis',
            icon: Upload,
            href: '/upload',
            primary: true
        },
        {
            title: 'View Analysis',
            description: 'Review completed treasury analyses',
            icon: BarChart3,
            href: '/analysis',
            primary: false
        },
        {
            title: 'Generate Report',
            description: 'Create client-ready recommendation reports',
            icon: FileText,
            href: '/reports',
            primary: false
        },
        {
            title: 'Manage Clients',
            description: 'Add or update client information',
            icon: Users,
            href: '/clients',
            primary: false
        }
    ];

    return (
        <Card>
            <CardHeader>
                <CardTitle className='flex items-center gap-2'>
                    <Plus className='h-5 w-5' />
                    Quick Actions
                </CardTitle>
                <CardDescription>Common tasks and workflows to get you started</CardDescription>
            </CardHeader>
            <CardContent>
                <div className='grid gap-3 sm:grid-cols-2'>
                    {actions.map(action => (
                        <Button
                            key={action.title}
                            variant={action.primary ? 'default' : 'outline'}
                            className='h-auto p-4 flex flex-col items-start gap-2'
                            asChild
                        >
                            <Link to={action.href}>
                                <div className='flex items-center gap-2 w-full'>
                                    <action.icon className='h-4 w-4 flex-shrink-0' />
                                    <span className='font-medium'>{action.title}</span>
                                    <ArrowRight className='h-3 w-3 ml-auto opacity-50' />
                                </div>
                                <p className='text-xs text-muted-foreground text-left font-normal'>
                                    {action.description}
                                </p>
                            </Link>
                        </Button>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
};
