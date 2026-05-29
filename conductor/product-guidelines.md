# Product Guidelines

## 1. Design & UX Principles
- **Speed and Efficiency**: The tool should execute quickly with minimal latency. Provide immediate feedback and status updates during long-running tasks.
- **Clarity and Precision**: Error messages must be descriptive and actionable. Avoid vague errors; provide specific causes and potential solutions.
- **Progressive Disclosure**: Show minimal output by default (e.g., standard success/failure). Allow users to request more detailed or verbose logs via flags (e.g., `--verbose` or `--debug`).

## 2. Interface Style
- **Standard CLI Conventions**: Adhere strictly to POSIX CLI standards. Use standard short and long flags (e.g., `-h` / `--help`).
- **Color & Formatting**: Use color sparingly but effectively to convey state (e.g., Red for errors, Green for success, Yellow for warnings). Use bolding or underlines for emphasis, never as the only indicator.
- **Machine-Readability**: Ensure the tool can output data in machine-readable formats (e.g., JSON via `--json`) to facilitate piping into other tools.

## 3. Brand & Tone
- **Professional & Direct**: The tone should be technical, professional, and confident. Avoid overly casual language or unnecessary humor.
- **Developer-Centric**: Speak directly to the developer, utilizing accurate and standard technical terminology.
