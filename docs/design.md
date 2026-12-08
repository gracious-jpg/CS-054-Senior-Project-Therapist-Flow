
# Design

## Overview

TherapistFlow helps therapists and supervisors spot when a clinician's workload is becoming difficult to manage. Therapists can view their schedules, complete daily check-ins, and see how their workload is classified as safe, warning, or danger. Supervisors will be able to use a dashboard to identify who may need support or a scheduling adjustment. These categories describe workload, not a therapist's health or ability to practice.

The current prototype includes a dashboard, session logging interface, wellbeing tracker, calendar, alert settings, and self-assessment interface. The dashboard currently displays sample data while we continue integrating the frontend and backend.

During Sprint 4, we also developed a therapist survey webpage and an AI action plan advisor using the Qwen model. Integration of these features into the main application is still in progress.

## Architecture

![C4 context diagram](./diagrams/context.png)

- Web app (React, TypeScript, Vite): Provides the user interface for scheduling, surveys, workload analysis, and action plans.
- API (FastAPI): Handles requests from the frontend and communicates with the database.
- SQLite 3: Stores application data, including therapist sessions. Additional data will be supported as development continues.
- AI (Qwen): Generates suggested action plans and encouragement based on therapist survey responses.

The frontend, backend, and database currently run in a local development environment.

## Interfaces

The React frontend communicates with the FastAPI backend through HTTP requests and exchanges data in JSON. During local development, the frontend runs on localhost:5173 and the backend runs on localhost:8000.

The backend provides an API endpoint that allows the frontend to check its connection. Endpoints for creating and retrieving therapist sessions have also been developed.

The frontend does not connect directly to SQLite. Database operations are handled through the backend.

FastAPI provides interactive API documentation through Swagger UI at localhost:8000/docs, which can be used to test requests and review API responses.

In production, communication between the frontend and backend will use HTTPS.

## Data

SQLite is used as the application's database. Database functionality for creating and retrieving therapist sessions has been developed.

The planned data model includes:

- Therapist and administrator accounts
- Scheduled therapist sessions
- Daily survey responses
- Therapist preferences

Sessions, survey responses, and preferences will be associated with individual therapist accounts as account management and database integration are completed.

The current prototype uses sample data for demonstrating dashboard functionality.

## Deployment

TherapistFlow currently runs locally. The frontend and backend can be started by following the instructions in README.md.

The planned production environment remains:

- Netlify for the React frontend.
- Oracle Cloud VM for the FastAPI backend and SQLite database.

Production deployment has not yet been completed, as the Oracle Cloud VM and production frontend hosting still need to be configured.

Quinton Gonzales is responsible for preparing the production deployment. The proposed completion date is January 15, 2027, pending confirmation with the team.

Once deployed, we will verify that the frontend is accessible outside the development environment and can successfully communicate with the backend. We will also test creating and retrieving therapist sessions to verify that the backend communicates correctly with SQLite.

Once survey persistence is implemented, we will test submitting and retrieving survey responses through the deployed application.

## Testing and Safety Net

GitHub Actions is used for continuous integration. Backend tests and frontend build checks help identify issues before changes are merged.

Changes are tested locally before being introduced into the production environment. Pull requests should be reviewed and pass the required CI checks before being merged into the main branch.

If a change introduces an issue, the team can revert the affected commit through a pull request and return to the previous working version.

A separate hosted staging environment has not yet been configured.

## Open Questions

- How will therapist and administrator accounts be created and managed?
- How will we make sure therapist information and survey responses are kept private and secure?
- Should we continue using the Qwen model or switch to a cloud-based AI model with faster response times?
- How will we complete and test the integration between the React frontend, FastAPI backend, and SQLite database?
- How will we make sure the workload calculations and AI suggestions are accurate and useful?
- How will we securely configure communication between the frontend and backend in production?

## Deferred Decisions

AI integration: We have developed an initial AI action plan advisor using Qwen. However, due to concerns about response times, we will evaluate other cloud-based AI models before deciding which model to use in production.

Notifications: We will decide later whether therapists should receive reminders or alerts about their workload.

Authentication: Account management and access permissions will be finalized as we continue developing the application.

Database scaling: We will use SQLite for now and consider a larger database if the application needs to support more users.

Additional features: We will prioritize scheduling, daily surveys, workload tracking, and integration before adding more advanced features.
