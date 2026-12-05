import type { TreeParameters } from "../../core/datastructures.tsx";

export interface SelectField {
    name: keyof TreeParameters;
    label: string;
    choices: { value: string; label: string }[];
}

export interface NumberField {
    name: keyof TreeParameters;
    label: string;
    arrow_step: number | "any";
    minimum: number;
    maximum: number;
}

export interface ParameterFormProps {
    parameters: TreeParameters;
    set_parameters: (parameters: TreeParameters) => void;
}
