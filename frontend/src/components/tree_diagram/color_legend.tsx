import type { StepProps } from "../datastructures.tsx";

export default function ColorLegend({ is_american, value_symbol }: StepProps) {
    return (
        <p className="legend">
            <span className="price">S stock price</span>
            <span className="payoff">f payoff</span>
            <span className="expected_value">c continuation value</span>
            <span className="option_value">{value_symbol} option value</span>
            {is_american && <span className="exercise_label">Exercise: f &gt; c</span>}
        </p>
    );
}
