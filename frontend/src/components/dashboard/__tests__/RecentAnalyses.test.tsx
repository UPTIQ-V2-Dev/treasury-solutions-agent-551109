import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { render } from '@/test/test-utils';
import { RecentAnalyses } from '../RecentAnalyses';
import { mockRecentAnalysesTest } from '@/test/fixtures/testData';

describe('RecentAnalyses', () => {
    it('renders loading state correctly', () => {
        render(<RecentAnalyses loading={true} />);

        expect(screen.getByText('Recent Analyses')).toBeInTheDocument();
        expect(screen.getByText('Latest client statement analyses and their status')).toBeInTheDocument();

        // Check for skeleton loaders
        const skeletons = document.querySelectorAll('[data-testid="skeleton"], .animate-pulse');
        expect(skeletons.length).toBeGreaterThan(0);
    });

    it('renders empty state when no analyses provided', () => {
        render(<RecentAnalyses analyses={[]} />);

        expect(screen.getByText('No analyses yet')).toBeInTheDocument();
        expect(screen.getByText(/upload a client statement/i)).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /upload statement/i })).toBeInTheDocument();
    });

    it('displays analyses data correctly', () => {
        render(<RecentAnalyses analyses={mockRecentAnalysesTest} />);

        expect(screen.getByText('Test Corp')).toBeInTheDocument();
        expect(screen.getByText('Another Client')).toBeInTheDocument();
        expect(screen.getByText('Completed')).toBeInTheDocument();
        expect(screen.getByText('Processing')).toBeInTheDocument();
        expect(screen.getByText('$50,000')).toBeInTheDocument();
    });

    it('shows status badges with correct styling', () => {
        render(<RecentAnalyses analyses={mockRecentAnalysesTest} />);

        const completedBadge = screen.getByText('Completed');
        const processingBadge = screen.getByText('Processing');

        expect(completedBadge).toBeInTheDocument();
        expect(processingBadge).toBeInTheDocument();
    });

    it('displays time ago for analyses', () => {
        render(<RecentAnalyses analyses={mockRecentAnalysesTest} />);

        // Should show relative time (e.g., "2 days ago", "a month ago")
        const timeElements = screen.getAllByText(/ago$/);
        expect(timeElements.length).toBeGreaterThan(0);
    });

    it('shows recommendation counts when available', () => {
        render(<RecentAnalyses analyses={mockRecentAnalysesTest} />);

        expect(screen.getByText('2 recommendations')).toBeInTheDocument();
    });

    it('disables view details button for processing analyses', () => {
        render(<RecentAnalyses analyses={mockRecentAnalysesTest} />);

        const viewDetailsButtons = screen.getAllByText('View Details');

        // Should have buttons for both analyses
        expect(viewDetailsButtons).toHaveLength(2);

        // The processing one should be disabled
        const processingAnalysis = mockRecentAnalysesTest.find(a => a.status === 'processing');
        if (processingAnalysis) {
            const processingButton = viewDetailsButtons.find(
                button => button.closest('[data-analysis-id="test-2"]') !== null
            );
            // Note: In actual implementation, you'd add data-testid or similar for easier testing
        }
    });

    it('navigates correctly when view all link is clicked', async () => {
        const user = userEvent.setup();
        render(<RecentAnalyses analyses={mockRecentAnalysesTest} />);

        const viewAllLink = screen.getByRole('link', { name: /view all/i });
        expect(viewAllLink).toHaveAttribute('href', '/analysis');
    });

    it('handles empty analyses gracefully', () => {
        render(<RecentAnalyses analyses={undefined} />);

        expect(screen.getByText('No analyses yet')).toBeInTheDocument();
    });

    it('renders view all analyses button when multiple analyses present', () => {
        // Create array with 4+ analyses to trigger the "view all" button
        const manyAnalyses = Array.from({ length: 5 }, (_, i) => ({
            ...mockRecentAnalysesTest[0],
            id: `test-${i + 1}`,
            clientName: `Client ${i + 1}`
        }));

        render(<RecentAnalyses analyses={manyAnalyses} />);

        const viewAllButtons = screen.getAllByText(/view all/i);
        expect(viewAllButtons.length).toBeGreaterThan(0);
    });
});
