# Problem Statement

Clinicians and clinic supervisors need a practical way to record, monitor, and manage workload distribution. The number of sessions alone may not accurately reflect the complexity, intensity, and demands of a clinician's work. TherapistFlow aims to help clinicians track their workload, identify potential signs of burnout, and support informed decisions about workload management.

The project is currently in early development, with work focused on the database, backend API, and frontend interface.

**Evidence to Validate:** Partner feedback and workflow observations are needed to evaluate how effectively the system addresses workload management and supports clinicians and supervisors.

# Functional Requirements

## FR1: Access-Controlled Information

Clinicians must be able to view their own workload records without accessing another clinician's private records.

**Acceptance Criteria:** Clinician A can access their own records but is denied access to Clinician B's records.

## FR2: Supervisor Access

Supervisors must be able to view workload records for clinicians assigned to their group.

**Acceptance Criteria:** A supervisor assigned to Group A can view records within Group A but cannot access records from other groups.

## FR3: Database and Session Management

The system must support creating, retrieving, updating, and deleting session records through the backend API.

**Acceptance Criteria:** Valid session records can be saved, retrieved, updated, and deleted. Saved records remain available after refreshing, and invalid input is rejected.

## FR4: Workload Tracking

Clinicians must be able to record workload information for a reporting period.

**Acceptance Criteria:** Valid workload information is stored in the database and can be retrieved for the corresponding reporting period. Invalid values are rejected with a visible error message.

## FR5: Understandable Workload Flags

The system must explain which workload factors contribute to a displayed warning or flag.

**Acceptance Criteria:** An authorized user can identify the workload factors that contributed to a displayed flag.

## Implementation Progress

Development during the fall term has focused on the SQLite database, CRUD operations, FastAPI backend, and React frontend.

Full workload tracking, supervisor dashboards, access-control enforcement, and workload flagging remain requirements that need further implementation or verification. The acceptance criteria describe expected behavior and do not indicate that all requirements have been completed or tested.

# Non-Functional Requirements

## NFR1: Accessibility Across Devices

The application must be usable on both desktop and mobile devices.

**Acceptance Criteria:** Users can complete workload-entry and dashboard workflows at screen widths of 375 px and 1280 px without horizontal scrolling.

## NFR2: Security and Privacy

Sensitive workload information must be protected through authentication and server-side authorization.

**Acceptance Criteria:** Unauthorized users are denied access to protected records, including when attempting to access them directly through the API.

## NFR3: Performance

The application must provide information without unnecessary delays.

**Acceptance Criteria:** The dashboard loads within three seconds under agreed testing conditions.

## NFR4: Data Reliability

The system must reliably store and retrieve saved records.

**Acceptance Criteria:** Saved records remain available after refreshing the application or restarting the backend with the same database.

## NFR5: Maintainability

The codebase must be organized and documented so developers can understand, maintain, and extend the application.

**Acceptance Criteria:** A developer can follow the README instructions to set up and run the application from a clean clone of the repository.

# Constraints

## Course Requirements

The project must meet Oregon State University's capstone deliverable, review, and handoff expectations.

## Project Timeline

Development and delivery must fit within the academic capstone schedule and its required checkpoints.

## Privacy and Data Access

Access to sensitive clinician and patient information is subject to applicable privacy requirements and partner approval. Development and testing should use sample or synthetic data unless appropriate permission has been obtained.

## Partner Availability

Validation of workload factors, success metrics, and user workflows depends on the availability and feedback of the project partner and intended users.

## Technical Decisions

React, FastAPI, and SQLite are technology choices made by the development team rather than externally imposed constraints. These decisions should be documented in the technical design document.

# Success Metrics

These are proposed pilot targets to confirm with the partner before collecting data. A metric is met only if its stated target is reached using its stated collection method.

1. **Supervisor Recognition:** At least 80% of participating supervisors identify the highest-workload clinician in a seeded scenario within 60 seconds, without hints.

   **Collection Method:** Timed, moderated usability tasks. Record participants and the scenario used.

2. **Workload Entry:** At least 80% of participating clinicians can update one reporting period's factor values in five minutes or less, without facilitator intervention.

   **Collection Method:** Timed usability tasks using a fixed scenario with agreed fields.

3. **Comparison Effort:** The median time for supervisors to identify clinicians needing workload review is at least 30% lower with TherapistFlow than with their current workflow.

   **Collection Method:** Have the same participants complete comparable tasks using both methods. Document the baseline and task order.

If real-world piloting and testing are unavailable, the success metrics will be reviewed and adjusted with guidance from the project partner.

# Non-Goals

The following are proposed boundaries for the current project scope:

- Replacing existing electronic health record systems.
- Providing medical diagnoses or clinical treatment recommendations.
- Making automatic staffing decisions without supervisor involvement.
- Replacing professional judgment when evaluating clinician workload or burnout.
- Storing unnecessary patient medical information.

# Open Questions

- Which workload factors should be included in the final workload calculation?
- What thresholds should trigger workload warnings or flags?
- How frequently should clinicians update their workload information?
- What information should supervisors be permitted to access?
- What data retention and privacy requirements must the application follow?
- What database and hosting configuration will be appropriate for the final deployment?
- How will the team validate the proposed success metrics with clinicians and supervisors?

These questions will be reviewed with the project partner as development continues.

# References

- [OSU Capstone Requirements Guide](https://capstone.alexulbrich.com/guides/requirements/)
- [OSU Capstone Repo Checkpoints](https://capstone.alexulbrich.com/assignments/repo-checkpoints/)
