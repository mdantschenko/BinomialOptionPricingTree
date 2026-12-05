import type { BinomialTree, BinomialTreeNode } from "./datastructures.tsx";

export function find_node(binomial_tree: BinomialTree, time_step: number, node_step: number): BinomialTreeNode {
    const nodes_before_this_time_step = time_step * (time_step + 1) / 2;
    return binomial_tree.nodes[nodes_before_this_time_step + node_step];
}
