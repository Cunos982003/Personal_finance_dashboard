import { AssetData } from '@/types';

export const ASSET_DATA: Record<string, AssetData> = {
    savings: {
        name: 'High-Yield Savings Account',
        riskLevel: 'Low',
        volatility: 0.5,
        baseReturn: 4.5,
        minTimeHorizon: 1,
        maxTimeHorizon: 10,
        description: 'FDIC-insured savings with minimal risk and stable returns. Ideal for emergency funds and short-term goals.',
        color: 'emerald',
    },
    bonds: {
        name: 'Government & Corporate Bonds',
        riskLevel: 'Low',
        volatility: 3,
        baseReturn: 5.5,
        minTimeHorizon: 3,
        maxTimeHorizon: 20,
        description: 'Fixed-income securities offering predictable returns with low to moderate risk. Great for conservative investors.',
        color: 'blue',
    },
    indexFunds: {
        name: 'S&P 500 Index Funds',
        riskLevel: 'Medium',
        volatility: 15,
        baseReturn: 10,
        minTimeHorizon: 5,
        maxTimeHorizon: 30,
        description: 'Diversified equity investments tracking major market indices. Historical average returns with moderate volatility.',
        color: 'violet',
    },
    crypto: {
        name: 'Cryptocurrency Portfolio',
        riskLevel: 'Very High',
        volatility: 60,
        baseReturn: 20,
        minTimeHorizon: 1,
        maxTimeHorizon: 15,
        description: 'High-risk digital assets with potential for significant gains or losses. Only invest what you can afford to lose.',
        color: 'orange',
    },
};

export const RISK_COLORS: Record<string, string> = {
    Low: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30',
    Medium: 'text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-950/30',
    High: 'text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/30',
    'Very High': 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30',
};
