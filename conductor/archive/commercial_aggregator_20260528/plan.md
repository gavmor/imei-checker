# Implementation Plan: Commercial Aggregator Support

## Phase 1: Core Architecture & Zod Schemas
- [ ] Task: Define CheckMEND Output Schemas
    - [ ] Write failing tests for Zod schema validation matching CheckMEND's JSON payload.
    - [ ] Implement Zod schema for `make` (String, max length 50 characters).
    - [ ] Implement Zod schema for `model` (String).
    - [ ] Implement Zod schema for `blocked` (Boolean).
    - [ ] Implement Zod schema for `blocklist` (Array of Objects containing block/unblock history).
    - [ ] Implement Zod schema for `stolen` (Array of Objects containing discrete police/insurance records).
    - [ ] Implement Zod schema for `claimdate` (String Date, validated format: YYYY-MM-DD 00:00:00).
    - [ ] Implement Zod schema for `insurer` (String).
    - [ ] Run tests and ensure they pass.

## Phase 2: CheckMEND API Integration
- [ ] Task: Implement CheckMEND API Client and Endpoints
    - [ ] Write failing tests for CheckMEND API authentication.
    - [ ] Write failing tests for querying the `Due Diligence` endpoint.
    - [ ] Write failing tests for querying the `ClaimsCheck` endpoint.
    - [ ] Write failing tests for querying the `Make & Model Extended` resolution endpoint.
    - [ ] Write failing tests for handling `Status Change Alerts` to proactively indicate when device status changes.
    - [ ] Write failing tests for retrieving the human-readable PDF certificate alongside raw JSON data.
    - [ ] Implement `CheckMENDClient` class with these specific endpoints.
    - [ ] Implement logic to include registered Business Units and physical Stores data in requests.
    - [ ] Run tests and ensure they pass.

## Phase 3: Offline Pre-Validation & Anti-Caching
- [ ] Task: Local Validation and Licensing Compliance
    - [ ] Write failing tests to verify the Luhn algorithm runs *before* API calls to prevent HTTP 400 Bad Request errors.
    - [ ] Write failing tests to ensure NO offline caching of CheckMEND database information (complying with stringent API License agreements).
    - [ ] Write failing tests for handling tiered rate limits and 5xx errors.
    - [ ] Implement the local Luhn pre-validation mechanism in the pipeline.
    - [ ] Enforce the anti-caching policy programmatically for all CheckMEND endpoints.
    - [ ] Run tests and ensure they pass.

## Phase 4: CLI UX & Batch Processing
- [ ] Task: CSV Batch Processing for Logistics
    - [ ] Write failing tests for parsing CSV files to support bulk querying scenarios for logistics warehouses (blocks of up to 1,000 checks).
    - [ ] Implement the CSV batch processing command.
    - [ ] Integrate terminal styling and feedback using tools like `Crust` for CLI options, `Chalk` for color-coding, and `Ora` for elegant terminal spinners.
    - [ ] Run tests and ensure they pass.

## Phase 5: Documentation
- [ ] Task: Update Project Documentation
    - [ ] Update README.md with configuration for Business Unit / Store details and CheckMEND API keys.
    - [ ] Document the CLI usage for batch processing CSVs, downloading PDF certificates, and configuring Status Change Alerts.
