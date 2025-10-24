import type { PaginatedResponse } from '@/types/api';
import type { AuthResponse, User } from '@/types/user';
import type {
    DashboardStats,
    RecentAnalysis,
    Transaction,
    AnalysisResult,
    Recommendation,
    TreasuryProduct,
    Client,
    CategoryBreakdown,
    CashFlowData,
    LiquidityPattern,
    AnalysisMetrics
} from '@/types/treasury';

export const mockUser: User = {
    id: 1,
    email: 'user@example.com',
    name: 'John Doe',
    role: 'USER',
    isEmailVerified: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
};

export const mockAdminUser: User = {
    id: 2,
    email: 'admin@example.com',
    name: 'Jane Smith',
    role: 'ADMIN',
    isEmailVerified: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
};

export const mockUsers: User[] = [mockUser, mockAdminUser];

export const mockAuthResponse: AuthResponse = {
    user: mockUser,
    tokens: {
        access: {
            token: 'mock-access-token',
            expires: new Date(Date.now() + 15 * 60 * 1000).toISOString()
        },
        refresh: {
            token: 'mock-refresh-token',
            expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
        }
    }
};

export const mockPaginatedUsers: PaginatedResponse<User> = {
    results: mockUsers,
    page: 1,
    limit: 10,
    totalPages: 1,
    totalResults: 2
};

// Treasury Mock Data
export const mockDashboardStats: DashboardStats = {
    totalClients: 45,
    activeAnalyses: 12,
    completedAnalyses: 128,
    pendingRecommendations: 23,
    totalSavingsRealized: 2850000,
    avgProcessingTime: 4.2
};

export const mockClients: Client[] = [
    {
        id: '1',
        name: 'TechCorp Solutions',
        email: 'finance@techcorp.com',
        phone: '+1-555-0123',
        businessType: 'Technology',
        relationshipManager: 'Sarah Johnson',
        accountNumbers: ['12345678901', '12345678902'],
        createdAt: '2024-01-15T08:30:00Z',
        updatedAt: '2024-03-20T14:45:00Z'
    },
    {
        id: '2',
        name: 'GreenEnergy Inc',
        email: 'treasury@greenenergy.com',
        phone: '+1-555-0234',
        businessType: 'Energy',
        relationshipManager: 'Michael Chen',
        accountNumbers: ['23456789012'],
        createdAt: '2024-02-10T10:15:00Z',
        updatedAt: '2024-03-18T16:20:00Z'
    },
    {
        id: '3',
        name: 'RetailPlus Chain',
        email: 'accounting@retailplus.com',
        phone: '+1-555-0345',
        businessType: 'Retail',
        relationshipManager: 'Emily Rodriguez',
        accountNumbers: ['34567890123', '34567890124'],
        createdAt: '2024-01-20T12:00:00Z',
        updatedAt: '2024-03-22T09:30:00Z'
    }
];

export const mockRecentAnalyses: RecentAnalysis[] = [
    {
        id: '1',
        clientName: 'TechCorp Solutions',
        status: 'completed',
        uploadedAt: '2024-03-20T14:30:00Z',
        totalRecommendations: 3,
        estimatedBenefit: 125000
    },
    {
        id: '2',
        clientName: 'GreenEnergy Inc',
        status: 'processing',
        uploadedAt: '2024-03-22T09:15:00Z',
        totalRecommendations: 0,
        estimatedBenefit: 0
    },
    {
        id: '3',
        clientName: 'RetailPlus Chain',
        status: 'analyzed',
        uploadedAt: '2024-03-21T16:45:00Z',
        totalRecommendations: 2,
        estimatedBenefit: 89000
    },
    {
        id: '4',
        clientName: 'ManufacturingCorp',
        status: 'completed',
        uploadedAt: '2024-03-19T11:20:00Z',
        totalRecommendations: 4,
        estimatedBenefit: 235000
    }
];

