'use client';

import React, { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { formatCurrency, parseCurrency } from '@/lib/utils';

interface SavingsInputProps {
    value: number;
    onChange: (value: number) => void;
    label?: string;
    description?: string;
}

export function SavingsInput({
    value,
    onChange,
    label = 'Initial Investment Amount',
    description = 'Enter the amount you want to invest',
}: SavingsInputProps) {
    const [displayValue, setDisplayValue] = useState(formatCurrency(value));
    const [isFocused, setIsFocused] = useState(false);

    useEffect(() => {
        if (!isFocused) {
            setDisplayValue(formatCurrency(value));
        }
    }, [value, isFocused]);

    const handleFocus = () => {
        setIsFocused(true);
        // Show raw number when focused
        setDisplayValue(value > 0 ? value.toString() : '');
    };

    const handleBlur = () => {
        setIsFocused(false);
        const parsed = parseCurrency(displayValue);
        onChange(parsed);
        setDisplayValue(formatCurrency(parsed));
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const input = e.target.value;
        setDisplayValue(input);

        // Parse and update value in real-time
        const parsed = parseCurrency(input);
        if (!isNaN(parsed) && parsed >= 0) {
            onChange(parsed);
        }
    };

    return (
        <div className="space-y-2 animate-fade-in">
            <Label htmlFor="savings-input" className="text-base font-semibold">
                {label}
            </Label>
            <Input
                id="savings-input"
                type="text"
                value={displayValue}
                onChange={handleChange}
                onFocus={handleFocus}
                onBlur={handleBlur}
                placeholder="$0.00"
                className="text-2xl font-bold h-14 text-center"
                aria-label={label}
                aria-describedby="savings-description"
            />
            {description && (
                <p id="savings-description" className="text-sm text-muted-foreground">
                    {description}
                </p>
            )}
        </div>
    );
}
