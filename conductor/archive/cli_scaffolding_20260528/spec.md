# Specification: Setup CLI Scaffolding and Argument Parsing

## Overview
This track focuses on setting up the foundational CLI structure using the `chenxin-yan/crust` framework. It establishes the entry point for the application, defines the primary `validate` subcommand, and configures standardized argument parsing and error handling mechanisms.

## Functional Requirements
- **CLI Framework Setup**: Integrate `crust` to handle command-line arguments and subcommands.
- **Commands**:
  - Implement a `validate` subcommand for offline IMEI validation.
- **Input Parameters**:
  - The `validate` command must accept the IMEI number strictly via a flag: `--imei <value>`.
- **Default Behavior**:
  - If the CLI is invoked without any arguments or commands, it must display the help menu.
- **Error Handling**:
  - Any validation or argument parsing errors must exit the process with code `1`.
  - Error output must be formatted as a JSON object (e.g., `{"error": "Missing --imei flag"}`).

## Acceptance Criteria
- Running `bun run index.ts` without arguments displays the `crust` generated help menu.
- Running `bun run index.ts validate --imei 123456789012345` executes the command successfully.
- Running the `validate` command with missing or invalid flags prints a JSON-formatted error and exits with code `1`.

## Out of Scope
- Implementation of the actual Luhn algorithm for IMEI validation (this will be a separate track).
- Integration with external APIs (GSMA/CEIR).
