import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { useTheme } from 'next-themes';
import { Bell, Moon, Sun, Settings, LogOut, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HeaderProps {
    onToggleSidebar?: () => void;
    className?: string;
}

export const Header = ({ onToggleSidebar, className }: HeaderProps) => {
    const { theme, setTheme } = useTheme();

    const toggleTheme = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
    };

    return (
        <header
            className={cn(
                'border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60',
                className
            )}
        >
            <div className='flex h-14 items-center justify-between px-4 lg:px-6'>
                <div className='flex items-center gap-4'>
                    <Button
                        variant='ghost'
                        size='icon'
                        className='lg:hidden'
                        onClick={onToggleSidebar}
                    >
                        <Menu className='h-4 w-4' />
                        <span className='sr-only'>Toggle sidebar</span>
                    </Button>
                    <div>
                        <h1 className='text-lg font-semibold text-foreground'>Treasury Solutions</h1>
                        <p className='text-xs text-muted-foreground'>Intelligent treasury management platform</p>
                    </div>
                </div>

                <div className='flex items-center gap-2'>
                    {/* Notifications */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                variant='ghost'
                                size='icon'
                                className='relative'
                            >
                                <Bell className='h-4 w-4' />
                                <Badge
                                    variant='destructive'
                                    className='absolute -top-1 -right-1 h-5 w-5 text-xs p-0 flex items-center justify-center'
                                >
                                    3
                                </Badge>
                                <span className='sr-only'>View notifications</span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                            align='end'
                            className='w-80'
                        >
                            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>
                                <div className='flex flex-col gap-1'>
                                    <p className='text-sm font-medium'>Analysis Complete</p>
                                    <p className='text-xs text-muted-foreground'>
                                        TechCorp Solutions analysis ready for review
                                    </p>
                                </div>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                                <div className='flex flex-col gap-1'>
                                    <p className='text-sm font-medium'>New Recommendation</p>
                                    <p className='text-xs text-muted-foreground'>
                                        High-priority sweep account opportunity identified
                                    </p>
                                </div>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                                <div className='flex flex-col gap-1'>
                                    <p className='text-sm font-medium'>Processing Error</p>
                                    <p className='text-xs text-muted-foreground'>
                                        Statement upload for GreenEnergy Inc failed
                                    </p>
                                </div>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>

                    {/* Theme toggle */}
                    <Button
                        variant='ghost'
                        size='icon'
                        onClick={toggleTheme}
                    >
                        <Sun className='h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0' />
                        <Moon className='absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100' />
                        <span className='sr-only'>Toggle theme</span>
                    </Button>

                    {/* User menu */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                variant='ghost'
                                className='relative h-8 w-8 rounded-full'
                            >
                                <Avatar className='h-8 w-8'>
                                    <AvatarImage
                                        src=''
                                        alt='User'
                                    />
                                    <AvatarFallback className='text-xs'>JD</AvatarFallback>
                                </Avatar>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align='end'>
                            <DropdownMenuLabel>
                                <div className='flex flex-col space-y-1'>
                                    <p className='text-sm font-medium leading-none'>John Doe</p>
                                    <p className='text-xs leading-none text-muted-foreground'>john.doe@bank.com</p>
                                </div>
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>
                                <Settings className='mr-2 h-4 w-4' />
                                <span>Settings</span>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className='text-destructive'>
                                <LogOut className='mr-2 h-4 w-4' />
                                <span>Log out</span>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
        </header>
    );
};
