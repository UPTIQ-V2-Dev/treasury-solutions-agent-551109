import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { render } from '@/test/test-utils';
import { WelcomeHeader } from '../WelcomeHeader';
import { mockDashboardStatsTest } from '@/test/fixtures/testData';

describe('WelcomeHeader', () => {
    it('renders welcome message with greeting', () => {
        render(<WelcomeHeader />);

        const greeting = screen.getByText(/good morning|good afternoon|good evening/i);
        expect(greeting).toBeInTheDocument();
        expect(screen.getByText(/here's what's happening/i)).toBeInTheDocument();
    });

    it('displays dashboard stats when provided', () => {
        render(<WelcomeHeader stats={mockDashboardStatsTest} />);

        expect(screen.getByText('10')).toBeInTheDocument(); // totalClients
        expect(screen.getByText('3')).toBeInTheDocument(); // activeAnalyses
        expect(screen.getByText('5')).toBeInTheDocument(); // pendingRecommendations
        expect(screen.getByText('$0.5M')).toBeInTheDocument(); // totalSavingsRealized
    });

    it('displays default values when stats not provided', () => {
        render(<WelcomeHeader />);

        // Should show 0 for all stats
        const zeroElements = screen.getAllByText('0');
        expect(zeroElements.length).toBeGreaterThan(0);
    });

    it('renders quick action buttons', () => {
        render(<WelcomeHeader />);

        expect(screen.getByRole('link', { name: /upload statement/i })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /view analysis/i })).toBeInTheDocument();
    });

    it('displays system performance info when stats provided', () => {
        render(<WelcomeHeader stats={mockDashboardStatsTest} />);

        expect(screen.getByText('System Performance')).toBeInTheDocument();
        expect(screen.getByText('Operational')).toBeInTheDocument();
        expect(screen.getByText('3.5 minutes')).toBeInTheDocument();
    });

    it('has proper accessibility structure', () => {
        render(<WelcomeHeader stats={mockDashboardStatsTest} />);

        // Check for proper headings
        const mainHeading = screen.getByRole('heading', { level: 1 });
        expect(mainHeading).toBeInTheDocument();

        // Check for link accessibility
        const links = screen.getAllByRole('link');
        links.forEach(link => {
            expect(link).toHaveAttribute('href');
        });
    });
});
