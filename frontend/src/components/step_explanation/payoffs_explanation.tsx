import type { StepProps } from "../datastructures.tsx";
import { CALL } from "../../core/constants.tsx";
import { payoff_formula } from "./payoff_formula.tsx";

export default function PayoffsExplanation({ binomial_tree, parameters, time_horizon, value_symbol }: StepProps) {
    const last_nodes = binomial_tree.nodes.filter(node => node.time_step === time_horizon);

    return (
        <section className="card">
            <h2>Payoffs at n = {time_horizon}</h2>
            <p>At maturity the option value is exactly the payoff f.</p>
            <div className="formula">
                {value_symbol}<sub>N</sub>(S) = f(S) = {parameters.option_type === CALL ? "max(S − K, 0)" : "max(K − S, 0)"}
            </div>
            {last_nodes.map(node => (
                <div key={node.node_step} className="calculation">{payoff_formula(node, parameters)}</div>
            ))}
        </section>
    );
}
