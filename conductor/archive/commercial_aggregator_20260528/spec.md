# Specification: Commercial Aggregator Support

## Overview
This track introduces support for querying commercial aggregator APIs to retrieve comprehensive due diligence reports for IMEI numbers. The architecture will support multiple aggregators (starting with CheckMEND) and potentially specialized services to provide users with critical information regarding device block status, insurance claims, carrier/cloud locks, and make/model validation.

## Functional Requirements
1. **Aggregator Integration**:
   - Implement an extensible architecture to support multiple commercial aggregators (CheckMEND + others).
   - Define a unified output schema (using Zod) for aggregator reports.
2. **Data Extraction**:
   - Extract and normalize the following specific data points from the API responses (referencing CheckMEND's JSON payload):
     - `make`: The hardware manufacturer (maximum length 50 characters).
     - `model`: The specific hardware model.
     - `blocked`: Active network block status.
     - `blocklist`: Network block/unblock history array of objects.
     - `stolen`: Police or insurance stolen records array of objects.
     - `claimdate`: Timestamp of insurance/loss claim settlement (format: YYYY-MM-DD 00:00:00).
     - `insurer`: Name of the insurance entity.
   - Support extraction of Carrier Lock or iCloud Lock status from secondary aggregators.
3. **Authentication**:
   - API keys and credentials must be loaded via Environment Variables (e.g., `CHECKMEND_API_KEY`).
4. **Error Handling**:
   - If an aggregator API rate limits the request or is temporarily down, the CLI must fail completely and return an appropriate non-zero error code.

## Non-Functional Requirements
- **Performance**: Pre-validate IMEI locally using Luhn algorithm to save network costs and prevent HTTP 400 errors.
- **Maintainability**: New aggregators should be easy to add by implementing a standard interface.
- **Security**: Never log API keys or sensitive credentials. Ensure anti-caching compliance for CheckMEND.

## Acceptance Criteria
- [ ] The CLI can query CheckMEND and secondary aggregators using environment variables for authentication.
- [ ] The CLI output includes `make`, `model`, `blocked`, `blocklist`, `stolen`, `claimdate`, `insurer`, and carrier lock status (if available).
- [ ] The CLI returns a non-zero exit code if the API fails or rate limits.
- [ ] The CLI supports adding additional aggregators behind a unified interface.

## Out of Scope
- Complex fallback mechanisms or routing between different aggregators if one fails (as the strategy is to fail completely).
