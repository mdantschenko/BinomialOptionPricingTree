#include "tree_generator.hpp"
#include <algorithm>
#include <cmath>

BinomialTree::BinomialTree(unsigned int time_horizon, double starting_price, double strike_price,
                           double up_factor, double down_factor, double yield,
                           OptionType option_type, ExerciseStyle exercise_style)
    : tree_depth(time_horizon),
      number_of_nodes((time_horizon + 1) * (time_horizon + 2) / 2),
      starting_price(starting_price),
      strike_price(strike_price),
      up_factor(up_factor),
      down_factor(down_factor),
      yield(yield),
      option_type(option_type),
      exercise_style(exercise_style),
      up_probability((1 + yield - down_factor) / (up_factor - down_factor)),
      discount_factor(1 / (1 + yield)),
      nodes(number_of_nodes) {
    generate_initial_tree();
    fill_binomial_tree_values();
}

void BinomialTree::generate_initial_tree() {
    for (unsigned int time_step=0; time_step <= tree_depth; time_step++) {
        for (unsigned int node_step=0; node_step <= time_step; node_step++) {
            nodes[get_node_index(time_step, node_step)].time_step = time_step;
            nodes[get_node_index(time_step, node_step)].node_step = node_step;
            nodes[get_node_index(time_step, node_step)].time_dependent_price = time_dependent_price(time_step, node_step);
        }
    }
}

void BinomialTree::fill_binomial_tree_values() {
    // at maturity the option value is the payoff
    for (unsigned int node_step=0; node_step <= tree_depth; node_step++) {
        BinomialTreeNode& node = nodes[get_node_index(tree_depth, node_step)];
        node.payoff = payoff(node.time_dependent_price);
        node.option_value = node.payoff;
    }

    // backwards: discounted expected value of the two following nodes
    for (int time_step = tree_depth - 1; time_step >= 0; time_step--) {
        for (int node_step = 0; node_step <= time_step; node_step++) {
            BinomialTreeNode& node = nodes[get_node_index(time_step, node_step)];
            const BinomialTreeNode& up_node = nodes[get_node_index(time_step + 1, node_step)];
            const BinomialTreeNode& down_node = nodes[get_node_index(time_step + 1, node_step + 1)];

            node.payoff = payoff(node.time_dependent_price);
            node.expected_value = discount_factor * (up_probability * up_node.option_value + (1 - up_probability) * down_node.option_value);
            node.early_exercise = exercise_style == ExerciseStyle::AMERICAN && node.payoff > node.expected_value;
            node.option_value = node.early_exercise ? node.payoff : node.expected_value;
        }
    }
}

BinomialTreeResult BinomialTree::get_result() const {
    BinomialTreeResult result = {.up_probability = up_probability,
                                 .discount_factor = discount_factor,
                                 .nodes = nodes};
    return result;
}

unsigned int BinomialTree::get_node_index(unsigned int time_step, unsigned int node_step) const {
    return (time_step * (time_step + 1) / 2) + node_step;
}

double BinomialTree::time_dependent_price(unsigned int time_step, unsigned int node_step) const {
    return starting_price * std::pow(up_factor, time_step - node_step) * std::pow(down_factor, node_step);
}

double BinomialTree::payoff(double price) const {
    if (option_type == OptionType::CALL) {
        return std::max(price - strike_price, 0.0);
    }
    return std::max(strike_price - price, 0.0);
}
