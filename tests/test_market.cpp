#include "test_market.hpp"
#include <sstream>
#include "tree_generator.hpp"

double option_price(const TreeParameters& market, OptionType option_type, ExerciseStyle exercise_style) {
    BinomialTree binomial_tree = BinomialTree(market.time_horizon, market.starting_price, market.strike_price,
                                              market.up_factor, market.down_factor, market.yield,
                                              option_type, exercise_style);
    return binomial_tree.get_result().nodes[0].option_value;
}

std::string market_name(const TreeParameters& market) {
    std::ostringstream name;
    name << "N = " << market.time_horizon << ", S0 = " << market.starting_price << ", K = " << market.strike_price;
    return name.str();
}
