# Specification: Human-Readable TUI Output (`-h` / `--human` flag)

## Overview
Currently, the CLI tool outputs raw JSON. This track introduces a global `-h` / `--human` flag that renders the tool's JSON output in a beautiful, colorized, human-readable format.

## Functional Requirements
- **Global Flag**: Implement `-h` / `--human` as a global flag at the root Crust app level (inheritable by subcommands).
- **Output Interception**: The CLI should capture the command's JSON output (or its internal result state) and route it through a formatting middleware if `--human` is passed.
- **Beautiful Output**: Use `clack` and basic coloring libraries to render the final result.
- **Styling Elements**: 
  - Color-coded status indicators (e.g., green for Valid, red for Invalid).
  - Formatted layout boxes for property display.
  - Icons or emojis (e.g., ✅, ❌).

## Acceptance Criteria
- Running `validate --imei <val>` without the flag outputs standard JSON.
- Running `validate --imei <val> --human` outputs a beautiful, styled console UI instead of JSON.
- The `--human` flag is available and correctly documented globally.
