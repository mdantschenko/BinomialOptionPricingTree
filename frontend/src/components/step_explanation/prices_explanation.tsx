import type { StepProps } from "../datastructures.tsx";
import { format_number } from "../../core/format_number.tsx";

export default function PricesExplanation({ binomial_tree }: StepProps) {
    return (
        <section className="card">
            <h2>Stock prices forwards</h2>
            <p>In every period the price rises by the factor u or falls by the factor d.</p>
            <div className="formula">S(n, j) = S₀ · uⁿ⁻ʲ · dʲ &nbsp;&nbsp;(j = number of down moves)</div>
            <p>The backward induction needs the risk-neutral probability p*. p* is the probability of an up move, 1 − p* the probability of a down move:</p>
            <div className="formula">
                p* = (1 + r − d) / (u − d) = {format_number(binomial_tree.up_probability)}<br />
                1 − p* = {format_number(1 - binomial_tree.up_probability)}
            </div>
            <p>and the discount factor:</p>
            <div className="formula">1 / (1 + r) = {format_number(binomial_tree.discount_factor)}</div>
        </section>
    );
}
