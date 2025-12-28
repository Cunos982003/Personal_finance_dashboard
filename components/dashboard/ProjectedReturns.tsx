'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { ProjectionResult } from '@/types';
import { formatCurrency, formatPercentage } from '@/lib/utils';

interface ProjectedReturnsProps {
    projections: ProjectionResult;
    principal: number;
}

export function ProjectedReturns({ projections, principal }: ProjectedReturnsProps) {
    const scenarios = [
        { key: 'optimistic', data: projections.optimistic, color: 'emerald' },
        { key: 'realistic', data: projections.realistic, color: 'blue' },
        { key: 'pessimistic', data: projections.pessimistic, color: 'orange' },
    ];

    const getIcon = (percentageGain: number) => {
        if (percentageGain > 0) return TrendingUp;
        if (percentageGain < 0) return TrendingDown;
        return Minus;
    };

    return (
        <Card className="animate-fade-in col-span-full">
            <CardHeader>
                <CardTitle className="text-xl">Projected Returns</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {scenarios.map(({ key, data, color }) => {
                        const Icon = getIcon(data.percentageGain);
                        const isPositive = data.percentageGain > 0;

                        return (
                            <div
                                key={key}
                                className={`p-6 rounded-lg border-2 border-${color}-200 dark:border-${color}-800 bg-${color}-50/50 dark:bg-${color}-950/20 transition-all hover:shadow-lg`}
                            >
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                                            {data.label}
                                        </h3>
                                        <Icon className={`h-5 w-5 ${isPositive ? 'text-emerald-600' : 'text-orange-600'}`} />
                                    </div>

                                    <div className="space-y-1">
                                        <div className="text-3xl font-bold">
                                            {formatCurrency(data.futureValue)}
                                        </div>
                                        <div className={`text-sm font-medium ${isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-orange-600 dark:text-orange-400'}`}>
                                            {isPositive ? '+' : ''}{formatCurrency(data.totalReturn)} ({formatPercentage(data.percentageGain, 1)})
                                        </div>
                                    </div>

                                    <div className="pt-2 border-t border-border">
                                        <div className="text-xs text-muted-foreground">
                                            Annualized Return: <span className="font-semibold">{formatPercentage(data.annualizedReturn, 2)}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {principal > 0 && (
                    <div className="mt-6 p-4 rounded-lg bg-muted/50">
                        <p className="text-sm text-muted-foreground text-center">
                            Based on an initial investment of <span className="font-semibold text-foreground">{formatCurrency(principal)}</span>
                        </p>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
