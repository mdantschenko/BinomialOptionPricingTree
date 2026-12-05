import { useEffect, useState } from "react";
import { load_binomial_tree } from "./core/load_binomial_tree.tsx";
import ParameterForm from "./components/parameter_form/parameter_form.tsx";
import TreeView from "./components/tree_view.tsx";
import { DEFAULT_PARAMETERS, NOTHING_CALCULATED } from "./core/constants.tsx";
import type { BinomialTree, TreeParameters } from "./core/datastructures.tsx";

export default function App() {
    const [parameters, set_parameters] = useState<TreeParameters>(DEFAULT_PARAMETERS);
    const [binomial_tree, set_binomial_tree] = useState<BinomialTree | null>(null);
    const [error_message, set_error_message] = useState("");
    const [calculated_from, set_calculated_from] = useState(NOTHING_CALCULATED);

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
                : <TreeView
                    binomial_tree={binomial_tree}
                    parameters={parameters}
                    calculated_from={calculated_from}
                    set_calculated_from={set_calculated_from}
                />}
        </main>
    );
}
