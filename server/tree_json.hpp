#pragma once

#include <stdexcept>
#include <string>
#include <nlohmann/json.hpp>
#include "datastructures.hpp"

class TreeJson {
    public:
        TreeParameters read_parameters(const std::string& body) const;
        std::string write_result(const BinomialTreeResult& result) const;
        std::string write_error(const std::exception& error) const;

    private:
        double required_number(const nlohmann::json& field, const std::string& field_name, double minimum, double maximum) const;
        OptionType option_type_from(const std::string& option_type) const;
        ExerciseStyle exercise_style_from(const std::string& exercise_style) const;
};
