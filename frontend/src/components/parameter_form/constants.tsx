import { AMERICAN, CALL, EUROPEAN, MAX_FACTOR, MAX_PRICE, MAX_TIME_HORIZON, MAX_YIELD, MIN_PRICE, PUT } from "../../core/constants.tsx";
import type { NumberField, SelectField } from "./datastructures.tsx";

export const SELECT_FIELDS: SelectField[] = [
    { name: "option_type", label: "Option", choices: [{ value: CALL, label: "Call" }, { value: PUT, label: "Put" }] },
    { name: "exercise_style", label: "Exercise", choices: [{ value: AMERICAN, label: "American" }, { value: EUROPEAN, label: "European" }] },
];

export const NUMBER_FIELDS: NumberField[] = [
    { name: "time_horizon", label: "Periods N", arrow_step: 1, minimum: 0, maximum: MAX_TIME_HORIZON },
    { name: "starting_price", label: "Starting price S₀", arrow_step: "any", minimum: MIN_PRICE, maximum: MAX_PRICE },
    { name: "strike_price", label: "Strike K", arrow_step: "any", minimum: MIN_PRICE, maximum: MAX_PRICE },
    { name: "up_factor", label: "Up factor u", arrow_step: 0.1, minimum: 0, maximum: MAX_FACTOR },
    { name: "down_factor", label: "Down factor d", arrow_step: 0.1, minimum: 0, maximum: MAX_FACTOR },
    { name: "yield", label: "Interest rate r per period", arrow_step: 0.01, minimum: 0, maximum: MAX_YIELD },
];
