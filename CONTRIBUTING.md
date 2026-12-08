# Contributing Guide

This document explains how our team develops, tests, and reviews changes to TherapistFlow.

## Development Setup

Our project uses Python, FastAPI, SQLite, React, and Vite. To get started, clone the repository and follow the instructions in README.md to install dependencies and run the application locally.

Passwords, API keys, and sensitive information should not be committed to GitHub.

## Local Checks

Before submitting changes, contributors should run the application locally and test the functionality they worked on.

We selected uv and Ruff for Python, and ESLint and Prettier for the frontend.

Proposed commands include:

- `uv run ruff check .`
- `uv run ruff format --check .`
- `uv run pytest`
- `npx eslint .`
- `npx prettier . --check`
- `npm run build`

Backend endpoints can also be tested using Swagger. The automated commands still need to be confirmed against our current repository configuration.

## Branches and Commits

Each team member should create a separate branch for their work. Branch names should describe the feature, fix, or documentation being worked on.

Commit messages should clearly explain what was changed and why. Changes should not be committed directly to main.

## Pull Requests and Reviews

All changes should go through a pull request before being merged into main.

Pull requests should explain what was changed and how it was tested. At least one team member must review the changes, and the quality manager must approve the work before merging.

Any review comments or failed checks should be addressed before merging. The review timeframe and merge method still need to be confirmed by the team.

## Definition of Done

A change is considered complete when:

- It works with our current application.
- The affected functionality has been tested.
- Formatting, linting, and security checks pass.
- Any necessary documentation is updated.
- At least one team member has reviewed the change.
- The quality manager has approved the work.

For checks that are not automated yet, the team must identify an owner, the sprint when the check will be added, and how it will be checked manually until then.

## Where Other Work Lives

Code and technical documentation are maintained in GitHub. Sprint notes, meeting notes, and other planning documents are maintained in our shared team workspace.

Each team member is expected to complete at least one meaningful contribution per sprint. Contributions are recorded in sprint notes under Owned, Reviewed, and Shipped.

The team still needs to confirm the approval process for non-code work.

## Getting Help

Team members can ask questions or communicate blockers through Microsoft Teams or during team meetings. Technical issues can also be reported through GitHub issues.

If an issue cannot be resolved within the team, we can reach out to our teaching assistant. The expected response timeframe still needs to be confirmed.

