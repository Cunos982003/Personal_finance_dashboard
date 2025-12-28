'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { SavingsInput } from '@/components/dashboard/SavingsInput';
import { TimeHorizonSlider } from '@/components/dashboard/TimeHorizonSlider';
import { RiskIndicator } from '@/components/dashboard/RiskIndicator';
import { VolatilityMeter } from '@/components/dashboard/VolatilityMeter';
import { ProjectedReturns } from '@/components/dashboard/ProjectedReturns';
import { InvestmentBreakdown } from '@/components/dashboard/InvestmentBreakdown';
import { ASSET_DATA } from '@/lib/constants';
import { calculateProjectedReturns } from '@/lib/calculations';

export default function IndexFundsPage() {
    const asset = ASSET_DATA.indexFunds;
    const [savingsAmount, setSavingsAmount] = useState(50000);
    const [timeHorizon, setTimeHorizon] = useState(15);

    const projections = calculateProjectedReturns(
        savingsAmount,
        asset.baseReturn,
        timeHorizon,
        asset.volatility
    );

    return (
        <DashboardLayout
            title={asset.name}
            description={asset.description}
        >
            {/* Savings Input - Full Width */}
            <div className="lg:col-span-3">
                <SavingsInput
                    value={savingsAmount}
                    onChange={setSavingsAmount}
                />
            </div>

            {/* Time Horizon Slider - Full Width */}
            <div className="lg:col-span-3">
                <TimeHorizonSlider
                    value={timeHorizon}
                    onChange={setTimeHorizon}
                    min={asset.minTimeHorizon}
                    max={asset.maxTimeHorizon}
                />
            </div>

            {/* Risk Indicator */}
            <RiskIndicator
                riskLevel={asset.riskLevel}
                description="Market volatility is normal. Long-term investors historically see positive returns."
            />

            {/* Volatility Meter */}
            <VolatilityMeter
                volatility={asset.volatility}
                description="Annual returns can vary significantly, but diversification reduces risk."
            />

            {/* Investment Breakdown */}
            <InvestmentBreakdown
                principal={savingsAmount}
                futureValue={projections.realistic.futureValue}
                percentageGain={projections.realistic.percentageGain}
            />

            {/* Projected Returns - Full Width */}
            <ProjectedReturns
                projections={projections}
                principal={savingsAmount}
            />
        </DashboardLayout>
    );
}
