import { COLUMN_WIDTH, DIAGRAM_PADDING, NODE_HEIGHT, NODE_WIDTH, ROW_HEIGHT } from "./constants.tsx";
import type { StepProps } from "../datastructures.tsx";
import { find_node } from "../../core/find_node.tsx";
import TreeBranch from "./tree_branch.tsx";
import TreeNode from "./tree_node.tsx";

export default function TreeDiagram(step: StepProps) {
    const { binomial_tree, time_horizon } = step;
    const width = 2 * DIAGRAM_PADDING + time_horizon * COLUMN_WIDTH + NODE_WIDTH;
    const height = 2 * DIAGRAM_PADDING + time_horizon * ROW_HEIGHT + NODE_HEIGHT;
    const nodes_with_branches = binomial_tree.nodes.filter(node => node.time_step < time_horizon);

    return (
        <svg className="tree_diagram" viewBox={`0 0 ${width} ${height}`}>
            {nodes_with_branches.map(node => (
                <g key={`branches-${node.time_step}-${node.node_step}`}>
                    <TreeBranch {...step} from={node} to={find_node(binomial_tree, node.time_step + 1, node.node_step)} label="p*" />
                    <TreeBranch {...step} from={node} to={find_node(binomial_tree, node.time_step + 1, node.node_step + 1)} label="1 − p*" />
                </g>
            ))}
            {binomial_tree.nodes.map(node => (
                <TreeNode key={`node-${node.time_step}-${node.node_step}`} {...step} node={node} />
            ))}
        </svg>
    );
}
