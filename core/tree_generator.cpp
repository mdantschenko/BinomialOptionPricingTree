#include "tree_generator.hpp"
#include <cmath>

BinomialTree::BinomialTree(unsigned int time_horizon, double starting_price, double strike_price,
                           double up_factor, double down_factor, double yield)
    : tree_depth(time_horizon),
      number_of_nodes((time_horizon + 1) * (time_horizon + 2) / 2),
      starting_price(starting_price),
      strike_price(strike_price),
      up_factor(up_factor),
      down_factor(down_factor),
      yield(yield),
      nodes(number_of_nodes) {
    generate_initial_tree();
}

const std::vector<BinomialTreeNode>& BinomialTree::get_nodes() const {
    return nodes;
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

unsigned int BinomialTree::get_node_index(unsigned int time_step, unsigned int node_step) const {
    return (time_step * (time_step + 1) / 2) + node_step;
}

double BinomialTree::time_dependent_price(unsigned int time_step, unsigned int node_step) const {
    return starting_price * std::pow(up_factor, time_step - node_step) * std::pow(down_factor, node_step);
}
