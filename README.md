# AI Learning Platform Capstone

Production-ready full-stack learning platform implementing the capstone assessment requirements with an AI-powered learning assistant.

## Highlights
- Admin / Instructor / Student RBAC at API level
- Course catalog and Mongoose Course/Enrollment schemas
- Unique student + course enrollment index
- Progress tracking and 100% completion detection
- Redis/BullMQ asynchronous PDF certificate worker with exponential retry
- Signed media upload-token endpoint restricted to Instructor/Admin
- React learning dashboard with protected role-aware flows
- Local AI learning assistant and course recommendations using NLP relevance matching; optional `OPENAI_API_KEY` can be added for future provider integration
- JSON structured logging and Prometheus metrics
- Docker Compose for client/server/MongoDB/Redis/worker
- GitHub Actions tests, client build and Docker build validation
- Operational recovery runbook

## Local run
1. `npm --prefix server install`
2. `npm --prefix client install`
3. Terminal A: `npm --prefix server start`
4. Terminal B: `npm --prefix client run dev`
5. Open http://localhost:5173

## Docker
`docker-compose up --build`
Open http://localhost:3000

## Tests
`npm --prefix server test`

## Demo roles
Student, Instructor and Admin login buttons are provided. The server uses MongoDB when available and automatically falls back to demo mode when MongoDB is unavailable.

## Submission
Monorepo is designed for GitHub submission with `.github/workflows/ci.yml`, Docker setup, README and `runbook.md`.
