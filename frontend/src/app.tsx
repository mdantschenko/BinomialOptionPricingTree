import { useEffect, useState } from "react";
import { load_binomial_tree } from "./core/load_binomial_tree.tsx";
import ParameterForm from "./components/parameter_form/parameter_form.tsx";
import { DEFAULT_PARAMETERS } from "./core/constants.tsx";
import { format_number } from "./core/format_number.tsx";
import type { BinomialTree, TreeParameters } from "./core/datastructures.tsx";

export default function App() {
    const [parameters, set_parameters] = useState<TreeParameters>(DEFAULT_PARAMETERS);
    const [binomial_tree, set_binomial_tree] = useState<BinomialTree | null>(null);
    const [error_message, set_error_message] = useState("");

    useEffect(() => {
        let is_newest_request = true;
        load_binomial_tree(parameters)
            .then(tree => {
                if (is_newest_request) {
                    set_binomial_tree(tree);
                    set_error_message("");
                }
            })
            .catch((error: Error) => {
                if (is_newest_request) {
                    set_error_message(error.message);
                }
            });
        return function ignore_late_answer() {
            is_newest_request = false;
        };
    }, [parameters]);

    return (
        <main>
            <h1>CRR Binomial Tree</h1>
            <ParameterForm parameters={parameters} set_parameters={set_parameters} />
            {error_message || !binomial_tree
                ? <p className="error_message">{error_message}</p>
                : <p className="result">Option price today: <strong>{format_number(binomial_tree.nodes[0].option_value)}</strong></p>}
        </main>
    );
}
