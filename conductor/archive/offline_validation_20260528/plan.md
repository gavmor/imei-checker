# Implementation Plan: Offline IMEI Validation (Luhn algorithm)

## Phase 1: Luhn Algorithm Implementation
- [ ] Task: Create validation utility
    - [ ] Write Tests: Create `luhn.test.ts` to assert correct validation of 15/16 digit IMEIs, 14-digit check digit computation, and input sanitization.
    - [ ] Implement: Write the Luhn algorithm and sanitization logic in `src/utils/luhn.ts`.
- [ ] Task: Conductor - User Manual Verification 'Phase 1: Luhn Algorithm Implementation' (Protocol in workflow.md)

## Phase 2: CLI Integration
- [ ] Task: Update `validate` command
    - [ ] Write Tests: Update `validate.test.ts` to assert correct JSON output structure (`valid`, `imei`, `type`).
    - [ ] Implement: Update the `validateCmd` in `index.ts` to use `luhn.ts` and output the JSON response.
- [ ] Task: Conductor - User Manual Verification 'Phase 2: CLI Integration' (Protocol in workflow.md)
