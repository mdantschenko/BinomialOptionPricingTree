import { AMERICAN_VALUE_SYMBOL, EUROPEAN_VALUE_SYMBOL } from "../constants.tsx";
import type { StepProps } from "../datastructures.tsx";
import { format_number } from "../../core/format_number.tsx";
import NodeFormulas from "./node_formulas.tsx";

export default function BackwardStepExplanation(step: StepProps) {
    const { binomial_tree, calculated_from, is_american, value_symbol } = step;
    const nodes_of_this_step = binomial_tree.nodes.filter(node => node.time_step === calculated_from);
    const is_first_node = calculated_from === 0;

    return (
        <section className="card">
            <h2>Backward induction at n = {calculated_from}</h2>
            <p>
                The continuation value c is the expected value of the two following nodes under p*, discounted with 1 / (1 + r).
                <br />
                {is_american
                    ? "American: if the immediate payoff f is greater than c, the option is exercised."
                    : `European: early exercise is not possible, so ${EUROPEAN_VALUE_SYMBOL} = c.`}
            </p>
            <div className="formula">
                cₙ(S) = 1 / (1 + r) · (p* · {value_symbol}ₙ₊₁(S·u) + (1 − p*) · {value_symbol}ₙ₊₁(S·d))
                {is_american && <><br />{AMERICAN_VALUE_SYMBOL}ₙ(S) = max(f(S), cₙ(S))</>}
            </div>
            {nodes_of_this_step.map(node => (
                <NodeFormulas key={node.node_step} {...step} node={node} />
            ))}
            {is_first_node && (
                <div className="result">
                    Option price today: <strong>{format_number(nodes_of_this_step[0].option_value)}</strong>
                </div>
            )}
        </section>
    );
}
