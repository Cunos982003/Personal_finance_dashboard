import {
    calculateFutureValue,
    calculatePercentageGain,
    calculateAnnualizedReturn,
    calculateProjectedReturns,
} from '@/lib/calculations';

describe('Financial Calculations', () => {
    describe('calculateFutureValue', () => {
        test('calculates compound interest correctly', () => {
            const result = calculateFutureValue(10000, 5, 10);
            expect(result).toBeCloseTo(16288.95, 2);
        });

        test('handles zero principal', () => {
            const result = calculateFutureValue(0, 5, 10);
            expect(result).toBe(0);
        });

        test('handles zero years', () => {
            const result = calculateFutureValue(10000, 5, 0);
            expect(result).toBe(10000);
        });

        test('handles negative years', () => {
            const result = calculateFutureValue(10000, 5, -5);
            expect(result).toBe(10000);
        });

        test('handles high returns', () => {
            const result = calculateFutureValue(1000, 20, 5);
            expect(result).toBeCloseTo(2488.32, 2);
        });
    });

    describe('calculatePercentageGain', () => {
        test('calculates positive gain correctly', () => {
            const result = calculatePercentageGain(10000, 15000);
            expect(result).toBe(50);
        });

        test('calculates negative gain correctly', () => {
            const result = calculatePercentageGain(10000, 8000);
            expect(result).toBe(-20);
        });

        test('handles zero initial value', () => {
            const result = calculatePercentageGain(0, 10000);
            expect(result).toBe(0);
        });

        test('handles no change', () => {
            const result = calculatePercentageGain(10000, 10000);
            expect(result).toBe(0);
        });
    });

    describe('calculateAnnualizedReturn', () => {
        test('calculates annualized return correctly', () => {
            const result = calculateAnnualizedReturn(10000, 16288.95, 10);
            expect(result).toBeCloseTo(5, 1);
        });

        test('handles zero initial value', () => {
            const result = calculateAnnualizedReturn(0, 10000, 5);
            expect(result).toBe(0);
        });

        test('handles zero years', () => {
            const result = calculateAnnualizedReturn(10000, 15000, 0);
            expect(result).toBe(0);
        });

        test('handles negative years', () => {
            const result = calculateAnnualizedReturn(10000, 15000, -5);
            expect(result).toBe(0);
        });
    });

    describe('calculateProjectedReturns', () => {
        test('generates three scenarios correctly', () => {
            const result = calculateProjectedReturns(10000, 8, 10, 15);

            expect(result.optimistic).toBeDefined();
            expect(result.realistic).toBeDefined();
            expect(result.pessimistic).toBeDefined();
        });

        test('optimistic scenario has higher returns than realistic', () => {
            const result = calculateProjectedReturns(10000, 8, 10, 15);

            expect(result.optimistic.futureValue).toBeGreaterThan(result.realistic.futureValue);
        });

        test('realistic scenario has higher returns than pessimistic', () => {
            const result = calculateProjectedReturns(10000, 8, 10, 15);

            expect(result.realistic.futureValue).toBeGreaterThan(result.pessimistic.futureValue);
        });

        test('calculates realistic scenario with base return', () => {
            const result = calculateProjectedReturns(10000, 8, 10, 15);
            const expected = calculateFutureValue(10000, 8, 10);

            expect(result.realistic.futureValue).toBeCloseTo(expected, 2);
        });

        test('handles high volatility correctly', () => {
            const result = calculateProjectedReturns(10000, 10, 5, 60);

            // Optimistic should use 10 + 30 = 40% return
            // Pessimistic should use max(0, 10 - 30) = 0% return
            expect(result.optimistic.futureValue).toBeGreaterThan(result.realistic.futureValue);
            expect(result.pessimistic.futureValue).toBeLessThanOrEqual(result.realistic.futureValue);
        });

        test('pessimistic scenario never goes negative', () => {
            const result = calculateProjectedReturns(10000, 5, 10, 20);

            // Even with high volatility, pessimistic shouldn't lose principal
            expect(result.pessimistic.futureValue).toBeGreaterThanOrEqual(0);
        });

        test('all scenarios include correct metadata', () => {
            const result = calculateProjectedReturns(10000, 8, 10, 15);

            expect(result.optimistic.label).toBe('Optimistic');
            expect(result.realistic.label).toBe('Realistic');
            expect(result.pessimistic.label).toBe('Pessimistic');

            expect(result.optimistic.totalReturn).toBe(
                result.optimistic.futureValue - 10000
            );
            expect(result.realistic.totalReturn).toBe(
                result.realistic.futureValue - 10000
            );
            expect(result.pessimistic.totalReturn).toBe(
                result.pessimistic.futureValue - 10000
            );
        });

        test('handles zero principal', () => {
            const result = calculateProjectedReturns(0, 8, 10, 15);

            expect(result.optimistic.futureValue).toBe(0);
            expect(result.realistic.futureValue).toBe(0);
            expect(result.pessimistic.futureValue).toBe(0);
        });

        test('real-world savings scenario', () => {
            // $10,000 in savings at 4.5% for 5 years with 0.5% volatility
            const result = calculateProjectedReturns(10000, 4.5, 5, 0.5);

            expect(result.realistic.futureValue).toBeCloseTo(12461.82, 2);
            expect(result.optimistic.futureValue).toBeGreaterThan(12461.82);
            expect(result.pessimistic.futureValue).toBeLessThan(12461.82);
        });

        test('real-world index fund scenario', () => {
            // $50,000 in S&P 500 at 10% for 15 years with 15% volatility
            const result = calculateProjectedReturns(50000, 10, 15, 15);

            expect(result.realistic.futureValue).toBeCloseTo(208862.41, 2);
            expect(result.optimistic.futureValue).toBeGreaterThan(208000);
            expect(result.pessimistic.futureValue).toBeLessThan(209000);
        });

        test('real-world crypto scenario', () => {
            // $5,000 in crypto at 20% for 5 years with 60% volatility
            const result = calculateProjectedReturns(5000, 20, 5, 60);

            expect(result.realistic.futureValue).toBeCloseTo(12441.60, 2);
            // High volatility means wide range
            expect(result.optimistic.futureValue).toBeGreaterThan(20000);
            expect(result.pessimistic.futureValue).toBeLessThan(12441.60);
        });
    });
});
