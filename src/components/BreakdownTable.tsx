import { WorkersCompResult, WorkersCompInput } from '../logic/workersCompCalculations';
interface Props { result: WorkersCompResult; inputs: WorkersCompInput; }
export default function BreakdownTable({ result, inputs }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const injuryLabels: Record<string, string> = { strain: 'Strain/Sprain', fracture: 'Fracture', repetitive: 'Repetitive Stress', severe: 'Severe/Catastrophic' };
    const disabilityLabels: Record<string, string> = { 'temporary': 'Temporary', 'permanent-partial': 'Permanent Partial', 'permanent-total': 'Permanent Total' };
    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Estimate Breakdown</h2>
            <table><thead><tr><th>Factor</th><th style={{ textAlign: 'right' }}>Value</th></tr></thead>
            <tbody>
                <tr><td>Injury Type</td><td style={{ textAlign: 'right' }}>{injuryLabels[inputs.injuryType]}</td></tr>
                <tr><td>Disability Duration</td><td style={{ textAlign: 'right' }}>{disabilityLabels[inputs.disabilityDuration]}</td></tr>
                <tr><td>Weekly Wage</td><td style={{ textAlign: 'right' }}>{fmt(inputs.weeklyWage)}</td></tr>
                <tr style={{ borderTop: '2px solid var(--color-border)' }}><td>Weekly Benefit Range</td><td style={{ textAlign: 'right' }}>{fmt(result.weeklyBenefitLow)} – {fmt(result.weeklyBenefitHigh)}</td></tr>
                <tr><td>Estimated Benefit Weeks</td><td style={{ textAlign: 'right' }}>{result.estimatedWeeks} weeks</td></tr>
                <tr><td>Medical Cost Estimate</td><td style={{ textAlign: 'right' }}>{fmt(result.medicalCostEstimate)}</td></tr>
                <tr style={{ fontWeight: 700, fontSize: '1.1rem' }}><td>Estimated Total Payout</td><td style={{ textAlign: 'right' }}>{fmt(result.totalPayoutLow)} – {fmt(result.totalPayoutHigh)}</td></tr>
            </tbody></table>
        </div>
    );
}
