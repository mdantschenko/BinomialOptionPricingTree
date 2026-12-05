import { BRANCH_LABEL_OFFSET_Y, NODE_HEIGHT, NODE_WIDTH } from "./constants.tsx";
import type { BranchProps } from "./datastructures.tsx";
import { node_top_left_corner } from "./node_top_left_corner.tsx";

export default function TreeBranch({ from, to, label, time_horizon, calculated_from }: BranchProps) {
    const start_x = node_top_left_corner(from, time_horizon).x + NODE_WIDTH;
    const start_y = node_top_left_corner(from, time_horizon).y + NODE_HEIGHT / 2;
    const end_x = node_top_left_corner(to, time_horizon).x;
    const end_y = node_top_left_corner(to, time_horizon).y + NODE_HEIGHT / 2;
    const is_being_calculated = from.time_step === calculated_from;

    return (
        <>
            <line className={is_being_calculated ? "edge active" : "edge"} x1={start_x} y1={start_y} x2={end_x} y2={end_y} />
            {is_being_calculated && (
                <text x={(start_x + end_x) / 2} y={(start_y + end_y) / 2 + BRANCH_LABEL_OFFSET_Y} textAnchor="middle" className="edge_label">
                    {label}
                </text>
            )}
        </>
    );
}
