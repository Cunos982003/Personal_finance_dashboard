'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Activity } from 'lucide-react';
import { formatPercentage } from '@/lib/utils';

interface VolatilityMeterProps {
    volatility: number;
    description?: string;
}

export function VolatilityMeter({ volatility, description }: VolatilityMeterProps) {
    // Normalize volatility to 0-100 scale for display (max 100% volatility)
    const normalizedValue = Math.min(100, volatility);

    // Color based on volatility level
    const getColor = () => {
        if (volatility < 5) return 'bg-emerald-500';
        if (volatility < 15) return 'bg-blue-500';
        if (volatility < 30) return 'bg-yellow-500';
        if (volatility < 50) return 'bg-orange-500';
        return 'bg-red-500';
    };

    return (
        <Card className="animate-slide-up">
            <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                    <Activity className="h-5 w-5" />
                    Volatility
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <div className="flex justify-between items-baseline">
                        <span className="text-sm text-muted-foreground">Annual Volatility</span>
                        <span className="text-2xl font-bold">{formatPercentage(volatility)}</span>
                    </div>

                    <div className="relative">
                        <Progress value={normalizedValue} max={100} className="h-4" />
                        <div
                            className={`absolute top-0 left-0 h-4 rounded-full transition-all duration-500 ${getColor()}`}
                            style={{ width: `${normalizedValue}%` }}
                        />
                    </div>

                    {description && (
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            {description}
                        </p>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
