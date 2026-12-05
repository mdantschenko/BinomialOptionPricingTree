import { COLUMN_WIDTH, DIAGRAM_PADDING, ROW_HEIGHT } from "./constants.tsx";
import type { BinomialTreeNode } from "../../core/datastructures.tsx";

export function node_top_left_corner(node: BinomialTreeNode, time_horizon: number) {
    const empty_rows_above = (time_horizon - node.time_step) / 2;
    return {
        x: DIAGRAM_PADDING + node.time_step * COLUMN_WIDTH,
        y: DIAGRAM_PADDING + (empty_rows_above + node.node_step) * ROW_HEIGHT,
    };
}
