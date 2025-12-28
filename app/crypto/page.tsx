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

export default function CryptoPage() {
    const asset = ASSET_DATA.crypto;
    const [savingsAmount, setSavingsAmount] = useState(5000);
    const [timeHorizon, setTimeHorizon] = useState(5);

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
                description="Cryptocurrency is highly speculative. Only invest what you can afford to lose."
            />

            {/* Volatility Meter */}
            <VolatilityMeter
                volatility={asset.volatility}
                description="Extreme price swings are common. This asset class is not for risk-averse investors."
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
