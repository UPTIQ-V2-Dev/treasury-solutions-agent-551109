export type TransactionType = 'debit' | 'credit' | 'transfer' | 'check' | 'ach' | 'wire' | 'card';
export type TransactionCategory =
    | 'payroll'
    | 'vendor_payment'
    | 'loan_payment'
    | 'taxes'
    | 'utilities'
    | 'merchant_deposit'
    | 'transfer'
    | 'other';
export type BenefitType = 'yield' | 'cost_reduction' | 'efficiency';
export type Priority = 'high' | 'medium' | 'low';
export type ProcessingStatus = 'uploaded' | 'processing' | 'analyzed' | 'error' | 'completed';
export type ApprovalStatus = 'pending' | 'approved' | 'rejected';

export interface Transaction {
    id: string;
    date: string;
    amount: number;
    type: TransactionType;
    category: TransactionCategory;
    description: string;
    counterparty?: string;
    balanceAfter: number;
}

export interface AnalysisMetrics {
    avgDailyBalance: number;
    liquidityRatio: number;
    idleCashAmount: number;
    totalInflow: number;
    totalOutflow: number;
    avgMonthlyInflow: number;
    avgMonthlyOutflow: number;
    peakBalance: number;
    minBalance: number;
}

export interface TreasuryProduct {
    id: string;
    name: string;
    description: string;
    type: 'sweep' | 'zba' | 'merchant' | 'lockbox' | 'rdc' | 'controlled_disbursement';
    eligibilityRules: {
        minBalance?: number;
        minTransactionVolume?: number;
        businessType?: string[];
    };
    benefits: string[];
    fees: {
        setup?: number;
        monthly?: number;
        perTransaction?: number;
    };
}

export interface Recommendation {
    id: string;
    analysisId: string;
    productId: string;
    productName: string;
    rationale: string;
    estimatedBenefit: number;
    benefitType: BenefitType;
    priority: Priority;
    dataSupporting: {
        transactionPattern: string;
        frequency: number;
        averageAmount: number;
    };
    status: ApprovalStatus;
    createdAt: string;
}

export interface StatementUpload {
    id: string;
    fileName: string;
    fileSize: number;
    uploadedAt: string;
    status: ProcessingStatus;
    clientId: string;
    accountNumber?: string;
    statementPeriod: {
        startDate: string;
        endDate: string;
    };
}

export interface AnalysisResult {
    id: string;
    clientId: string;
    statementId: string;
    status: ProcessingStatus;
    transactions: Transaction[];
    metrics: AnalysisMetrics;
    recommendations: Recommendation[];
    processedAt?: string;
    createdAt: string;
    updatedAt: string;
}

export interface Client {
    id: string;
    name: string;
    email: string;
    phone?: string;
    businessType: string;
    relationshipManager: string;
    accountNumbers: string[];
    createdAt: string;
    updatedAt: string;
}

export interface DashboardStats {
    totalClients: number;
    activeAnalyses: number;
    completedAnalyses: number;
    pendingRecommendations: number;
    totalSavingsRealized: number;
    avgProcessingTime: number;
}

export interface RecentAnalysis {
    id: string;
    clientName: string;
    status: ProcessingStatus;
    uploadedAt: string;
    totalRecommendations: number;
    estimatedBenefit: number;
}

export interface CategoryBreakdown {
    category: TransactionCategory;
    amount: number;
    percentage: number;
    count: number;
}

export interface CashFlowData {
    date: string;
    inflow: number;
    outflow: number;
    balance: number;
}

export interface LiquidityPattern {
    date: string;
    availableFunds: number;
    utilization: number;
    idleCash: number;
}

// API Request/Response Types
export interface UploadStatementRequest {
    file: File;
    clientId: string;
    accountNumber?: string;
}

export interface UploadResponse {
    id: string;
    status: ProcessingStatus;
    message: string;
}

export interface ProcessAnalysisRequest {
    statementId: string;
    config?: {
        idleCashThreshold?: number;
        liquidityThreshold?: number;
    };
}

export interface GenerateRecommendationsRequest {
    analysisId: string;
    productFilters?: string[];
}

export interface ApproveRecommendationRequest {
    recommendationId: string;
    notes?: string;
}

export interface ReportConfig {
    analysisId: string;
    includeCharts: boolean;
    includeTransactionDetails: boolean;
    format: 'pdf' | 'html' | 'csv';
    clientFriendly: boolean;
}

export interface ReportData {
    id: string;
    analysisId: string;
    config: ReportConfig;
    generatedAt: string;
    downloadUrl: string;
}

// Filter and search types
export interface AnalysisFilters {
    clientId?: string;
    status?: ProcessingStatus;
    dateFrom?: string;
    dateTo?: string;
    relationshipManager?: string;
}

export interface TransactionFilters {
    category?: TransactionCategory;
    type?: TransactionType;
    amountMin?: number;
    amountMax?: number;
    dateFrom?: string;
    dateTo?: string;
    searchTerm?: string;
}
