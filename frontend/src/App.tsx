import { QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from 'next-themes';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { queryClient } from '@/lib/react-query';
import { AppLayout } from '@/components/layout/AppLayout';
import { DashboardPage } from '@/pages/DashboardPage';
import { ComingSoonPage } from '@/pages/ComingSoonPage';
import { Toaster } from '@/components/ui/sonner';

export const App = () => {
    return (
        <QueryClientProvider client={queryClient}>
            <ThemeProvider
                attribute='class'
                defaultTheme='system'
                enableSystem
                disableTransitionOnChange
            >
                <Router>
                    <AppLayout>
                        <Routes>
                            <Route
                                path='/'
                                element={<DashboardPage />}
                            />
                            <Route
                                path='/upload'
                                element={
                                    <ComingSoonPage
                                        title='Statement Upload'
                                        description='Upload and process client bank statements for treasury analysis.'
                                        expectedFeatures={[
                                            'Drag & drop file upload',
                                            'Bank API integration',
                                            'Real-time processing',
                                            'Multi-format support'
                                        ]}
                                    />
                                }
                            />
                            <Route
                                path='/analysis'
                                element={
                                    <ComingSoonPage
                                        title='Analysis Dashboard'
                                        description='Interactive dashboard for reviewing treasury analysis results.'
                                        expectedFeatures={[
                                            'Cash flow visualization',
                                            'Transaction categorization',
                                            'Liquidity analysis',
                                            'Export capabilities'
                                        ]}
                                    />
                                }
                            />
                            <Route
                                path='/recommendations'
                                element={
                                    <ComingSoonPage
                                        title='Treasury Recommendations'
                                        description='AI-powered treasury product recommendations based on analysis.'
                                        expectedFeatures={[
                                            'Product matching',
                                            'Benefit calculations',
                                            'Approval workflow',
                                            'Implementation guidance'
                                        ]}
                                    />
                                }
                            />
                            <Route
                                path='/reports'
                                element={
                                    <ComingSoonPage
                                        title='Report Generation'
                                        description='Generate client-ready reports and presentations.'
                                        expectedFeatures={[
                                            'Customizable templates',
                                            'PDF generation',
                                            'Executive summaries',
                                            'Email delivery'
                                        ]}
                                    />
                                }
                            />
                            <Route
                                path='/clients'
                                element={
                                    <ComingSoonPage
                                        title='Client Management'
                                        description='Manage client information and relationship details.'
                                        expectedFeatures={[
                                            'Client profiles',
                                            'Account management',
                                            'Relationship history',
                                            'Contact management'
                                        ]}
                                    />
                                }
                            />
                            <Route
                                path='/analytics'
                                element={
                                    <ComingSoonPage
                                        title='Advanced Analytics'
                                        description='Deep dive into treasury patterns and performance metrics.'
                                        expectedFeatures={[
                                            'Portfolio analytics',
                                            'Trend analysis',
                                            'Benchmarking',
                                            'Custom dashboards'
                                        ]}
                                    />
                                }
                            />
                            <Route
                                path='/settings'
                                element={
                                    <ComingSoonPage
                                        title='System Settings'
                                        description='Configure system parameters and user preferences.'
                                        expectedFeatures={[
                                            'User management',
                                            'Notification settings',
                                            'Integration configs',
                                            'Audit logs'
                                        ]}
                                    />
                                }
                            />
                        </Routes>
                    </AppLayout>
                    <Toaster />
                </Router>
            </ThemeProvider>
        </QueryClientProvider>
    );
};
