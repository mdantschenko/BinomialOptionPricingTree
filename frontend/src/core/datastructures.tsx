export interface BinomialTreeNode {
    time_step: number;
    node_step: number;
    time_dependent_price: number;
    payoff: number;
    expected_value: number;
    option_value: number;
    early_exercise: boolean;
}

export interface BinomialTree {
    up_probability: number;
    discount_factor: number;
    nodes: BinomialTreeNode[];
}

export type TreeParameters = {
    option_type: string;
    exercise_style: string;
    time_horizon: string;
    starting_price: string;
    strike_price: string;
    up_factor: string;
    down_factor: string;
    yield: string;
};
