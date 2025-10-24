import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { render } from '@/test/test-utils';
import { MetricsOverview } from '../MetricsOverview';
import { mockDashboardStatsTest } from '@/test/fixtures/testData';

describe('MetricsOverview', () => {
    it('returns null when no stats provided', () => {
        const { container } = render(<MetricsOverview />);
        expect(container.firstChild).toBeNull();
    });

    it('renders all metric cards when stats provided', () => {
        render(<MetricsOverview stats={mockDashboardStatsTest} />);

        expect(screen.getByText('Analysis Completion Rate')).toBeInTheDocument();
        expect(screen.getByText('Average Processing Time')).toBeInTheDocument();
        expect(screen.getByText('Avg Savings per Client')).toBeInTheDocument();
        expect(screen.getByText('Recommendation Efficiency')).toBeInTheDocument();
    });

    it('calculates and displays completion rate correctly', () => {
        render(<MetricsOverview stats={mockDashboardStatsTest} />);

        // With test data: 25 completed / (25 + 3) = 89.3%
        expect(screen.getByText('89.3%')).toBeInTheDocument();
        expect(screen.getByText('25 of 28 total')).toBeInTheDocument();
    });

    it('displays processing time metrics', () => {
        render(<MetricsOverview stats={mockDashboardStatsTest} />);

        expect(screen.getByText('3.5min')).toBeInTheDocument();
        expect(screen.getByText('Target: < 5 minutes')).toBeInTheDocument();
    });

    it('calculates average savings per client', () => {
        render(<MetricsOverview stats={mockDashboardStatsTest} />);

        // 500000 / 10 = 50000 -> 50K
        expect(screen.getByText('$50K')).toBeInTheDocument();
        expect(screen.getByText('Total: $0.5M')).toBeInTheDocument();
    });

    it('shows recommendation efficiency', () => {
        render(<MetricsOverview stats={mockDashboardStatsTest} />);

        // (10 - 5) / 10 * 100 = 50%
        expect(screen.getByText('50%')).toBeInTheDocument();
        expect(screen.getByText('5 pending approval')).toBeInTheDocument();
    });

    it('displays trend indicators', () => {
        render(<MetricsOverview stats={mockDashboardStatsTest} />);

        // Should show trend badges
        expect(screen.getByText('Good')).toBeInTheDocument(); // Processing time < 5min
        expect(screen.getByText('Needs Attention')).toBeInTheDocument(); // Completion rate < 90%
    });

    it('renders progress bars for each metric', () => {
        render(<MetricsOverview stats={mockDashboardStatsTest} />);

        // Check for progress elements
        const progressBars = screen.getAllByRole('progressbar');
        expect(progressBars).toHaveLength(4);
    });

    it('shows appropriate trend icons', () => {
        render(<MetricsOverview stats={mockDashboardStatsTest} />);

        // Icons should be present (rendered as SVGs)
        const svgElements = document.querySelectorAll('svg');
        expect(svgElements.length).toBeGreaterThan(0);
    });

    it('applies correct styling for different trends', () => {
        render(<MetricsOverview stats={mockDashboardStatsTest} />);

        // Should have different colored trend indicators
        const badges = screen.getAllByRole('status');
        badges.forEach(badge => {
            expect(badge.textContent).toMatch(/Good|Fair|Needs Attention/);
        });
    });

    it('renders in responsive grid layout', () => {
        const { container } = render(<MetricsOverview stats={mockDashboardStatsTest} />);

        const gridContainer = container.querySelector('.grid');
        expect(gridContainer).toBeInTheDocument();
    });

    it('handles edge cases in calculations', () => {
        const edgeStats = {
            ...mockDashboardStatsTest,
            totalClients: 0,
            completedAnalyses: 0,
            activeAnalyses: 0
        };

        render(<MetricsOverview stats={edgeStats} />);

        // Should handle division by zero gracefully
        expect(screen.getByText('Analysis Completion Rate')).toBeInTheDocument();
    });

    it('displays detailed metric information', () => {
        render(<MetricsOverview stats={mockDashboardStatsTest} />);

        // Each metric should have description text
        expect(screen.getByText('Successfully completed analyses')).toBeInTheDocument();
        expect(screen.getByText('Time to complete analysis')).toBeInTheDocument();
        expect(screen.getByText('Realized savings per relationship')).toBeInTheDocument();
        expect(screen.getByText('Recommendations processed')).toBeInTheDocument();
    });
});