export const mockTransactions: Transaction[] = [
    {
        id: '1',
        date: '2024-03-15T10:30:00Z',
        amount: -45000,
        type: 'ach',
        category: 'payroll',
        description: 'Payroll Processing - Biweekly',
        counterparty: 'ADP Payroll Services',
        balanceAfter: 785000
    },
    {
        id: '2',
        date: '2024-03-14T14:20:00Z',
        amount: 125000,
        type: 'wire',
        category: 'merchant_deposit',
        description: 'Customer Payment Wire Transfer',
        counterparty: 'Enterprise Client XYZ',
        balanceAfter: 830000
    },
    {
        id: '3',
        date: '2024-03-13T09:15:00Z',
        amount: -12500,
        type: 'check',
        category: 'vendor_payment',
        description: 'Office Supplies Payment',
        counterparty: 'OfficeMax Business',
        balanceAfter: 705000
    },
    {
        id: '4',
        date: '2024-03-12T16:45:00Z',
        amount: -8750,
        type: 'ach',
        category: 'utilities',
        description: 'Electric Bill - March',
        counterparty: 'ConEd Business Services',
        balanceAfter: 717500
    },
    {
        id: '5',
        date: '2024-03-11T11:00:00Z',
        amount: 89000,
        type: 'ach',
        category: 'merchant_deposit',
        description: 'Daily Sales Deposit',
        counterparty: 'Square Processing',
        balanceAfter: 726250
    }
];

export const mockAnalysisMetrics: AnalysisMetrics = {
    avgDailyBalance: 750000,
    liquidityRatio: 1.85,
    idleCashAmount: 285000,
    totalInflow: 2450000,
    totalOutflow: 1820000,
    avgMonthlyInflow: 408333,
    avgMonthlyOutflow: 303333,
    peakBalance: 985000,
    minBalance: 425000
};

export const mockRecommendations: Recommendation[] = [
    {
        id: '1',
        analysisId: '1',
        productId: 'sweep-001',
        productName: 'Automated Investment Sweep',
        rationale:
            'Analysis shows consistent idle balances above $250k for 30+ days. Automated sweep to money market could generate additional yield.',
        estimatedBenefit: 85000,
        benefitType: 'yield',
        priority: 'high',
        dataSupporting: {
            transactionPattern: 'Idle cash averaging $285k',
            frequency: 30,
            averageAmount: 285000
        },
        status: 'pending',
        createdAt: '2024-03-20T14:30:00Z'
    },
    {
        id: '2',
        analysisId: '1',
        productId: 'ach-002',
        productName: 'ACH Origination Service',
        rationale:
            '78% of vendor payments currently processed via manual checks. ACH origination would reduce processing costs and improve payment timing.',
        estimatedBenefit: 25000,
        benefitType: 'cost_reduction',
        priority: 'medium',
        dataSupporting: {
            transactionPattern: 'Manual check payments',
            frequency: 156,
            averageAmount: 8500
        },
        status: 'pending',
        createdAt: '2024-03-20T14:30:00Z'
    },
    {
        id: '3',
        analysisId: '1',
        productId: 'rdc-003',
        productName: 'Remote Deposit Capture',
        rationale:
            'High volume of weekend and after-hours deposits detected. RDC would accelerate funds availability and reduce manual processing.',
        estimatedBenefit: 15000,
        benefitType: 'efficiency',
        priority: 'medium',
        dataSupporting: {
            transactionPattern: 'Weekend deposits',
            frequency: 24,
            averageAmount: 45000
        },
        status: 'approved',
        createdAt: '2024-03-20T14:30:00Z'
    }
];

export const mockTreasuryProducts: TreasuryProduct[] = [
    {
        id: 'sweep-001',
        name: 'Automated Investment Sweep',
        description: 'Automatically transfers excess funds to high-yield money market accounts',
        type: 'sweep',
        eligibilityRules: {
            minBalance: 250000,
            businessType: ['all']
        },
        benefits: [
            'Maximizes yield on idle cash',
            'Automated daily sweeps',
            'Maintains required operating balance',
            'FDIC insured up to limits'
        ],
        fees: {
            setup: 500,
            monthly: 75,
            perTransaction: 2
        }
    },
    {
        id: 'zba-001',
        name: 'Zero Balance Account',
        description: 'Automatically concentrates funds from subsidiary accounts into master account',
        type: 'zba',
        eligibilityRules: {
            minBalance: 100000,
            businessType: ['all']
        },
        benefits: [
            'Centralizes cash management',
            'Reduces idle balances',
            'Simplifies reconciliation',
            'Improves cash visibility'
        ],
        fees: {
            setup: 750,
            monthly: 45,
            perTransaction: 1.5
        }
    },
    {
        id: 'ach-002',
        name: 'ACH Origination Service',
        description: 'Electronic payment solution for vendor payments and direct deposits',
        type: 'sweep',
        eligibilityRules: {
            minTransactionVolume: 50,
            businessType: ['all']
        },
        benefits: ['Lower cost than checks', 'Faster processing', 'Better cash flow control', 'Reduced manual work'],
        fees: {
            setup: 250,
            monthly: 35,
            perTransaction: 0.25
        }
    }
];

