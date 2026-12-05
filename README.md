# Binomial Option Pricing Tree

[![CI](https://github.com/mdantschenko/BinomialOptionPricingTree/actions/workflows/ci.yml/badge.svg)](https://github.com/mdantschenko/BinomialOptionPricingTree/actions/workflows/ci.yml)

Pricing of European and American calls and puts in the Cox-Ross-Rubinstein binomial tree.
The calculation runs in C++, the React frontend draws the tree and explains the backward induction step by step.

![Binomial tree of an American put with the explanation of the last step](docs/screenshot.png)

## Math

- Stock price after n periods with j down moves: `S(n, j) = S₀ · u^(n−j) · d^j`
- No arbitrage: `0 < d < 1 + r < u`
- Risk-neutral probability: `p* = (1 + r − d) / (u − d)`
- Payoff: call `f(S) = max(S − K, 0)`, put `f(S) = max(K − S, 0)`
- At maturity: `u_N(S) = f(S)`
- Continuation value: `c_n(S) = 1 / (1 + r) · (p* · u_{n+1}(S·u) + (1 − p*) · u_{n+1}(S·d))`
- European: `v_n(S) = c_n(S)`, American: `u_n(S) = max(f(S), c_n(S))`

## Project structure

```
core/        pricing logic
  datastructures.hpp   BinomialTreeNode, TreeParameters, BinomialTreeResult, OptionType, ExerciseStyle
  tree_generator.*     BinomialTree: prices forwards, option values backwards
server/      HTTP server
  constants.hpp        server settings, input bounds, accepted option types and exercise styles
  tree_json.*          TreeJson: reads the request and writes the result or error (nlohmann/json)
  tree_server.*        TreeServer: serves the frontend and answers POST /api/binomial_tree (cpp-httplib)
  main.cpp             price function, starts the server
tests/       checks of the prices and of the input validation
frontend/    React frontend in TypeScript (.tsx) and CSS, built with Vite
  src/core/            constants, datastructures and one file per function, e.g. load_binomial_tree from the C++ server
  src/components/      tree_view and what the parts of the page share
    parameter_form/    the input fields
    step_navigation/   the step buttons
    tree_diagram/      the drawing of the tree
    step_explanation/  the explanation of the chosen step
```

## Build and run

Requirements: a C++20 compiler, CMake, [cpp-httplib](https://github.com/yhirose/cpp-httplib), [nlohmann/json](https://github.com/nlohmann/json) and Node.js.
On Windows with vcpkg and MinGW-w64 GCC, in PowerShell:

```powershell
C:\vcpkg\vcpkg.exe install cpp-httplib nlohmann-json --triplet x64-mingw-static
cmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE=Release -DCMAKE_CXX_COMPILER=g++ `
  -DCMAKE_PREFIX_PATH=C:/vcpkg/installed/x64-mingw-static
cmake --build build

cd frontend
npm install
npm run build
cd ..

.\build\binomial_tree.exe
```

Then open http://localhost:8080.

To work on the frontend, run `npm run dev` in `frontend` next to the C++ server.
Vite forwards `/api` to the C++ server and serves the page at http://localhost:5173.

## Tests

```sh
ctest --test-dir build --output-on-failure
```

Every test has its own file in `tests/` and checks a property that every correct binomial pricer has:

| File | Checks |
|---|---|
| `put_call_parity_test.cpp` | European calls and puts satisfy `C − P = S₀ − K / (1 + r)^N` |
| `american_at_least_european_test.cpp` | American options are worth at least as much as European ones |
| `american_call_equals_european_call_test.cpp` | an American call without dividends is worth exactly the European call |
| `input_validation_test.cpp` | the server rejects missing values, values outside their bounds, unknown option types and inputs that allow arbitrage |

The CI builds the C++ code with `-Wall -Wextra -Wpedantic`, runs the tests and type-checks and builds the frontend on every push.

## License

MIT, see [LICENSE](LICENSE).
