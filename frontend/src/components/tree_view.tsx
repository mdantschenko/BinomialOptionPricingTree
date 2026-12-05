import { AMERICAN_VALUE_SYMBOL, EUROPEAN_VALUE_SYMBOL } from "./constants.tsx";
import type { StepProps, TreeViewProps } from "./datastructures.tsx";
import { AMERICAN } from "../core/constants.tsx";
import ColorLegend from "./tree_diagram/color_legend.tsx";
import StepExplanation from "./step_explanation/step_explanation.tsx";
import StepNavigation from "./step_navigation/step_navigation.tsx";
import TreeDiagram from "./tree_diagram/tree_diagram.tsx";

export default function TreeView({ binomial_tree, parameters, calculated_from, set_calculated_from }: TreeViewProps) {
    const last_node = binomial_tree.nodes[binomial_tree.nodes.length - 1];
    const time_horizon = last_node.time_step;
    const only_prices = time_horizon + 1;
    const is_american = parameters.exercise_style === AMERICAN;

    const step: StepProps = {
        binomial_tree: binomial_tree,
        parameters: parameters,
        time_horizon: time_horizon,
        calculated_from: Math.min(calculated_from, only_prices),
        is_american: is_american,
        value_symbol: is_american ? AMERICAN_VALUE_SYMBOL : EUROPEAN_VALUE_SYMBOL,
    };

    return (
        <>
            <StepNavigation time_horizon={time_horizon} calculated_from={step.calculated_from} set_calculated_from={set_calculated_from} />
            <div className="result_layout">
                <section className="card">
                    <TreeDiagram {...step} />
                    <ColorLegend {...step} />
                </section>
                <StepExplanation {...step} />
            </div>
        </>
    );
}
