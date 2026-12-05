#include "test_report.hpp"
#include <iostream>

void TestReport::check(bool condition, const std::string& description) {
    std::cout << (condition ? "passed: " : "FAILED: ") << description << "\n";
    if (!condition) {
        failures++;
    }
}

int TestReport::number_of_failures() const {
    return failures;
}
