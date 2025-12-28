'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { RiskLevel } from '@/types';
import { RISK_COLORS } from '@/lib/constants';
import { AlertCircle, TrendingUp, Shield, AlertTriangle } from 'lucide-react';

interface RiskIndicatorProps {
    riskLevel: RiskLevel;
    description?: string;
}

const RISK_ICONS = {
    Low: Shield,
    Medium: TrendingUp,
    High: AlertTriangle,
    'Very High': AlertCircle,
};

export function RiskIndicator({ riskLevel, description }: RiskIndicatorProps) {
    const Icon = RISK_ICONS[riskLevel];

    return (
        <Card className="animate-slide-up">
            <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                    <Icon className="h-5 w-5" />
                    Risk Level
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-3">
                    <Badge className={`${RISK_COLORS[riskLevel]} text-base px-4 py-2`}>
                        {riskLevel} Risk
                    </Badge>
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
