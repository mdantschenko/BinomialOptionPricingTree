import type { BinomialTreeNode } from "../../core/datastructures.tsx";
import type { StepProps } from "../datastructures.tsx";

export interface BranchProps extends StepProps {
    from: BinomialTreeNode;
    to: BinomialTreeNode;
    label: string;
}
