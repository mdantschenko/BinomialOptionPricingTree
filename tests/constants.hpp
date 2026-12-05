#pragma once

#include <vector>
#include "datastructures.hpp"

const double PRICE_TOLERANCE = 1e-9;

const std::vector<TreeParameters> TEST_MARKETS = {
    {.time_horizon = 3, .starting_price = 4, .strike_price = 5, .up_factor = 2, .down_factor = 0.6, .yield = 0.25,
     .option_type = OptionType::PUT, .exercise_style = ExerciseStyle::EUROPEAN},
    {.time_horizon = 8, .starting_price = 100, .strike_price = 100, .up_factor = 1.1, .down_factor = 0.9, .yield = 0.02,
     .option_type = OptionType::PUT, .exercise_style = ExerciseStyle::EUROPEAN},
    {.time_horizon = 5, .starting_price = 50, .strike_price = 60, .up_factor = 1.2, .down_factor = 0.85, .yield = 0.01,
     .option_type = OptionType::PUT, .exercise_style = ExerciseStyle::EUROPEAN},
};
