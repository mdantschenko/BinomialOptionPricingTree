#include "tree_json.hpp"
#include <cmath>
#include <sstream>
#include "constants.hpp"

TreeParameters TreeJson::read_parameters(const std::string& body) const {
    nlohmann::json input = nlohmann::json::parse(body);
    const double time_horizon = required_number(input.at("time_horizon"), "number of periods N", 0, MAX_TIME_HORIZON);
    const double starting_price = required_number(input.at("starting_price"), "starting price S0", MIN_PRICE, MAX_PRICE);
    const double strike_price = required_number(input.at("strike_price"), "strike K", MIN_PRICE, MAX_PRICE);
    const double up_factor = required_number(input.at("up_factor"), "up factor u", 0, MAX_FACTOR);
    const double down_factor = required_number(input.at("down_factor"), "down factor d", 0, MAX_FACTOR);
    const double yield = required_number(input.at("yield"), "interest rate r", 0, MAX_YIELD);

    if (time_horizon != std::floor(time_horizon)) {
        throw std::invalid_argument("The number of periods N must be a whole number.");
    }
    if (!(0 < down_factor && down_factor < 1 + yield && 1 + yield < up_factor)) {
        throw std::invalid_argument("No arbitrage requires 0 < d < 1 + r < u.");
    }

    TreeParameters parameters = {
        .time_horizon = static_cast<unsigned int>(time_horizon),
        .starting_price = starting_price,
        .strike_price = strike_price,
        .up_factor = up_factor,
        .down_factor = down_factor,
        .yield = yield,
        .option_type = option_type_from(input.at("option_type").get<std::string>()),
        .exercise_style = exercise_style_from(input.at("exercise_style").get<std::string>())};
    return parameters;
}

std::string TreeJson::write_result(const BinomialTreeResult& result) const {
    nlohmann::json nodes = nlohmann::json::array();
    for (const BinomialTreeNode& node : result.nodes) {
        nodes.push_back({{"time_step", node.time_step},
                         {"node_step", node.node_step},
                         {"time_dependent_price", node.time_dependent_price},
                         {"payoff", node.payoff},
                         {"expected_value", node.expected_value},
                         {"option_value", node.option_value},
                         {"early_exercise", node.early_exercise}});
    }
    nlohmann::json output = {{"up_probability", result.up_probability},
                             {"discount_factor", result.discount_factor},
                             {"nodes", nodes}};
    return output.dump();
}

std::string TreeJson::write_error(const std::exception& error) const {
    nlohmann::json error_json = {{"error", error.what()}};
    return error_json.dump();
}

double TreeJson::required_number(const nlohmann::json& field, const std::string& field_name, double minimum, double maximum) const {
    if (field.is_null()) {
        throw std::invalid_argument("Enter a value for the " + field_name + ".");
    }
    const double number = field.get<double>();
    if (number < minimum || number > maximum) {
        std::ostringstream message;
        message << "The " << field_name << " must be between " << minimum << " and " << maximum << ".";
        throw std::invalid_argument(message.str());
    }
    return number;
}

OptionType TreeJson::option_type_from(const std::string& option_type) const {
    if (option_type == CALL) {
        return OptionType::CALL;
    }
    if (option_type == PUT) {
        return OptionType::PUT;
    }
    throw std::invalid_argument("The option type must be " + CALL + " or " + PUT + ".");
}

ExerciseStyle TreeJson::exercise_style_from(const std::string& exercise_style) const {
    if (exercise_style == AMERICAN) {
        return ExerciseStyle::AMERICAN;
    }
    if (exercise_style == EUROPEAN) {
        return ExerciseStyle::EUROPEAN;
    }
    throw std::invalid_argument("The exercise style must be " + AMERICAN + " or " + EUROPEAN + ".");
}
