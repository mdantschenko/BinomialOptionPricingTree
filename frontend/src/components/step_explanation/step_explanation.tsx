import type { StepProps } from "../datastructures.tsx";
import BackwardStepExplanation from "./backward_step_explanation.tsx";
import PayoffsExplanation from "./payoffs_explanation.tsx";
import PricesExplanation from "./prices_explanation.tsx";

export default function StepExplanation(step: StepProps) {
    if (step.calculated_from > step.time_horizon) {
        return <PricesExplanation {...step} />;
    }
    if (step.calculated_from === step.time_horizon) {
        return <PayoffsExplanation {...step} />;
    }
    return <BackwardStepExplanation {...step} />;
}
