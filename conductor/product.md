# Initial Concept
Bun CLI tool for IMEI checking

# Product Vision
The IMEI Checker is a fast, programmatic CLI tool built with Bun that allows users (such as developers, IT administrators, and security researchers) to query, verify, and validate the registration profile of an International Mobile Equipment Identity (IMEI) number. 

# Target Audience
- Software engineers and network administrators needing to automate device verification.
- Re-commerce platforms and recyclers checking device blocklists and warranty statuses.
- Cybersecurity researchers analyzing baseband modems and telecom ecosystems.

# Core Features
1. **Offline IMEI Validation**: Syntactically validate 15-digit and 16-digit (IMEISV) numbers using the Luhn algorithm locally to prevent unnecessary network requests.
2. **GSMA & CEIR Lookups**: Interface with GSMA Open Gateway/CAMARA APIs and national CEIR databases to identify device make/model (TAC allocation) and check global blocklists for stolen or compromised devices.
3. **Commercial Aggregator Support**: Query commercial databases like CheckMEND for comprehensive due diligence reports, including insurance claims and block status.
4. **Batch Processing**: Support for CSV-based batch checking of multiple IMEIs concurrently.
5. **Caching Mechanism**: Implement local caching to prevent redundant network calls and respect API rate limits.
6. **Human-Readable TUI**: Supports a styled, colorized terminal UI mode via the `--human` flag for interactive use, alongside standard JSON output for programmability.
