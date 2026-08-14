# Operations Runbook — AI Learning Platform

## Services
- client: port 3000
- server: port 4000
- MongoDB: 27017 (internal Docker network)
- Redis: 6379 (internal Docker network)
- worker: BullMQ certificate-generation queue

## Configuration
Copy `.env.example` to `.env` for local non-Docker execution. Never commit secrets. Required production values include `JWT_SECRET`, `MONGO_URI`, `REDIS_URL`, and cloud storage credentials when S3 is enabled.

## Start
`docker-compose up --build`

## Tests
`npm --prefix server install`
`npm --prefix server test`
`npm --prefix client install`
`npm --prefix client run build`

## Queue outage recovery
1. Check Redis container health: `docker compose ps`.
2. Inspect logs: `docker compose logs redis worker`.
3. Restart Redis and worker: `docker compose restart redis worker`.
4. Failed BullMQ jobs use exponential backoff and multiple attempts.
5. Verify queue recovery in worker logs before reopening traffic.

## Database recovery
1. Stop writes if corruption is suspected.
2. Back up MongoDB before migration.
3. Restore the latest known-good backup.
4. Restart server and validate `/api/health`, enrollments and progress tests.

## Scaling
Run multiple server replicas behind a reverse proxy. Keep MongoDB and Redis as managed/high-availability services in production. Workers can be scaled horizontally because BullMQ distributes jobs across workers.

## Media security
Raw media uploads to Express are not accepted. Instructors/admins request short-lived signed upload URLs. Configure S3 credentials and `STORAGE_PROVIDER=s3` in production.
