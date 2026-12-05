#pragma once

#include <string>
#include "datastructures.hpp"

double option_price(const TreeParameters& market, OptionType option_type, ExerciseStyle exercise_style);
std::string market_name(const TreeParameters& market);
