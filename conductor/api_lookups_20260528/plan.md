# Implementation Plan: GSMA & CEIR API Lookups

## Phase 1: Environment and Configuration Setup
- [ ] Task: Set up Environment Variables loading
    - [ ] Write tests for loading API keys from `.env`
    - [ ] Implement configuration module to safely load and validate environment variables
- [ ] Task: Conductor - User Manual Verification 'Phase 1: Environment and Configuration Setup' (Protocol in workflow.md)

## Phase 2: API Client Implementation
- [ ] Task: Implement GSMA Open Gateway (CAMARA) Client
    - [ ] Write tests for GSMA API client (mocking responses for Device Make and Model)
    - [ ] Implement the GSMA API client to fetch and parse Device Make and Model
- [ ] Task: Implement CEIR/CheckMEND API Client
    - [ ] Write tests for CEIR API client (mocking responses for blocklist status)
    - [ ] Implement the CEIR API client to fetch and parse blocklist status
- [ ] Task: Conductor - User Manual Verification 'Phase 2: API Client Implementation' (Protocol in workflow.md)

## Phase 3: Integration and CLI Output
- [ ] Task: Integrate API Clients into Main Logic
    - [ ] Write integration tests verifying both API clients are called and aggregated correctly
    - [ ] Update CLI logic to execute the APIs for a given IMEI and handle errors
- [ ] Task: Format Output as JSON
    - [ ] Write tests to ensure the CLI output format strictly adheres to JSON
    - [ ] Implement JSON formatting for the aggregated results (Make, Model, Blocklist Status)
- [ ] Task: Conductor - User Manual Verification 'Phase 3: Integration and CLI Output' (Protocol in workflow.md)
