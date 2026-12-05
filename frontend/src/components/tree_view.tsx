import { AMERICAN_VALUE_SYMBOL, EUROPEAN_VALUE_SYMBOL } from "./constants.tsx";
import type { StepProps, TreeViewProps } from "./datastructures.tsx";
import { AMERICAN } from "../core/constants.tsx";
import ColorLegend from "./tree_diagram/color_legend.tsx";
import TreeDiagram from "./tree_diagram/tree_diagram.tsx";

export default function TreeView({ binomial_tree, parameters }: TreeViewProps) {
    const last_node = binomial_tree.nodes[binomial_tree.nodes.length - 1];
    const is_american = parameters.exercise_style === AMERICAN;

    const step: StepProps = {
        binomial_tree: binomial_tree,
        parameters: parameters,
        time_horizon: last_node.time_step,
        calculated_from: 0,
        is_american: is_american,
        value_symbol: is_american ? AMERICAN_VALUE_SYMBOL : EUROPEAN_VALUE_SYMBOL,
    };

    return (
        <section className="card">
            <TreeDiagram {...step} />
            <ColorLegend {...step} />
        </section>
    );
}
