#pragma once

#include <vector>
#include "datastructures.hpp"

class BinomialTree {
    public:
        BinomialTree(unsigned int time_horizon, double starting_price, double strike_price,
                     double up_factor, double down_factor, double yield);

        const std::vector<BinomialTreeNode>& get_nodes() const;

    private:
        const unsigned int tree_depth;
        const unsigned int number_of_nodes;
        const double starting_price;
        const double strike_price;
        const double up_factor;
        const double down_factor;
        const double yield;
        std::vector<BinomialTreeNode> nodes;

        void generate_initial_tree();
        unsigned int get_node_index(unsigned int time_step, unsigned int node_step) const;
        double time_dependent_price(unsigned int time_step, unsigned int node_step) const;
};