export const mockCategoryBreakdown: CategoryBreakdown[] = [
    { category: 'payroll', amount: 540000, percentage: 35.2, count: 24 },
    { category: 'vendor_payment', amount: 450000, percentage: 29.3, count: 156 },
    { category: 'utilities', amount: 125000, percentage: 8.1, count: 36 },
    { category: 'taxes', amount: 89000, percentage: 5.8, count: 4 },
    { category: 'loan_payment', amount: 75000, percentage: 4.9, count: 12 },
    { category: 'merchant_deposit', amount: 185000, percentage: 12.1, count: 89 },
    { category: 'transfer', amount: 45000, percentage: 2.9, count: 23 },
    { category: 'other', amount: 26000, percentage: 1.7, count: 18 }
];

export const mockCashFlowData: CashFlowData[] = [
    { date: '2024-03-01', inflow: 125000, outflow: 85000, balance: 640000 },
    { date: '2024-03-02', inflow: 89000, outflow: 45000, balance: 684000 },
    { date: '2024-03-03', inflow: 156000, outflow: 125000, balance: 715000 },
    { date: '2024-03-04', inflow: 95000, outflow: 67000, balance: 743000 },
    { date: '2024-03-05', inflow: 234000, outflow: 156000, balance: 821000 },
    { date: '2024-03-06', inflow: 178000, outflow: 89000, balance: 910000 },
    { date: '2024-03-07', inflow: 145000, outflow: 234000, balance: 821000 },
    { date: '2024-03-08', inflow: 267000, outflow: 156000, balance: 932000 },
    { date: '2024-03-09', inflow: 189000, outflow: 78000, balance: 1043000 },
    { date: '2024-03-10', inflow: 123000, outflow: 345000, balance: 821000 },
    { date: '2024-03-11', inflow: 298000, outflow: 167000, balance: 952000 },
    { date: '2024-03-12', inflow: 156000, outflow: 234000, balance: 874000 },
    { date: '2024-03-13', inflow: 234000, outflow: 123000, balance: 985000 },
    { date: '2024-03-14', inflow: 189000, outflow: 298000, balance: 876000 },
    { date: '2024-03-15', inflow: 267000, outflow: 145000, balance: 998000 }
];

export const mockLiquidityPattern: LiquidityPattern[] = [
    { date: '2024-03-01', availableFunds: 540000, utilization: 0.65, idleCash: 280000 },
    { date: '2024-03-02', availableFunds: 584000, utilization: 0.62, idleCash: 304000 },
    { date: '2024-03-03', availableFunds: 615000, utilization: 0.68, idleCash: 295000 },
    { date: '2024-03-04', availableFunds: 643000, utilization: 0.58, idleCash: 323000 },
    { date: '2024-03-05', availableFunds: 721000, utilization: 0.72, idleCash: 278000 },
    { date: '2024-03-06', availableFunds: 810000, utilization: 0.55, idleCash: 355000 },
    { date: '2024-03-07', availableFunds: 721000, utilization: 0.75, idleCash: 256000 },
    { date: '2024-03-08', availableFunds: 832000, utilization: 0.48, idleCash: 398000 },
    { date: '2024-03-09', availableFunds: 943000, utilization: 0.52, idleCash: 378000 },
    { date: '2024-03-10', availableFunds: 721000, utilization: 0.78, idleCash: 234000 },
    { date: '2024-03-11', availableFunds: 852000, utilization: 0.45, idleCash: 412000 },
    { date: '2024-03-12', availableFunds: 774000, utilization: 0.68, idleCash: 298000 },
    { date: '2024-03-13', availableFunds: 885000, utilization: 0.42, idleCash: 445000 },
    { date: '2024-03-14', availableFunds: 776000, utilization: 0.72, idleCash: 287000 },
    { date: '2024-03-15', availableFunds: 898000, utilization: 0.38, idleCash: 498000 }
];

export const mockAnalysisResult: AnalysisResult = {
    id: '1',
    clientId: '1',
    statementId: 'stmt-001',
    status: 'completed',
    transactions: mockTransactions,
    metrics: mockAnalysisMetrics,
    recommendations: mockRecommendations,
    processedAt: '2024-03-20T14:30:00Z',
    createdAt: '2024-03-20T10:15:00Z',
    updatedAt: '2024-03-20T14:30:00Z'
};
