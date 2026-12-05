#include <cmath>
#include "constants.hpp"
#include "test_market.hpp"
#include "tests.hpp"

void test_put_call_parity(TestReport& report) {
    for (const TreeParameters& market : TEST_MARKETS) {
        const double call = option_price(market, OptionType::CALL, ExerciseStyle::EUROPEAN);
        const double put = option_price(market, OptionType::PUT, ExerciseStyle::EUROPEAN);
        const double discounted_strike = market.strike_price / std::pow(1 + market.yield, market.time_horizon);
        report.check(std::abs(call - put - (market.starting_price - discounted_strike)) < PRICE_TOLERANCE,
                     "put-call parity: European call - put = S0 - K / (1 + r)^N for " + market_name(market));
    }
}
