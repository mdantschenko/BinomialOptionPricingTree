#include <iostream>
#include "test_report.hpp"
#include "tests.hpp"

int main() {
    TestReport report;
    test_put_call_parity(report);
    test_american_at_least_european(report);
    test_american_call_equals_european_call(report);
    test_input_validation(report);

    std::cout << report.number_of_failures() << " checks failed\n";
    return report.number_of_failures() == 0 ? 0 : 1;
}
