#pragma once

#include <string>

const std::string SERVER_HOST = "localhost";
const int SERVER_PORT = 8080;
const std::string FRONTEND_PATH = "/";
const std::string FRONTEND_DIRECTORY = FRONTEND_DIRECTORY_PATH;   // set by CMake
const std::string PRICING_PATH = "/api/binomial_tree";
const std::string JSON_CONTENT_TYPE = "application/json";
const std::string CACHE_CONTROL_HEADER = "Cache-Control";
const std::string REVALIDATE_EVERY_TIME = "no-cache";
const std::string CALL = "call";
const std::string PUT = "put";
const std::string AMERICAN = "american";
const std::string EUROPEAN = "european";
const int MAX_TIME_HORIZON = 8;
const double MIN_PRICE = 0.01;
const double MAX_PRICE = 1000;
const double MAX_FACTOR = 10;
const double MAX_YIELD = 1;
