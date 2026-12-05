import type { StepNavigationProps } from "./datastructures.tsx";

export default function StepNavigation({ time_horizon, calculated_from, set_calculated_from }: StepNavigationProps) {
    const only_prices = time_horizon + 1;
    const steps = [];
    for (let time_step = only_prices; time_step >= 0; time_step--) {
        steps.push(time_step);
    }

    return (
        <nav className="stepper">
            <button onClick={() => set_calculated_from(calculated_from + 1)} disabled={calculated_from === only_prices}>← Back</button>
            {steps.map(time_step => (
                <button key={time_step} className={time_step === calculated_from ? "active" : ""} onClick={() => set_calculated_from(time_step)}>
                    {time_step === only_prices ? "Prices" : `n = ${time_step}`}
                </button>
            ))}
            <button onClick={() => set_calculated_from(calculated_from - 1)} disabled={calculated_from === 0}>Next →</button>
        </nav>
    );
}
