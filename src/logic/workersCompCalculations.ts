export interface WorkersCompInput {
    injuryType: 'strain' | 'fracture' | 'repetitive' | 'severe';
    disabilityDuration: 'temporary' | 'permanent-partial' | 'permanent-total';
    weeklyWage: number;
    stateCompTier: 'low' | 'average' | 'high';
    returnToWorkStatus: 'full' | 'light-duty' | 'unable';
}

export interface WorkersCompResult {
    totalPayoutLow: number;
    totalPayoutHigh: number;
    weeklyBenefitLow: number;
    weeklyBenefitHigh: number;
    estimatedWeeks: number;
    medicalCostEstimate: number;
    avgPayout: number;
}

export function calculateWorkersComp(input: WorkersCompInput): WorkersCompResult {
    // Workers comp typically pays 2/3 of average weekly wage (AWW)
    const benefitRate = 0.667;

    // State tier adjustments (affects max weekly benefit)
    const stateTierMultipliers: Record<string, number> = {
        low: 0.80,
        average: 1.0,
        high: 1.25
    };

    // Injury type affects duration and medical costs
    const injuryFactors: Record<string, { weeks: { low: number; high: number }; medicalMult: number }> = {
        strain: { weeks: { low: 4, high: 12 }, medicalMult: 1.0 },
        fracture: { weeks: { low: 8, high: 24 }, medicalMult: 2.0 },
        repetitive: { weeks: { low: 12, high: 52 }, medicalMult: 1.5 },
        severe: { weeks: { low: 26, high: 104 }, medicalMult: 4.0 }
    };

    // Disability duration multipliers
    const disabilityMultipliers: Record<string, { weekMult: number; lumpSumMult: number }> = {
        'temporary': { weekMult: 1.0, lumpSumMult: 0 },
        'permanent-partial': { weekMult: 1.5, lumpSumMult: 0.3 },
        'permanent-total': { weekMult: 3.0, lumpSumMult: 0.5 }
    };

    // Return to work status affects payout
    const returnToWorkMultipliers: Record<string, number> = {
        'full': 0.5,
        'light-duty': 0.75,
        'unable': 1.0
    };

    const stateMult = stateTierMultipliers[input.stateCompTier];
    const injuryFactor = injuryFactors[input.injuryType];
    const disabilityMult = disabilityMultipliers[input.disabilityDuration];
    const returnMult = returnToWorkMultipliers[input.returnToWorkStatus];

    // Calculate weekly benefit
    const baseWeeklyBenefit = input.weeklyWage * benefitRate;
    const weeklyBenefitLow = Math.round(baseWeeklyBenefit * stateMult * 0.9);
    const weeklyBenefitHigh = Math.round(baseWeeklyBenefit * stateMult * 1.1);

    // Estimated weeks of benefits
    const weeksLow = Math.round(injuryFactor.weeks.low * disabilityMult.weekMult * returnMult);
    const weeksHigh = Math.round(injuryFactor.weeks.high * disabilityMult.weekMult * returnMult);
    const estimatedWeeks = Math.round((weeksLow + weeksHigh) / 2);

    // Medical cost estimate
    const baseMedical = input.weeklyWage * 10;
    const medicalCostEstimate = Math.round(baseMedical * injuryFactor.medicalMult * stateMult);

    // Total payout
    const wageLossLow = weeklyBenefitLow * weeksLow;
    const wageLossHigh = weeklyBenefitHigh * weeksHigh;

    // Add lump sum for permanent disability
    const lumpSumLow = Math.round(wageLossLow * disabilityMult.lumpSumMult);
    const lumpSumHigh = Math.round(wageLossHigh * disabilityMult.lumpSumMult);

    const totalPayoutLow = wageLossLow + lumpSumLow + Math.round(medicalCostEstimate * 0.8);
    const totalPayoutHigh = wageLossHigh + lumpSumHigh + Math.round(medicalCostEstimate * 1.2);

    return {
        totalPayoutLow,
        totalPayoutHigh,
        weeklyBenefitLow,
        weeklyBenefitHigh,
        estimatedWeeks,
        medicalCostEstimate,
        avgPayout: Math.round((totalPayoutLow + totalPayoutHigh) / 2)
    };
}
