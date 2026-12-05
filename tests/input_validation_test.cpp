#include <stdexcept>
#include <nlohmann/json.hpp>
#include "tests.hpp"
#include "tree_json.hpp"

static nlohmann::json valid_input() {
    return {{"option_type", "put"}, {"exercise_style", "american"}, {"time_horizon", 3}, {"starting_price", 4},
            {"strike_price", 5}, {"up_factor", 2}, {"down_factor", 0.6}, {"yield", 0.25}};
}

static nlohmann::json valid_input_with(const std::string& field, const nlohmann::json& value) {
    nlohmann::json input = valid_input();
    input[field] = value;
    return input;
}

static bool is_rejected(const nlohmann::json& input) {
    try {
        TreeJson().read_parameters(input.dump());
        return false;
    } catch (const std::invalid_argument&) {
        return true;
    }
}

void test_input_validation(TestReport& report) {
    report.check(!is_rejected(valid_input()), "accepts valid input");
    report.check(is_rejected(valid_input_with("strike_price", nullptr)), "rejects a missing strike");
    report.check(is_rejected(valid_input_with("time_horizon", 9)), "rejects N above the maximum");
    report.check(is_rejected(valid_input_with("time_horizon", 2.5)), "rejects N that is not a whole number");
    report.check(is_rejected(valid_input_with("starting_price", 0)), "rejects a starting price of 0");
    report.check(is_rejected(valid_input_with("yield", -0.1)), "rejects a negative interest rate");
    report.check(is_rejected(valid_input_with("down_factor", 1.3)), "rejects d >= 1 + r because it allows arbitrage");
    report.check(is_rejected(valid_input_with("option_type", "straddle")), "rejects an unknown option type");
    report.check(is_rejected(valid_input_with("exercise_style", "bermudan")), "rejects an unknown exercise style");
}
