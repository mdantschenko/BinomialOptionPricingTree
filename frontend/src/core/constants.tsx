import type { TreeParameters } from "./datastructures.tsx";

export const API_PATH = "/api/binomial_tree";
export const API_METHOD = "POST";

export const CALL = "call";
export const PUT = "put";
export const AMERICAN = "american";
export const EUROPEAN = "european";

export const MAX_TIME_HORIZON = 8;
export const MIN_PRICE = 0.01;
export const MAX_PRICE = 1000;
export const MAX_FACTOR = 10;
export const MAX_YIELD = 1;

export const DEFAULT_PARAMETERS: TreeParameters = {
    option_type: PUT,
    exercise_style: AMERICAN,
    time_horizon: "3",
    starting_price: "4",
    strike_price: "5",
    up_factor: "2",
    down_factor: "0.6",
    yield: "0.25",
};

export const NOTHING_CALCULATED = MAX_TIME_HORIZON + 1;

export const DISPLAY_DECIMALS = 4;
