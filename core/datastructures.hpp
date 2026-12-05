#pragma once

#include <vector>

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

struct BinomialTreeResult {
    double up_probability;  // p*
    double discount_factor; // 1 / (1 + r)
    std::vector<BinomialTreeNode> nodes;
};
