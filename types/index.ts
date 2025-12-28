export type RiskLevel = 'Low' | 'Medium' | 'High' | 'Very High';

export interface AssetData {
    name: string;
    riskLevel: RiskLevel;
    volatility: number; // Annual volatility percentage
    baseReturn: number; // Expected annual return percentage
    minTimeHorizon: number; // Minimum recommended years
    maxTimeHorizon: number; // Maximum years for projection
    description: string;
    color: string; // Tailwind color class
}

export interface ProjectionScenario {
    label: string;
    futureValue: number;
    totalReturn: number;
    percentageGain: number;
    annualizedReturn: number;
}

export interface ProjectionResult {
    optimistic: ProjectionScenario;
    realistic: ProjectionScenario;
    pessimistic: ProjectionScenario;
}

export interface DashboardProps {
    assetType: 'savings' | 'bonds' | 'indexFunds' | 'crypto';
}
