# Treasury Solutions Application - Frontend Implementation Plan

## Tech Stack

- **React 19** with TypeScript
- **Vite** as build tool
- **ShadCN/UI** components with Radix UI
- **Tailwind CSS v4** for styling
- **React Query** for data fetching
- **React Hook Form** + Zod for form validation
- **React Router v7** for routing

## Project Structure Overview

```
src/
├── components/
│   ├── ui/              # ShadCN components
│   ├── layout/          # Layout components
│   ├── forms/           # Reusable form components
│   └── charts/          # Data visualization components
├── pages/               # Page components
├── hooks/               # Custom hooks
├── services/            # API services
├── types/               # TypeScript types
├── utils/               # Utility functions
├── lib/                 # Configuration & helpers
└── test/                # Test utilities & setup
```

## Page-by-Page Implementation Plan

### 1. Layout & Navigation (`src/components/layout/`)

**Components:**

- `AppLayout.tsx` - Main application layout with sidebar
- `Header.tsx` - Top navigation bar
- `Sidebar.tsx` - Side navigation with step indicator
- `StepIndicator.tsx` - Progress indicator component

**Features:**

- Responsive layout with collapsible sidebar
- User authentication status display
- Step-by-step progress tracking
- Dark/light theme toggle

**API Integration:**

- `GET /api/auth/profile` - User profile data

### 2. Landing/Dashboard Page (`src/pages/Dashboard.tsx`)

**Components:**

- `WelcomeHeader.tsx` - Welcome message and quick stats
- `RecentAnalyses.tsx` - List of recent client analyses
- `QuickActions.tsx` - Upload statement or connect bank buttons
- `MetricsOverview.tsx` - High-level analytics cards

**Features:**

- Quick upload interface
- Recent analysis history
- System health indicators
- Navigation to main workflows

**API Integration:**

- `GET /api/dashboard/stats` - Dashboard metrics
- `GET /api/analyses/recent` - Recent analyses list

### 3. Statement Upload Page (`src/pages/StatementUpload.tsx`)

**Components:**

- `FileUploadZone.tsx` - Drag & drop file upload
- `BankConnectionModal.tsx` - Bank API connection form
- `FilePreview.tsx` - Preview uploaded files
- `UploadProgress.tsx` - Upload progress indicator

**Utils:**

- `fileValidation.ts` - File type/size validation
- `parseStatement.ts` - Initial statement parsing

**Features:**

- Multi-file drag & drop support
- PDF/CSV file validation
- Real-time upload progress
- Bank API integration option

**API Integration:**

- `POST /api/statements/upload` - File upload endpoint
- `POST /api/bank/connect` - Bank connection
- `GET /api/bank/accounts` - Account list

### 4. Data Processing Page (`src/pages/DataProcessing.tsx`)

**Components:**

- `ProcessingLoader.tsx` - Animated processing indicator
- `TransactionPreview.tsx` - Live preview of parsed data
- `ProcessingStats.tsx` - Real-time processing statistics
- `ErrorHandler.tsx` - Error display and retry options

**Features:**

- Real-time processing status
- Live transaction preview
- Error handling with retry
- Progress visualization

**API Integration:**

- `GET /api/statements/{id}/process` - Processing status
- `WebSocket /ws/processing` - Real-time updates

### 5. Analysis Dashboard Page (`src/pages/AnalysisDashboard.tsx`)

**Components:**

- `TransactionSummary.tsx` - Transaction overview cards
- `CashFlowChart.tsx` - Cash flow visualization (Recharts)
- `CategoryBreakdown.tsx` - Spending categories pie chart
- `LiquidityHeatmap.tsx` - Liquidity pattern visualization
- `TransactionTable.tsx` - Detailed transaction table
- `FilterControls.tsx` - Date and category filters

**Utils:**

- `chartUtils.ts` - Chart data transformation
- `dateUtils.ts` - Date range calculations
- `formatters.ts` - Currency and number formatting

**Features:**

- Interactive charts and graphs
- Date range filtering
- Category-based analysis
- Idle balance detection
- Export to CSV/PDF

**API Integration:**

- `GET /api/analysis/{id}/summary` - Analysis summary
- `GET /api/analysis/{id}/transactions` - Transaction details
- `GET /api/analysis/{id}/metrics` - Calculated metrics

### 6. Recommendations Page (`src/pages/Recommendations.tsx`)

**Components:**

- `RecommendationCard.tsx` - Individual product recommendation
- `BenefitCalculator.tsx` - Financial benefit estimator
- `ComparisonTable.tsx` - Product comparison matrix
- `RationaleModal.tsx` - Detailed recommendation rationale
- `ApprovalWorkflow.tsx` - Admin approval interface

**Features:**

- Product recommendation cards
- Benefit estimation
- Side-by-side product comparison
- Detailed rationale explanations
- Admin review and approval

**API Integration:**

