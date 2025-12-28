import { ProjectionResult, ProjectionScenario } from '@/types';

/**
 * Calculate future value using compound interest formula
 * FV = PV × (1 + r)^t
 */
export function calculateFutureValue(
    principal: number,
    annualRate: number,
    years: number
): number {
    if (principal <= 0 || years <= 0) return principal;
    const rate = annualRate / 100;
    return principal * Math.pow(1 + rate, years);
}

/**
 * Calculate percentage gain
 */
export function calculatePercentageGain(
    initialValue: number,
    finalValue: number
): number {
    if (initialValue <= 0) return 0;
    return ((finalValue - initialValue) / initialValue) * 100;
}

/**
 * Calculate annualized return
 */
export function calculateAnnualizedReturn(
    initialValue: number,
    finalValue: number,
    years: number
): number {
    if (initialValue <= 0 || years <= 0) return 0;
    return (Math.pow(finalValue / initialValue, 1 / years) - 1) * 100;
}

/**
 * Create a projection scenario
 */
function createScenario(
    label: string,
    principal: number,
    returnRate: number,
    years: number
): ProjectionScenario {
    const futureValue = calculateFutureValue(principal, returnRate, years);
    const totalReturn = futureValue - principal;
    const percentageGain = calculatePercentageGain(principal, futureValue);
    const annualizedReturn = calculateAnnualizedReturn(principal, futureValue, years);

    return {
        label,
        futureValue,
        totalReturn,
        percentageGain,
        annualizedReturn,
    };
}

/**
 * Calculate projected returns with optimistic, realistic, and pessimistic scenarios
 */
export function calculateProjectedReturns(
    principal: number,
    baseReturn: number,
    timeHorizon: number,
    volatility: number
): ProjectionResult {
    // Optimistic: base return + half volatility
    const optimisticRate = baseReturn + volatility / 2;

    // Realistic: base return
    const realisticRate = baseReturn;

    // Pessimistic: base return - half volatility (but not negative)
    const pessimisticRate = Math.max(0, baseReturn - volatility / 2);

    return {
        optimistic: createScenario('Optimistic', principal, optimisticRate, timeHorizon),
        realistic: createScenario('Realistic', principal, realisticRate, timeHorizon),
        pessimistic: createScenario('Pessimistic', principal, pessimisticRate, timeHorizon),
    };
}
