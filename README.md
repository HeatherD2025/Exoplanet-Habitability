# Exoplanet Real Estate

Full-stack web application for exploring exoplanets and evaluating habitability metrics, built with TypeScript across the frontend and backend.

## Contents

- [Architecture Overview](#architecture-overview)
- [Project Structure](#project-structure)
- [Environment Setup](#environment-setup)
- [Production & Deployment Notes](#production--deployment-notes)
- [API Reference](#api-reference)
- [Security & Isolation Practices](#security--isolation-practices)

## Architecture Overview

The application separates client rendering, API compute, and database persistence while keeping browser traffic under a single origin:

- **Frontend (`https://exoplanet-real-estate.netlify.app`):** React, Vite, and TypeScript client issuing requests to `/api/*`.
- **Proxy Rewrite Layer:** Netlify rewrites `/api/*` requests to the Render backend service, avoiding cross-origin preflight overhead for proxied calls and keeping backend infrastructure details behind the frontend origin.
- **Backend API & Compute (Render):** Node.js and Express server using TypeScript and Prisma ORM to serve data, enforce CORS rules, and run server-side astrophysics calculations (such as habitable zone boundaries and planetary equilibrium temperatures).
- **Database Layer (PostgreSQL):** Runs locally in a Docker container on host port `5433` for development and connects to Supabase PostgreSQL in hosted environments using pooled (`DATABASE_URL`) and direct/session (`DIRECT_URL`) connections.

## Project Structure

```text
exoplanet-real-estate/
├── backend/                # Node.js, Express, TypeScript, Prisma ORM, astrophysics services
│   ├── prisma/             # Prisma schema, migrations, and seed scripts
│   ├── src/                # Express routes, controllers, CORS setup, calculation logic
│   └── .env                # Local backend environment variables (do not commit)
├── frontend/               # React, Vite, and TypeScript user interface
│   ├── src/                # Components, API helpers, TypeScript types
│   └── .env                # Local frontend environment variables (do not commit)
└── README.md
```

## Environment Setup

1. Start Docker PostgreSQL: Ensure your local PostgreSQL container is running and mapped to host port 5433.

2. Install dependencies:

Bash
cd backend && npm install
cd ../frontend && npm install

3. Apply Prisma migrations and seed data:

Bash
cd backend
npx prisma migrate dev
npx prisma db seed

4. Run backend and frontend dev servers:

Bash

# Terminal 1: Backend API

cd backend && npm run dev

# Terminal 2: Frontend UI

cd frontend && npm run dev

## Production & Deployment Notes

Netlify (https://exoplanet-real-estate.netlify.app): Hosts the built React/Vite frontend and routes /api/_ requests via proxy rewrites to the Render backend. Verify any VITE\__ variables in Netlify site settings match client expectations.

Render (Backend Web Service): Set DATABASE_URL and DIRECT_URL to your Supabase connection strings, and set NODE_ENV to production so Express CORS checks enforce allowedOrigins when a browser includes an Origin header.

Database Pooling vs. Migrations: Use pooled connection strings for runtime traffic (DATABASE_URL) and direct or session-mode connection strings (DIRECT_URL) when running schema migrations or commands that require session state.

## API Reference

Base Path: /api (http://localhost:5000/api locally; https://exoplanet-real-estate.netlify.app/api via Netlify rewrite in production)

Content Type: application/json

GET /api/health
Checks API status and database connectivity.

200 OK:

JSON
{
"status": "ok",
"database": "connected"
}
GET /api/exoplanets
Returns exoplanet records and calculated habitability metrics.

Query Parameters:

habitableOnly (boolean, optional): Filter to exoplanets inside the habitable zone.

limit (number, optional): Limit the number of returned records.

200 OK:

JSON
{
"data": [
{
"id": "kepler-442b",
"name": "Kepler-442b",
"hostStar": "Kepler-442",
"equilibriumTempK": 233,
"habitableZone": {
"innerBoundaryAU": 0.362,
"outerBoundaryAU": 0.718,
"isWithinZone": true
}
}
]
}
GET /api/exoplanets/:id
Returns details and habitability calculations for a single exoplanet.

Path Parameters: id (string, required)

Responses: 200 OK with the exoplanet object, or 404 Not Found if no matching record exists.

POST /api/habitability/calculate
Calculates habitable zone boundaries and equilibrium temperature from stellar and orbital inputs.

Request Body:

JSON
{
"stellarLuminositySolar": 0.85,
"orbitalDistanceAU": 0.92,
"planetaryAlbedo": 0.3
}
Responses: 200 OK with calculated habitability metrics, or 400 Bad Request on invalid input.

## Security & Isolation Practices

Environment & Container Isolation: Running PostgreSQL in a local Docker container isolates local database state from the host OS, while hosted environments keep credentials in managed environment variables rather than source code.

End-to-End TypeScript & Prisma: Strong typing across database models, Express routes, and React components catches data-shape issues early and supports consistent input handling.

Origin & Credential Controls: Express CORS validates browser Origin headers against allowedOrigins when NODE_ENV=production and supports credentials: true where needed.

Credential Hygiene: Never prefix secret keys with VITE* (since VITE*\* variables are exposed in client builds), keep .env files in .gitignore, and rotate any database credentials that were ever shared or committed outside a private environment.