- `GET /api/recommendations/{analysisId}` - Get recommendations
- `POST /api/recommendations/{id}/approve` - Approve recommendation
- `GET /api/products/catalog` - Treasury products catalog

### 7. Report Generation Page (`src/pages/ReportGeneration.tsx`)

**Components:**

- `ReportPreview.tsx` - Live report preview
- `ReportCustomizer.tsx` - Report customization options
- `ExportOptions.tsx` - Export format selection
- `ReportTemplate.tsx` - Report layout component

**Utils:**

- `reportGenerator.ts` - Report generation logic
- `pdfExporter.ts` - PDF export functionality

**Features:**

- Live report preview
- Customizable report sections
- Multiple export formats
- Client-friendly formatting

**API Integration:**

- `POST /api/reports/generate` - Generate report
- `GET /api/reports/{id}/download` - Download report

### 8. Admin Panel Page (`src/pages/AdminPanel.tsx`)

**Components:**

- `ConfigurationPanel.tsx` - System configuration
- `AuditLog.tsx` - Audit trail display
- `UserManagement.tsx` - User role management
- `SystemHealth.tsx` - System monitoring

**Features:**

- Threshold configuration
- User role management
- Audit trail viewing
- System health monitoring

**API Integration:**

- `GET /api/admin/config` - System configuration
- `PUT /api/admin/config` - Update configuration
- `GET /api/admin/audit` - Audit logs
- `GET /api/admin/users` - User management

## Shared Components (`src/components/`)

### Forms (`src/components/forms/`)

- `ClientForm.tsx` - Client information form
- `ThresholdForm.tsx` - Configuration threshold form
- `ValidationMessage.tsx` - Form validation display

### Charts (`src/components/charts/`)

- `AreaChart.tsx` - Cash flow area chart
- `BarChart.tsx` - Category breakdown bar chart
- `LineChart.tsx` - Trend analysis line chart
- `DonutChart.tsx` - Liquidity distribution chart

### Common (`src/components/common/`)

- `LoadingSpinner.tsx` - Loading indicator
- `ErrorBoundary.tsx` - Error boundary component
- `DataTable.tsx` - Reusable data table
- `Modal.tsx` - Modal wrapper component

## Services & API Layer (`src/services/`)

```typescript
// src/services/api.ts
export const api = {
    statements: {
        upload: (file: File) => Promise<UploadResponse>,
        process: (id: string) => Promise<ProcessingStatus>,
        analyze: (id: string) => Promise<AnalysisResult>
    },
    recommendations: {
        generate: (analysisId: string) => Promise<Recommendation[]>,
        approve: (id: string) => Promise<ApprovalStatus>
    },
    reports: {
        generate: (config: ReportConfig) => Promise<ReportData>,
        download: (id: string) => Promise<Blob>
    }
};
```

## Type Definitions (`src/types/`)

```typescript
// src/types/treasury.ts
export interface Transaction {
    id: string;
    date: Date;
    amount: number;
    type: 'debit' | 'credit' | 'transfer';
    category: string;
    description: string;
    counterparty?: string;
}

export interface Recommendation {
    id: string;
    productName: string;
    rationale: string;
    estimatedBenefit: number;
    benefitType: 'yield' | 'cost_reduction' | 'efficiency';
    priority: 'high' | 'medium' | 'low';
}

export interface AnalysisResult {
    id: string;
    clientId: string;
    transactions: Transaction[];
    metrics: {
        avgDailyBalance: number;
        liquidityRatio: number;
        idleCashAmount: number;
    };
    recommendations: Recommendation[];
}
```

## Utilities (`src/utils/`)

- `currency.ts` - Currency formatting utilities
- `date.ts` - Date manipulation helpers
- `validation.ts` - Form validation schemas (Zod)
- `calculations.ts` - Financial calculations
- `export.ts` - Data export utilities

## Testing Strategy

### Test Setup Files

- `src/test/setup.ts` - Vitest setup with React Testing Library
- `src/test/test-utils.tsx` - Custom render function with providers
- `src/test/mocks/` - API mocks and test data
- `src/test/fixtures/` - Test data fixtures

### Testing Tools & Libraries

- **Vitest** - Test runner
- **React Testing Library** - Component testing
- **MSW (Mock Service Worker)** - API mocking
- **@testing-library/user-event** - User interaction testing

### Component Testing Strategy

**Unit Tests** (`*.test.tsx`)

```typescript
// Example: StatementUpload.test.tsx
describe('StatementUpload Component', () => {
  test('renders upload zone', () => {
    render(<StatementUpload />);
    expect(screen.getByText(/drag.*drop/i)).toBeInTheDocument();
  });

  test('validates file types', async () => {
    const user = userEvent.setup();
    render(<StatementUpload />);

    const file = new File(['content'], 'test.txt', { type: 'text/plain' });
    const input = screen.getByLabelText(/upload/i);

    await user.upload(input, file);
    expect(screen.getByText(/invalid file type/i)).toBeInTheDocument();
  });
});
```

