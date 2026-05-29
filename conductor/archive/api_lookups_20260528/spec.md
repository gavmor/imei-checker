# Specification: GSMA & CEIR API Lookups

## Overview
This feature introduces programmatic capabilities to query, verify, and validate IMEI registration profiles by integrating with GSMA Open Gateway (CAMARA) APIs and CEIR/CheckMEND style blocklist APIs. It allows users to quickly resolve an IMEI's TAC to its device make and model, and determine if the device has been flagged on a global or national blocklist.

## Functional Requirements
1. **API Integration**:
   - Integrate with GSMA Open Gateway / CAMARA API (specifically Device Identifier endpoints) to resolve IMEI to Device Make and Model.
   - Integrate with a CEIR/CheckMEND style API for retrieving blocklist status (Stolen/Compromised/Active).
2. **Information Extraction & Display**:
   - The CLI tool must extract and output the **Device Make**, **Device Model** (from TAC allocation), and **Blocklist status** (e.g., Valid, Blocked, Stolen).
   - The default output format for the lookup results must be **structured JSON** to facilitate piping to other tools or processes.
3. **Authentication & Configuration**:
   - API keys and credentials must be loaded via **environment variables** (e.g., using a `.env` file). No hardcoded keys.

## Non-Functional Requirements
- **Performance**: Implement appropriate timeout and error handling for remote API calls.
- **Security**: Environment variables must not be logged or exposed in the output.

## Acceptance Criteria
- [ ] Given a valid IMEI, running the lookup command successfully returns the device's Make and Model.
- [ ] Given a valid IMEI, running the lookup command successfully returns its current blocklist status.
- [ ] The CLI output is formatted as valid JSON.
- [ ] The tool correctly reads API keys from the `.env` file and uses them to authenticate with the remote endpoints.
- [ ] Clear error messages (in JSON or stderr) are returned if the API keys are missing or if the API rate limit/authentication fails.

## Out of Scope
- Local caching of API responses (can be added in a future track).
- Batch processing of multiple IMEIs concurrently (to be handled separately).
