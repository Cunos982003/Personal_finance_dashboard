'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PieChart, DollarSign, TrendingUp } from 'lucide-react';
import { formatCurrency, formatPercentage } from '@/lib/utils';

interface InvestmentBreakdownProps {
    principal: number;
    futureValue: number;
    percentageGain: number;
}

export function InvestmentBreakdown({
    principal,
    futureValue,
    percentageGain,
}: InvestmentBreakdownProps) {
    const totalReturn = futureValue - principal;
    const principalPercentage = principal > 0 ? (principal / futureValue) * 100 : 0;
    const returnPercentage = 100 - principalPercentage;

    return (
        <Card className="animate-slide-up">
            <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                    <PieChart className="h-5 w-5" />
                    Investment Breakdown
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {/* Initial Investment */}
                    <div className="flex items-center justify-between p-3 rounded-lg bg-blue-50 dark:bg-blue-950/20">
                        <div className="flex items-center gap-2">
                            <DollarSign className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                            <span className="text-sm font-medium">Initial Investment</span>
                        </div>
                        <span className="text-lg font-bold">{formatCurrency(principal)}</span>
                    </div>

                    {/* Total Returns */}
                    <div className="flex items-center justify-between p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/20">
                        <div className="flex items-center gap-2">
                            <TrendingUp className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                            <span className="text-sm font-medium">Total Returns</span>
                        </div>
                        <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                            +{formatCurrency(totalReturn)}
                        </span>
                    </div>

                    {/* Visual Bar */}
                    {principal > 0 && (
                        <div className="space-y-2">
                            <div className="h-8 rounded-full overflow-hidden flex">
                                <div
                                    className="bg-blue-500 flex items-center justify-center text-xs font-semibold text-white transition-all duration-500"
                                    style={{ width: `${principalPercentage}%` }}
                                >
                                    {principalPercentage > 15 && formatPercentage(principalPercentage, 0)}
                                </div>
                                <div
                                    className="bg-emerald-500 flex items-center justify-center text-xs font-semibold text-white transition-all duration-500"
                                    style={{ width: `${returnPercentage}%` }}
                                >
                                    {returnPercentage > 15 && formatPercentage(returnPercentage, 0)}
                                </div>
                            </div>

                            <div className="flex justify-between text-xs text-muted-foreground">
                                <span>Principal</span>
                                <span>Returns</span>
                            </div>
                        </div>
                    )}

                    {/* Total Value */}
                    <div className="pt-4 border-t border-border">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold">Projected Total Value</span>
                            <span className="text-2xl font-bold text-primary">{formatCurrency(futureValue)}</span>
                        </div>
                        <div className="mt-1 text-right">
                            <span className="text-sm text-emerald-600 dark:text-emerald-400 font-medium">
                                +{formatPercentage(percentageGain, 1)} gain
                            </span>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
