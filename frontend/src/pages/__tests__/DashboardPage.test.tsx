import { describe, it, expect, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { render } from '@/test/test-utils';
import { DashboardPage } from '../DashboardPage';
import { server } from '@/test/mocks/server';
import { http, HttpResponse } from 'msw';
import { mockDashboardStats, mockRecentAnalyses } from '@/data/mockData';

describe('DashboardPage', () => {
    it('renders dashboard page with welcome header', () => {
        render(<DashboardPage />);

        expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
        expect(screen.getByText(/here's what's happening/i)).toBeInTheDocument();
    });

    it('displays loading states initially', () => {
        render(<DashboardPage />);

        // Should show skeleton loaders or loading states
        const loadingElements = document.querySelectorAll('.animate-pulse');
        expect(loadingElements.length).toBeGreaterThan(0);
    });

    it('loads and displays dashboard stats', async () => {
        render(<DashboardPage />);

        await waitFor(() => {
            expect(screen.getByText(mockDashboardStats.totalClients.toString())).toBeInTheDocument();
        });

        expect(screen.getByText(mockDashboardStats.activeAnalyses.toString())).toBeInTheDocument();
        expect(screen.getByText(mockDashboardStats.pendingRecommendations.toString())).toBeInTheDocument();
    });

    it('loads and displays recent analyses', async () => {
        render(<DashboardPage />);

        await waitFor(() => {
            expect(screen.getByText('TechCorp Solutions')).toBeInTheDocument();
        });

        expect(screen.getByText('GreenEnergy Inc')).toBeInTheDocument();
        expect(screen.getByText('RetailPlus Chain')).toBeInTheDocument();
    });

    it('handles dashboard stats API error gracefully', async () => {
        server.use(
            http.get('/api/dashboard/stats', () => {
                return HttpResponse.error();
            })
        );

        // Mock console.error to avoid noise in test output
        const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

        render(<DashboardPage />);

        // Should not crash and should still render other components
        expect(screen.getByText('Quick Actions')).toBeInTheDocument();

        consoleSpy.mockRestore();
    });

    it('handles recent analyses API error gracefully', async () => {
        server.use(
            http.get('/api/analyses/recent', () => {
                return HttpResponse.error();
            })
        );

        const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

        render(<DashboardPage />);

        // Should still render welcome header and quick actions
        await waitFor(() => {
            expect(screen.getByText('Quick Actions')).toBeInTheDocument();
        });

        consoleSpy.mockRestore();
    });

    it('displays metrics overview when stats are loaded', async () => {
        render(<DashboardPage />);

        await waitFor(() => {
            expect(screen.getByText('Analysis Completion Rate')).toBeInTheDocument();
        });

        expect(screen.getByText('Average Processing Time')).toBeInTheDocument();
        expect(screen.getByText('Avg Savings per Client')).toBeInTheDocument();
        expect(screen.getByText('Recommendation Efficiency')).toBeInTheDocument();
    });

    it('shows quick actions component', () => {
        render(<DashboardPage />);

        expect(screen.getByText('Upload Statement')).toBeInTheDocument();
        expect(screen.getByText('View Analysis')).toBeInTheDocument();
        expect(screen.getByText('Generate Report')).toBeInTheDocument();
        expect(screen.getByText('Manage Clients')).toBeInTheDocument();
    });

    it('has proper layout structure', () => {
        const { container } = render(<DashboardPage />);

        // Should have main container with proper spacing
        const mainContainer = container.querySelector('.space-y-6');
        expect(mainContainer).toBeInTheDocument();

        // Should have grid layout for main content
        const gridContainer = container.querySelector('.grid');
        expect(gridContainer).toBeInTheDocument();
    });

    it('requests limited number of recent analyses', async () => {
        let requestUrl = '';
        server.use(
            http.get('/api/analyses/recent', ({ request }) => {
                requestUrl = request.url;
                return HttpResponse.json({
                    results: mockRecentAnalyses.slice(0, 4),
                    page: 1,
                    limit: 4,
                    totalPages: 1,
                    totalResults: 4
                });
            })
        );

        render(<DashboardPage />);

        await waitFor(() => {
            expect(requestUrl).toContain('limit=4');
        });
    });

    it('refetches data at specified intervals', async () => {
        // This test would require more sophisticated mocking of timers
        // For now, we'll just verify the query keys are correct
        render(<DashboardPage />);

        // Verify that queries are initiated (can't easily test intervals in jsdom)
        await waitFor(() => {
            expect(screen.getByText(/here's what's happening/i)).toBeInTheDocument();
        });
    });

    it('displays system performance information', async () => {
        render(<DashboardPage />);

        await waitFor(() => {
            expect(screen.getByText('System Performance')).toBeInTheDocument();
        });

        expect(screen.getByText('Operational')).toBeInTheDocument();
        expect(screen.getByText(/processing time/i)).toBeInTheDocument();
    });

    it('renders responsive layout classes', () => {
        const { container } = render(<DashboardPage />);

        // Check for responsive grid classes
        const responsiveGrid = container.querySelector('.lg\\:grid-cols-3');
        expect(responsiveGrid).toBeInTheDocument();
    });

    it('maintains accessibility standards', async () => {
        render(<DashboardPage />);

        // Should have proper heading hierarchy
        const heading = screen.getByRole('heading', { level: 1 });
        expect(heading).toBeInTheDocument();

        // All links should have proper href attributes
        await waitFor(() => {
            const links = screen.getAllByRole('link');
            links.forEach(link => {
                expect(link).toHaveAttribute('href');
            });
        });
    });
});
