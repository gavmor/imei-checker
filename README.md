# IMEI Checker

A fast, programmatic CLI tool built with Bun that allows users (developers, IT administrators, security researchers) to query, verify, and validate the registration profile of an International Mobile Equipment Identity (IMEI) number.

## Installation

```bash
bun install
```

## Usage

You can run the CLI using `bun run start` or directly using `bun run index.ts`.

### Commands

#### `validate`
Performs an offline Luhn algorithm check to syntactically validate 15-digit and 16-digit (IMEISV) numbers without making any network requests. It automatically sanitizes non-numeric characters from the input. It can also compute the check digit if exactly 14 digits are provided.

```bash
# Validate a 15-digit IMEI
bun run start validate --imei 356606110903337

# Validate a 16-digit IMEISV
bun run start validate --imei 3566061109033370

# Compute the check digit for a 14-digit input
bun run start validate --imei 35660611090333
```

**Output format:**
The tool outputs a structured JSON response indicating validity and type.
```json
{"valid":true,"imei":"356606110903337","type":"IMEI"}
```

## Testing

To run the test suite:
```bash
bun test
```
