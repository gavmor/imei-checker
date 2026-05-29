# Specification: Offline IMEI Validation (Luhn algorithm)

## Overview
This track implements the core offline validation logic using the Luhn algorithm. The CLI will be able to verify if a given IMEI is syntactically valid locally, without making any network requests. It also provides utility functions to compute check digits.

## Functional Requirements
- **Input Sanitization**: Automatically strip any non-numeric characters (e.g., spaces, hyphens) from the input before validation.
- **Validation**: Implement the Luhn algorithm to validate the checksum. Allow any length as long as it passes the Luhn check.
- **Check Digit Computation**: If exactly 14 digits are provided, automatically compute and return the 15th check digit.
- **JSON Output**: Output a detailed JSON response indicating validity and type (e.g., `{"valid": true, "imei": "123...", "type": "IMEI" | "IMEISV" | "UNKNOWN"}`).

## Acceptance Criteria
- Running `validate --imei <valid_imei>` returns `{"valid": true, "imei": "<valid_imei>", "type": "IMEI"}`.
- Running `validate --imei <14_digits>` computes the 15th digit and returns `{"valid": true, "imei": "<15_digits>", "type": "IMEI"}`.
- Inputs with spaces/hyphens (e.g., `12-34-56`) are successfully sanitized and validated.

## Out of Scope
- External API lookups (GSMA/CEIR).
