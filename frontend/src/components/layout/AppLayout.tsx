import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Header } from './Header';
import { Sidebar } from './Sidebar';

interface AppLayoutProps {
    children: React.ReactNode;
    className?: string;
}

export const AppLayout = ({ children, className }: AppLayoutProps) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className={cn('min-h-screen bg-background', className)}>
            <div className='flex h-screen'>
                {/* Sidebar for desktop */}
                <div className='hidden lg:flex lg:flex-shrink-0'>
                    <Sidebar />
                </div>

                {/* Sidebar for mobile */}
                {sidebarOpen && (
                    <>
                        <div
                            className='fixed inset-0 z-50 bg-black/50 lg:hidden'
                            onClick={() => setSidebarOpen(false)}
                        />
                        <div className='fixed inset-y-0 left-0 z-50 w-64 lg:hidden'>
                            <Sidebar />
                        </div>
                    </>
                )}

                {/* Main content area */}
                <div className='flex flex-1 flex-col overflow-hidden'>
                    <Header onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

                    <main className='flex-1 overflow-auto'>
                        <div className='h-full'>{children}</div>
                    </main>
                </div>
            </div>
        </div>
    );
};
