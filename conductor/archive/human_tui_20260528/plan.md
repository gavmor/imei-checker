# Implementation Plan: Human-Readable TUI Output (`-h` / `--human` flag)

## Phase 1: Middleware & Global Flag Setup
- [ ] Task: Scaffold Global Flag
    - [ ] Write Tests: Create a test to assert that `--human` intercepts output and changes the format (or at least doesn't output raw JSON).
    - [ ] Implement: Update `index.ts` to add `--human` as an inherited flag.
- [ ] Task: Conductor - User Manual Verification 'Phase 1: Middleware & Global Flag Setup' (Protocol in workflow.md)

## Phase 2: TUI Formatting Implementation
- [ ] Task: Implement TUI formatter
    - [ ] Write Tests: Add tests for the formatting logic string generation.
    - [ ] Implement: Create a utility that uses styled strings (via `chalk` or `@clack/prompts` tools) to print colorized boxes and icons based on the command result, and hook it up in `index.ts` so that it intercepts the JSON printing if `--human` is true.
- [ ] Task: Conductor - User Manual Verification 'Phase 2: TUI Formatting Implementation' (Protocol in workflow.md)