**Integration Tests** (`*.integration.test.tsx`)

```typescript
// Example: Analysis workflow integration test
describe('Analysis Workflow', () => {
  test('complete upload to recommendation flow', async () => {
    const user = userEvent.setup();

    // Mock API responses
    server.use(
      http.post('/api/statements/upload', () =>
        HttpResponse.json({ id: '123', status: 'uploaded' })
      ),
      http.get('/api/analysis/123/summary', () =>
        HttpResponse.json(mockAnalysisResult)
      )
    );

    render(<App />, { wrapper: TestProviders });

    // Upload file
    const file = new File(['csv,data'], 'statement.csv', { type: 'text/csv' });
    await user.upload(screen.getByLabelText(/upload/i), file);

    // Wait for processing
    await waitFor(() => {
      expect(screen.getByText(/processing complete/i)).toBeInTheDocument();
    });

    // Navigate to analysis
    await user.click(screen.getByText(/view analysis/i));

    // Verify analysis dashboard
    expect(screen.getByText(/cash flow analysis/i)).toBeInTheDocument();
  });
});
```

### Service Testing (`src/services/__tests__/`)

```typescript
// api.test.ts
describe('API Service', () => {
    test('uploads statement file', async () => {
        server.use(http.post('/api/statements/upload', () => HttpResponse.json({ id: '123' })));

        const file = new File(['test'], 'test.csv');
        const result = await api.statements.upload(file);

        expect(result.id).toBe('123');
    });
});
```

### Hook Testing (`src/hooks/__tests__/`)

```typescript
// useStatementUpload.test.ts
describe('useStatementUpload Hook', () => {
    test('handles file upload', async () => {
        const { result } = renderHook(() => useStatementUpload());

        const file = new File(['test'], 'test.csv');

        act(() => {
            result.current.uploadFile(file);
        });

        expect(result.current.isUploading).toBe(true);
    });
});
```

### Page Testing (`src/pages/__tests__/`)

Each page component will have comprehensive tests covering:

- Initial render state
- User interactions
- API integration
- Error handling
- Loading states
- Form validation

### MSW Setup (`src/test/mocks/`)

```typescript
// src/test/mocks/handlers.ts
export const handlers = [
    http.get('/api/dashboard/stats', () => {
        return HttpResponse.json(mockDashboardStats);
    }),

    http.post('/api/statements/upload', () => {
        return HttpResponse.json({ id: '123', status: 'uploaded' });
    }),

    http.get('/api/analysis/:id/summary', ({ params }) => {
        return HttpResponse.json(mockAnalysisResult);
    })
];

// src/test/mocks/server.ts
export const server = setupServer(...handlers);
```

### Test Organization

```
src/
├── components/
│   ├── layout/
│   │   ├── AppLayout.tsx
│   │   └── __tests__/
│   │       └── AppLayout.test.tsx
├── pages/
│   ├── Dashboard.tsx
│   └── __tests__/
│       ├── Dashboard.test.tsx
│       └── Dashboard.integration.test.tsx
├── hooks/
│   ├── useStatementUpload.ts
│   └── __tests__/
│       └── useStatementUpload.test.ts
└── test/
    ├── setup.ts
    ├── test-utils.tsx
    ├── mocks/
    │   ├── handlers.ts
    │   └── server.ts
    └── fixtures/
        ├── mockData.ts
        └── testTransactions.ts
```

### Test Coverage Goals

- **Components**: 85%+ coverage
- **Pages**: 80%+ coverage
- **Hooks**: 90%+ coverage
- **Services**: 90%+ coverage
- **Utils**: 95%+ coverage

### Critical Test Scenarios

1. **File Upload Flow**
    - Valid file upload
    - Invalid file rejection
    - Large file handling
    - Network error handling

2. **Data Processing**
    - Successful processing
    - Processing errors
    - Real-time status updates

3. **Form Validation**
    - Required field validation
    - Data format validation
    - Error message display

4. **State Management**
    - Loading states
    - Error states
    - Data persistence

5. **User Interactions**
    - Navigation flows
    - Modal interactions
    - Table sorting/filtering

## Implementation Phases

### Phase 1: Foundation

1. Project setup and configuration
2. Layout components and routing
3. Basic authentication
4. Dashboard page

### Phase 2: Core Features

1. Statement upload functionality
2. Data processing pipeline
3. Analysis dashboard with charts
4. Basic API integration

### Phase 3: Advanced Features

1. Recommendations engine UI
2. Report generation
3. Advanced filtering and search
4. Export functionality

### Phase 4: Admin & Polish

1. Admin panel
2. Configuration management
3. Audit logging
4. Performance optimization

### Phase 5: Testing & Deployment

1. Comprehensive test coverage
2. E2E testing
3. Performance testing
4. Production deployment

Each phase should be fully tested before proceeding to the next phase.
