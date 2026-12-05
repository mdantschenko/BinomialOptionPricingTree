import { CALL } from "../../core/constants.tsx";
import type { BinomialTreeNode, TreeParameters } from "../../core/datastructures.tsx";
import { format_number } from "../../core/format_number.tsx";

export function payoff_formula(node: BinomialTreeNode, parameters: TreeParameters): string {
    const price = format_number(node.time_dependent_price);
    const strike_price = format_number(parameters.strike_price);
    const difference = parameters.option_type === CALL ? `${price} − ${strike_price}` : `${strike_price} − ${price}`;
    return `f(${price}) = max(${difference}, 0) = ${format_number(node.payoff)}`;
}
