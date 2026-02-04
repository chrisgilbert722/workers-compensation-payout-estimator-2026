import { WorkersCompInput } from '../logic/workersCompCalculations';
interface Props { inputs: WorkersCompInput; setInputs: React.Dispatch<React.SetStateAction<WorkersCompInput>>; }
export default function InputCard({ inputs, setInputs }: Props) {
    const update = <K extends keyof WorkersCompInput>(key: K, value: WorkersCompInput[K]) => setInputs(prev => ({ ...prev, [key]: value }));
    return (
        <div className="card">
            <div className="input-grid">
                <div className="input-group"><label>Injury Type</label><select value={inputs.injuryType} onChange={e => update('injuryType', e.target.value as WorkersCompInput['injuryType'])}><option value="strain">Strain/Sprain</option><option value="fracture">Fracture</option><option value="repetitive">Repetitive Stress</option><option value="severe">Severe/Catastrophic</option></select></div>
                <div className="input-group"><label>Disability Duration</label><select value={inputs.disabilityDuration} onChange={e => update('disabilityDuration', e.target.value as WorkersCompInput['disabilityDuration'])}><option value="temporary">Temporary</option><option value="permanent-partial">Permanent Partial</option><option value="permanent-total">Permanent Total</option></select></div>
                <div className="input-group"><label>Weekly Wage ($)</label><input type="number" value={inputs.weeklyWage} onChange={e => update('weeklyWage', Number(e.target.value))} min="0" step="50" /></div>
                <div className="input-group"><label>State Workers' Comp Tier</label><select value={inputs.stateCompTier} onChange={e => update('stateCompTier', e.target.value as WorkersCompInput['stateCompTier'])}><option value="low">Low Benefit State</option><option value="average">Average</option><option value="high">High Benefit State</option></select></div>
                <div className="input-group"><label>Return to Work Status</label><select value={inputs.returnToWorkStatus} onChange={e => update('returnToWorkStatus', e.target.value as WorkersCompInput['returnToWorkStatus'])}><option value="full">Full Duties</option><option value="light-duty">Light Duty</option><option value="unable">Unable to Return</option></select></div>
            </div>
        </div>
    );
}
