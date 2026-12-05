#pragma once

#include <string>

class TestReport {
    public:
        void check(bool condition, const std::string& description);
        int number_of_failures() const;

    private:
        int failures = 0;
};
