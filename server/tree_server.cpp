#include "tree_server.hpp"
#include <iostream>
#include "constants.hpp"

TreeServer::TreeServer(httplib::Server& http_server, const TreeJson& json,
                       std::function<BinomialTreeResult(const TreeParameters&)> price)
    : http_server(http_server),
      json(json),
      price(std::move(price)) {}

void TreeServer::run() {
    httplib::Headers always_serve_latest_frontend = {{CACHE_CONTROL_HEADER, REVALIDATE_EVERY_TIME}};
    http_server.set_mount_point(FRONTEND_PATH, FRONTEND_DIRECTORY, always_serve_latest_frontend);
    http_server.Post(PRICING_PATH, [this](const httplib::Request& request, httplib::Response& response) {
        answer_pricing_request(request, response);
    });
    std::cout << "Binomial tree running on http://" << SERVER_HOST << ":" << SERVER_PORT << std::endl;
    http_server.listen(SERVER_HOST, SERVER_PORT);
}

void TreeServer::answer_pricing_request(const httplib::Request& request, httplib::Response& response) const {
    try {
        BinomialTreeResult result = price(json.read_parameters(request.body));
        response.set_content(json.write_result(result), JSON_CONTENT_TYPE);
    } catch (const std::exception& error) {
        response.status = httplib::StatusCode::BadRequest_400;
        response.set_content(json.write_error(error), JSON_CONTENT_TYPE);
    }
}
