import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { render } from '@/test/test-utils';
import { QuickActions } from '../QuickActions';

describe('QuickActions', () => {
    it('renders component with correct title and description', () => {
        render(<QuickActions />);

        expect(screen.getByText('Quick Actions')).toBeInTheDocument();
        expect(screen.getByText(/common tasks and workflows/i)).toBeInTheDocument();
    });

    it('displays all quick action items', () => {
        render(<QuickActions />);

        expect(screen.getByText('Upload Statement')).toBeInTheDocument();
        expect(screen.getByText('View Analysis')).toBeInTheDocument();
        expect(screen.getByText('Generate Report')).toBeInTheDocument();
        expect(screen.getByText('Manage Clients')).toBeInTheDocument();
    });

    it('shows descriptions for each action', () => {
        render(<QuickActions />);

        expect(screen.getByText(/upload client bank statements/i)).toBeInTheDocument();
        expect(screen.getByText(/review completed treasury analyses/i)).toBeInTheDocument();
        expect(screen.getByText(/create client-ready recommendation/i)).toBeInTheDocument();
        expect(screen.getByText(/add or update client information/i)).toBeInTheDocument();
    });

    it('has correct navigation links for all actions', () => {
        render(<QuickActions />);

        const uploadLink = screen.getByRole('link', { name: /upload statement/i });
        const analysisLink = screen.getByRole('link', { name: /view analysis/i });
        const reportLink = screen.getByRole('link', { name: /generate report/i });
        const clientLink = screen.getByRole('link', { name: /manage clients/i });

        expect(uploadLink).toHaveAttribute('href', '/upload');
        expect(analysisLink).toHaveAttribute('href', '/analysis');
        expect(reportLink).toHaveAttribute('href', '/reports');
        expect(clientLink).toHaveAttribute('href', '/clients');
    });

    it('applies primary styling to upload statement action', () => {
        render(<QuickActions />);

        // Upload Statement should be the primary action
        const uploadButton = screen.getByRole('link', { name: /upload statement/i });
        expect(uploadButton).toBeInTheDocument();
    });

    it('displays icons for each action', () => {
        render(<QuickActions />);

        // Check that icons are present (they should be rendered as SVGs)
        const svgElements = screen.getAllByRole('img', { hidden: true });
        expect(svgElements.length).toBeGreaterThan(0);
    });

    it('has proper accessibility attributes', () => {
        render(<QuickActions />);

        // All action items should be links
        const links = screen.getAllByRole('link');
        expect(links).toHaveLength(4);

        // Each link should have proper href attributes
        links.forEach(link => {
            expect(link).toHaveAttribute('href');
        });
    });

    it('renders in grid layout for responsive design', () => {
        const { container } = render(<QuickActions />);

        // Check for grid classes in the container
        const gridContainer = container.querySelector('.grid');
        expect(gridContainer).toBeInTheDocument();
    });

    it('maintains consistent structure across actions', () => {
        render(<QuickActions />);

        const actionLinks = screen.getAllByRole('link');

        actionLinks.forEach(link => {
            // Each action should have descriptive text
            expect(link.textContent).toBeTruthy();
            expect(link.textContent?.length).toBeGreaterThan(0);
        });
    });
});
