import { API_METHOD, API_PATH } from "./constants.tsx";
import type { BinomialTree, TreeParameters } from "./datastructures.tsx";

export async function load_binomial_tree(parameters: TreeParameters): Promise<BinomialTree> {
    const response = await fetch(API_PATH, {
        method: API_METHOD,
        body: JSON.stringify(inputs_as_numbers(parameters)),
    });
    const answer = await response.json();
    if (!response.ok) {
        throw new Error(answer.error);
    }
    return answer;
}

function inputs_as_numbers(parameters: TreeParameters) {
    const number_or_null = (text: string) => text.trim() === "" ? null : Number(text);
    return {
        option_type: parameters.option_type,
        exercise_style: parameters.exercise_style,
        time_horizon: number_or_null(parameters.time_horizon),
        starting_price: number_or_null(parameters.starting_price),
        strike_price: number_or_null(parameters.strike_price),
        up_factor: number_or_null(parameters.up_factor),
        down_factor: number_or_null(parameters.down_factor),
        yield: number_or_null(parameters.yield),
    };
}
