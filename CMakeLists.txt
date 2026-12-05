cmake_minimum_required(VERSION 3.20)
project(BinomialOptionPricingTree CXX)

set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_EXPORT_COMPILE_COMMANDS ON)

find_path(HTTPLIB_INCLUDE_DIR httplib.h REQUIRED)
find_path(JSON_INCLUDE_DIR nlohmann/json.hpp REQUIRED)
find_package(Threads REQUIRED)

add_library(binomial_tree_pricing STATIC core/tree_generator.cpp server/tree_json.cpp)
target_include_directories(binomial_tree_pricing PUBLIC core server)
target_include_directories(binomial_tree_pricing SYSTEM PUBLIC ${JSON_INCLUDE_DIR})
target_compile_definitions(binomial_tree_pricing PUBLIC FRONTEND_DIRECTORY_PATH="${CMAKE_SOURCE_DIR}/frontend/dist")
if(NOT MSVC)
    target_compile_options(binomial_tree_pricing PUBLIC -Wall -Wextra -Wpedantic)
endif()

add_executable(binomial_tree server/main.cpp server/tree_server.cpp)
target_include_directories(binomial_tree SYSTEM PRIVATE ${HTTPLIB_INCLUDE_DIR})
target_link_libraries(binomial_tree PRIVATE binomial_tree_pricing Threads::Threads)
if(WIN32)
    # cpp-httplib needs the Windows 10 APIs and Winsock
    target_compile_definitions(binomial_tree PRIVATE _WIN32_WINNT=0x0A00)
    target_link_libraries(binomial_tree PRIVATE ws2_32)
endif()

enable_testing()
add_executable(binomial_tree_tests tests/main.cpp tests/test_report.cpp tests/test_market.cpp
               tests/put_call_parity_test.cpp tests/american_at_least_european_test.cpp
               tests/american_call_equals_european_call_test.cpp tests/input_validation_test.cpp)
target_link_libraries(binomial_tree_tests PRIVATE binomial_tree_pricing)
add_test(NAME binomial_tree_tests COMMAND binomial_tree_tests)
