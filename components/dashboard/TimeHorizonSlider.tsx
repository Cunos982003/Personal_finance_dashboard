'use client';

import React from 'react';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';

interface TimeHorizonSliderProps {
    value: number;
    onChange: (value: number) => void;
    min: number;
    max: number;
    label?: string;
}

export function TimeHorizonSlider({
    value,
    onChange,
    min,
    max,
    label = 'Investment Time Horizon',
}: TimeHorizonSliderProps) {
    const handleChange = (values: number[]) => {
        onChange(values[0]);
    };

    return (
        <Card className="animate-fade-in">
            <CardContent className="pt-6">
                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <Label htmlFor="time-horizon-slider" className="text-base font-semibold">
                            {label}
                        </Label>
                        <div className="text-3xl font-bold text-primary">
                            {value} {value === 1 ? 'Year' : 'Years'}
                        </div>
                    </div>

                    <Slider
                        id="time-horizon-slider"
                        min={min}
                        max={max}
                        step={1}
                        value={[value]}
                        onValueChange={handleChange}
                        className="w-full"
                        aria-label={`${label}, current value: ${value} years`}
                        aria-valuemin={min}
                        aria-valuemax={max}
                        aria-valuenow={value}
                    />

                    <div className="flex justify-between text-xs text-muted-foreground">
                        <span>{min} year{min !== 1 ? 's' : ''}</span>
                        <span>{max} years</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
