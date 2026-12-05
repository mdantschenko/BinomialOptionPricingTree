#include "tree_generator.hpp"
#include "tree_server.hpp"

BinomialTreeResult price(const TreeParameters& parameters) {
    BinomialTree binomial_tree = BinomialTree(parameters.time_horizon, parameters.starting_price, parameters.strike_price,
                                              parameters.up_factor, parameters.down_factor, parameters.yield,
                                              parameters.option_type, parameters.exercise_style);
    return binomial_tree.get_result();
}

int main() {
    httplib::Server http_server;
    TreeJson json;
    TreeServer server(http_server, json, price);
    server.run();
    return 0;
}
