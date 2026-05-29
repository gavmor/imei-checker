# Tech Stack

## Core Language & Runtime
- **TypeScript**: Provides strong typing and modern features for robust CLI development.
- **Bun**: A fast all-in-one JavaScript runtime, bundler, transpiler, and package manager. Replaces Node.js for significantly faster execution and simpler tooling.

## Libraries & Frameworks
- **Crust** (chenxin-yan/crust): For parsing command-line arguments and managing CLI subcommands and options efficiently.
- **Picocolors** & **@clack/prompts**: For terminal string styling and beautiful, interactive TUI wizard components.
- **Ora**: For elegant terminal spinners (e.g., when waiting for an API response from GSMA/CEIR).
- **Zod**: For robust schema validation of IMEI data and API responses.

## External Interfaces (APIs)
- **CAMARA API / GSMA Open Gateway**: For Device Identifier and potentially IMEI Fraud checks.
- **CheckMEND REST API**: For commercial blocklist and insurance claims checking.

## Testing & Quality Assurance
- **Bun Test**: Built-in test runner for fast unit and integration tests.
- **ESLint & Prettier**: For code linting and formatting.
