# Student Management System

A three-tier containerized web application built using
React, Node.js, Express, PostgreSQL, Docker and Docker Compose.

## Architecture

The application consists of three independent tiers:

1. Frontend - React and Nginx
2. Backend - Node.js and Express
3. Database - PostgreSQL using Neon

## Technologies

- React
- Vite
- Node.js
- Express.js
- PostgreSQL
- Neon
- Docker
- Docker Compose
- Nginx

## Features

- Add student records
- View student records
- Update student records
- Delete student records
- REST API integration
- PostgreSQL database integration

## Docker Features

- Separate Dockerfiles
- Multi-stage frontend build
- Custom bridge networking
- Docker Compose orchestration
- Environment-based configuration
- Health checks
- Restart policies
- Persistent named volumes for local PostgreSQL

## Run the application

1. Clone the repository.
2. Create a .env file.
3. Configure DATABASE_URL.
4. Build Docker images.

docker compose build

5. Start the application.

docker compose up -d

6. Open the application.

http://localhost:8080

## Verify containers

docker compose ps

## View logs

docker compose logs -f

## Stop containers

docker compose down

## Local PostgreSQL

For local database testing:

docker compose --profile localdb \
--env-file .env.local up -d --build

## Networking

Frontend and backend communicate through
the custom Docker bridge network.

Nginx forwards API requests to the backend
using Docker service-name DNS resolution.

## Storage

Neon manages cloud database persistence.

An optional local PostgreSQL service uses
a named Docker volume.

## API Endpoints

GET /api/students
GET /api/students/:id
POST /api/students
PUT /api/students/:id
DELETE /api/students/:id

## Learning Outcomes

- Containerization of frontend and backend
- Docker image creation
- Docker networking


![Uploading image.png…]()

- Docker volumes
- Docker Compose
- Database connectivity
- Container health monitoring
- Application troubleshooting
