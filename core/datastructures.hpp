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

struct TreeParameters {
    unsigned int time_horizon;  // N
    double starting_price;  // S0
    double strike_price;    // K
    double up_factor;   // u
    double down_factor; // d
    double yield;   // r
    OptionType option_type;
    ExerciseStyle exercise_style;
};

struct BinomialTreeResult {
    double up_probability;  // p*
    double discount_factor; // 1 / (1 + r)
    std::vector<BinomialTreeNode> nodes;
};
