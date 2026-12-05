export interface StepNavigationProps {
    time_horizon: number;
    calculated_from: number;
    set_calculated_from: (time_step: number) => void;
}
