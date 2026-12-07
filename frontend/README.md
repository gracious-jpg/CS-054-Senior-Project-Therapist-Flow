
# TherapistFlow

TherapistFlow is a web application designed to help therapists manage their workload and monitor their well-being. The application aims to reduce therapist burnout through workload tracking, surveys, and personalized recommendations.

## Technology Stack

- Frontend: React, TypeScript, Vite
- Backend: Python, FastAPI
- Database: SQLite
- Version Control: GitHub
- Continuous Integration: GitHub Actions

## Prerequisites

Before running the application, make sure the following are installed:

- Python 3.12
- Node.js and npm
- Git

## Getting Started

Clone the repository:

```bash
git clone https://github.com/gracious-jpg/CS-054-Senior-Project-Therapist-Flow.git
cd CS-054-Senior-Project-Therapist-Flow
```

### Running the Backend

From the root directory, install the Python dependencies:

```bash
python -m pip install -r requirements.txt
```

Start the backend:

```bash
python -m uvicorn app.main:app --reload
```

The backend will be available at:

http://localhost:8000

The API documentation can be accessed at:

http://localhost:8000/docs

### Running the Frontend

Open a separate terminal from the root directory:

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at:

http://localhost:5173

Both the frontend and backend must be running at the same time.

For macOS users, use `python3` instead of `python` if necessary.

## Testing

To run the backend tests, use the following command from the root directory:

```bash
python -m pytest
```

To verify that the frontend builds successfully:

```bash
cd frontend
npm run build
```

## Deployment

TherapistFlow currently runs in a local development environment. Production deployment has not yet been completed.

The planned production environment consists of:

- Netlify for the frontend
- Oracle Cloud for the backend and SQLite database

## Rollback Plan

Changes should be tested locally before merging into the main branch. If a merged change causes issues, the affected commit can be reverted through a pull request to restore the previous working version.

## Documentation

- [Requirements](docs/requirements.md)
- [Technical Design](docs/design.md)
- [Risk Register](docs/risks.md)
- [Contribution Guidelines](CONTRIBUTING.md)
- [AI Context](AGENTS.md)

## Team 54

- Quinton Gonzales
- Lea Hajj
- Tzu Chu Jih
- Gracious Cunningham

Oregon State University Senior Capstone Project
