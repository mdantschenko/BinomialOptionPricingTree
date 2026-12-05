import { DISPLAY_DECIMALS } from "./constants.tsx";

export function format_number(value: number | string): string {
    return Number(Number(value).toFixed(DISPLAY_DECIMALS)).toString();
}
