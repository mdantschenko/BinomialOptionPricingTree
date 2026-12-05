#pragma once

#include <functional>
#include <httplib.h>
#include "tree_json.hpp"

class TreeServer {
    public:
        TreeServer(httplib::Server& http_server, const TreeJson& json,
                   std::function<BinomialTreeResult(const TreeParameters&)> price);

        void run();

    private:
        httplib::Server& http_server;
        TreeJson json;
        std::function<BinomialTreeResult(const TreeParameters&)> price;

        void answer_pricing_request(const httplib::Request& request, httplib::Response& response) const;
};
