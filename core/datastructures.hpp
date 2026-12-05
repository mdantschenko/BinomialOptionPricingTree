#pragma once

enum class OptionType { CALL, PUT };

enum class ExerciseStyle { EUROPEAN, AMERICAN };

struct BinomialTreeNode {
    int time_step;
    int node_step;
    double time_dependent_price;    // S
    double payoff;  // f
    double expected_value;  // c
    double option_value;    // u
    bool early_exercise;    // f > c
};
