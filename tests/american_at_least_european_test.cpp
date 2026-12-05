#include "constants.hpp"
#include "test_market.hpp"
#include "tests.hpp"

void test_american_at_least_european(TestReport& report) {
    for (const TreeParameters& market : TEST_MARKETS) {
        const double american_put = option_price(market, OptionType::PUT, ExerciseStyle::AMERICAN);
        const double european_put = option_price(market, OptionType::PUT, ExerciseStyle::EUROPEAN);
        report.check(american_put >= european_put - PRICE_TOLERANCE, "American put >= European put for " + market_name(market));

        const double american_call = option_price(market, OptionType::CALL, ExerciseStyle::AMERICAN);
        const double european_call = option_price(market, OptionType::CALL, ExerciseStyle::EUROPEAN);
        report.check(american_call >= european_call - PRICE_TOLERANCE, "American call >= European call for " + market_name(market));
    }
}
