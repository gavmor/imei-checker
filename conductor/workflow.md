# Project Workflow

## 1. Git Strategy: Feature Branching
- All new features and bug fixes must be developed in dedicated branches.
- Branch naming convention: `feature/<description>` or `bugfix/<description>`.
- Merging to the main branch is done via Pull Requests (PRs).

## 2. Testing Approach: Test-Driven Development (TDD)
- Tests must be written before the corresponding implementation code.
- Ensure that the tests fail initially, write the minimum code to pass, and then refactor.
- Utilize Bun Test as the primary testing framework.

## 3. Definition of Done (Moderate)
A task or feature is considered "Done" when:
- The implementation code is complete.
- All relevant tests (unit and integration) are passing.
- Basic documentation (code comments, README updates if necessary) is provided.

## 4. Autonomous Execution Protocol
Agents should work autonomously through to the final completion of the track without pausing for phase verification checkpoints.
