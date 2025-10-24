import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Home, Upload, BarChart3, FileText, Users, Settings, HelpCircle, TrendingUp, PieChart } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface SidebarProps {
    className?: string;
}

const navigation = [
    {
        name: 'Dashboard',
        href: '/',
        icon: Home,
        current: false
    },
    {
        name: 'Upload Statement',
        href: '/upload',
        icon: Upload,
        current: false
    },
    {
        name: 'Analysis',
        href: '/analysis',
        icon: BarChart3,
        current: false,
        badge: '3'
    },
    {
        name: 'Recommendations',
        href: '/recommendations',
        icon: TrendingUp,
        current: false,
        badge: '12'
    },
    {
        name: 'Reports',
        href: '/reports',
        icon: FileText,
        current: false
    }
];

const secondaryNavigation = [
    {
        name: 'Clients',
        href: '/clients',
        icon: Users,
        current: false
    },
    {
        name: 'Analytics',
        href: '/analytics',
        icon: PieChart,
        current: false
    },
    {
        name: 'Settings',
        href: '/settings',
        icon: Settings,
        current: false
    }
];

export const Sidebar = ({ className }: SidebarProps) => {
    const location = useLocation();

    const isCurrentRoute = (href: string) => {
        if (href === '/') {
            return location.pathname === '/';
        }
        return location.pathname.startsWith(href);
    };

    return (
        <div className={cn('flex h-full w-64 flex-col bg-background border-r', className)}>
            <div className='flex h-14 items-center border-b px-4'>
                <div className='flex items-center gap-2 font-semibold'>
                    <div className='flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground'>
                        <TrendingUp className='h-4 w-4' />
                    </div>
                    <span>Treasury</span>
                </div>
            </div>

            <ScrollArea className='flex-1'>
                <div className='space-y-4 py-4'>
                    <div className='px-3 py-2'>
                        <h2 className='mb-2 px-4 text-lg font-semibold tracking-tight'>Main</h2>
                        <div className='space-y-1'>
                            {navigation.map(item => {
                                const current = isCurrentRoute(item.href);
                                return (
                                    <Button
                                        key={item.name}
                                        asChild
                                        variant={current ? 'secondary' : 'ghost'}
                                        className={cn('w-full justify-start', current && 'bg-secondary')}
                                    >
                                        <Link
                                            to={item.href}
                                            className='flex items-center'
                                        >
                                            <item.icon className='mr-2 h-4 w-4' />
                                            <span className='flex-1 text-left'>{item.name}</span>
                                            {item.badge && (
                                                <Badge
                                                    variant={current ? 'default' : 'secondary'}
                                                    className='ml-auto h-5 w-5 text-xs p-0 flex items-center justify-center'
                                                >
                                                    {item.badge}
                                                </Badge>
                                            )}
                                        </Link>
                                    </Button>
                                );
                            })}
                        </div>
                    </div>

                    <Separator />

                    <div className='px-3 py-2'>
                        <h2 className='mb-2 px-4 text-lg font-semibold tracking-tight'>Manage</h2>
                        <div className='space-y-1'>
                            {secondaryNavigation.map(item => {
                                const current = isCurrentRoute(item.href);
                                return (
                                    <Button
                                        key={item.name}
                                        asChild
                                        variant={current ? 'secondary' : 'ghost'}
                                        className={cn('w-full justify-start', current && 'bg-secondary')}
                                    >
                                        <Link to={item.href}>
                                            <item.icon className='mr-2 h-4 w-4' />
                                            {item.name}
                                        </Link>
                                    </Button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </ScrollArea>

            <div className='border-t p-4'>
                <Button
                    variant='ghost'
                    className='w-full justify-start'
                >
                    <HelpCircle className='mr-2 h-4 w-4' />
                    Help & Support
                </Button>
            </div>
        </div>
    );
};
