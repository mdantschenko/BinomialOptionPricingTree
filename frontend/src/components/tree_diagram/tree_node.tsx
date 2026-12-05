import { NODE_CORNER_RADIUS, NODE_FIRST_VALUE_Y, NODE_HEIGHT, NODE_LINE_HEIGHT, NODE_TEXT_PADDING, NODE_TITLE_Y, NODE_WIDTH } from "./constants.tsx";
import type { NodeProps } from "../datastructures.tsx";
import { format_number } from "../../core/format_number.tsx";
import { node_top_left_corner } from "./node_top_left_corner.tsx";

export default function TreeNode({ node, time_horizon, calculated_from, is_american, value_symbol }: NodeProps) {
    const { x, y } = node_top_left_corner(node, time_horizon);
    const is_calculated = node.time_step >= calculated_from;
    const is_last_time_step = node.time_step === time_horizon;
    const show_exercise = is_calculated && node.early_exercise;

    const lines_below_price: { color_class: string; text: string }[] = [];
    if (is_calculated && (is_american || is_last_time_step)) {
        lines_below_price.push({ color_class: "payoff", text: `f = ${format_number(node.payoff)}` });
    }
    if (is_calculated && !is_last_time_step) {
        lines_below_price.push({ color_class: "expected_value", text: `c = ${format_number(node.expected_value)}` });
    }
    if (is_calculated) {
        lines_below_price.push({ color_class: "option_value", text: `${value_symbol} = ${format_number(node.option_value)}` });
    }

    let box_class = "node";
    if (node.time_step === calculated_from) {
        box_class += " focused";
    }
    if (show_exercise) {
        box_class += " exercise";
    }

    return (
        <g className={box_class} transform={`translate(${x} ${y})`}>
            <rect width={NODE_WIDTH} height={NODE_HEIGHT} rx={NODE_CORNER_RADIUS} />
            <text x={NODE_TEXT_PADDING} y={NODE_TITLE_Y} className="price">S = {format_number(node.time_dependent_price)}</text>
            {show_exercise && (
                <text x={NODE_WIDTH - NODE_TEXT_PADDING} y={NODE_TITLE_Y} textAnchor="end" className="exercise_label">Exercise</text>
            )}
            {lines_below_price.map((line, line_number) => (
                <text key={line.color_class} x={NODE_TEXT_PADDING} y={NODE_FIRST_VALUE_Y + line_number * NODE_LINE_HEIGHT} className={line.color_class}>
                    {line.text}
                </text>
            ))}
        </g>
    );
}
