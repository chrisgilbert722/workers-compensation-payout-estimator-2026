import { WorkersCompResult } from '../logic/workersCompCalculations';
interface Props { result: WorkersCompResult; }
export default function ResultsPanel({ result }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    return (
        <div className="results-panel">
            <h2>Estimated Total Payout Range</h2>
            <div className="hero-number">{fmt(result.totalPayoutLow)} – {fmt(result.totalPayoutHigh)}</div>
            <div className="hero-label">Informational estimate only – not legal advice</div>
            <div className="secondary-results">
                <div className="secondary-stat"><div className="stat-value">{fmt(result.weeklyBenefitHigh)}</div><div className="stat-label">Weekly Benefit</div></div>
                <div className="secondary-stat"><div className="stat-value">{result.estimatedWeeks}</div><div className="stat-label">Est. Weeks</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.medicalCostEstimate)}</div><div className="stat-label">Medical Est.</div></div>
            </div>
        </div>
    );
}
