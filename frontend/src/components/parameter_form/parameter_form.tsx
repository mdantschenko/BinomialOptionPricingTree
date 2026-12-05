import { NUMBER_FIELDS, SELECT_FIELDS } from "./constants.tsx";
import type { ParameterFormProps } from "./datastructures.tsx";
import type { TreeParameters } from "../../core/datastructures.tsx";

export default function ParameterForm({ parameters, set_parameters }: ParameterFormProps) {
    function update_parameter(name: keyof TreeParameters, value: string) {
        set_parameters({ ...parameters, [name]: value });
    }

    return (
        <section className="card parameter_form">
            {SELECT_FIELDS.map(field => (
                <label key={field.name}>
                    {field.label}
                    <select value={parameters[field.name]} onChange={event => update_parameter(field.name, event.target.value)}>
                        {field.choices.map(choice => (
                            <option key={choice.value} value={choice.value}>{choice.label}</option>
                        ))}
                    </select>
                </label>
            ))}
            {NUMBER_FIELDS.map(field => (
                <label key={field.name}>
                    {field.label}
                    <input
                        type="number"
                        step={field.arrow_step}
                        min={field.minimum}
                        max={field.maximum}
                        value={parameters[field.name]}
                        onChange={event => update_parameter(field.name, event.target.value)}
                    />
                </label>
            ))}
        </section>
    );
}
