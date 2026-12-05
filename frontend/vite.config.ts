// in development mode Vite forwards the API calls to the C++ server
export default {
    server: {
        proxy: { "/api": "http://localhost:8080" },
    },
};
