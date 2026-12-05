import { AMERICAN_VALUE_SYMBOL, EUROPEAN_VALUE_SYMBOL } from "../constants.tsx";
import type { NodeProps } from "../datastructures.tsx";
import { find_node } from "../../core/find_node.tsx";
import { format_number } from "../../core/format_number.tsx";
import { payoff_formula } from "./payoff_formula.tsx";

export default function NodeFormulas({ node, binomial_tree, parameters, is_american }: NodeProps) {
    const { up_probability, discount_factor } = binomial_tree;
    const value_after_up_move = find_node(binomial_tree, node.time_step + 1, node.node_step).option_value;
    const value_after_down_move = find_node(binomial_tree, node.time_step + 1, node.node_step + 1).option_value;

    return (
        <div className={node.early_exercise ? "calculation exercise" : "calculation"}>
            <strong>S = {format_number(node.time_dependent_price)}</strong>
            {is_american && <span className="decision">{node.early_exercise ? "Exercise" : "Hold"}</span>}
            <br />
            c = {format_number(discount_factor)} · ({format_number(up_probability)} · {format_number(value_after_up_move)}
            {" "}+ {format_number(1 - up_probability)} · {format_number(value_after_down_move)}) = {format_number(node.expected_value)}
            <br />
            {is_american
                ? `${payoff_formula(node, parameters)} → ${AMERICAN_VALUE_SYMBOL} = max(${format_number(node.payoff)}, ${format_number(node.expected_value)}) = ${format_number(node.option_value)}`
                : `${EUROPEAN_VALUE_SYMBOL} = c = ${format_number(node.option_value)}`}
        </div>
    );
}
