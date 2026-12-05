import type { BinomialTree, BinomialTreeNode, TreeParameters } from "../core/datastructures.tsx";

export interface TreeViewProps {
    binomial_tree: BinomialTree;
    parameters: TreeParameters;
}

export interface StepProps {
    binomial_tree: BinomialTree;
    parameters: TreeParameters;
    time_horizon: number;
    calculated_from: number;
    is_american: boolean;
    value_symbol: string;
}

export interface NodeProps extends StepProps {
    node: BinomialTreeNode;
}
