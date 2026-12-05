#include <cmath>
#include "constants.hpp"
#include "test_market.hpp"
#include "tests.hpp"

void test_american_call_equals_european_call(TestReport& report) {
    for (const TreeParameters& market : TEST_MARKETS) {
        const double american_call = option_price(market, OptionType::CALL, ExerciseStyle::AMERICAN);
        const double european_call = option_price(market, OptionType::CALL, ExerciseStyle::EUROPEAN);
        report.check(std::abs(american_call - european_call) < PRICE_TOLERANCE,
                     "American call = European call without dividends for " + market_name(market));
    }
}
