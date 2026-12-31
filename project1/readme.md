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
# Top 5 Docker Mistakes and Lessons Learned

## Project: Three-Tier Application Deployment on AWS EC2

During the deployment of a frontend and backend application using Docker on an AWS EC2 instance, I encountered several practical issues involving image management, port mapping, container lifecycle, Docker networking, and Nginx reverse proxy configuration.

This document records the five major mistakes, their root causes, troubleshooting steps, and the lessons learned.

---

## 1. Incorrect Docker Image Tag

### Error

```bash
Unable to find image 'frontend:v2' locally
docker: pull access denied for frontend
```

### Root Cause

I attempted to run `frontend:v2`, but that image tag had not been built locally.

Docker searched Docker Hub for the image because it could not find it locally.

### Solution

First, list the available images:

```bash
docker images
```

Use the existing image:

```bash
docker run -d --name frontend -p 8081:80 frontend:v1
```

Alternatively, build the required version:

```bash
docker build -t frontend:v2 .
```

### Learning

- Docker image names and tags must match exactly.
- `docker build` creates an image.
- `docker run` creates a container from an image.
- Docker attempts to pull an image when it cannot find the requested image locally.

**Key takeaway:** Always verify image names and tags before running containers.

---

## 2. Host Port Allocation Conflict

### Error

```bash
Bind for 0.0.0.0:8080 failed:
port is already allocated
```

### Root Cause

The backend container was already using host port `8080`.

Backend mapping:

```bash
-p 8080:5000
```

I attempted to use the same host port for the frontend:

```bash
-p 8080:80
```

Two containers cannot simultaneously bind the same host IP address, port, and protocol.

### Solution

Use a different host port for the frontend:

```bash
docker run -d \
  --name frontend \
  -p 8081:80 \
  frontend:v1
```

### Port Mapping

| Container | Host Port | Container Port |
|---|---:|---:|
| Backend | 8080 | 5000 |
| Frontend | 8081 | 80 |

### Learning

- Host ports must not conflict.
- Container ports can be identical across different containers.
- Host port and container port serve different purposes.
- Port mapping connects external traffic to a container service.

**Key takeaway:** Understand port mapping before deploying multiple containers on one EC2 instance.

---

## 3. Container Name Conflict

### Error

```bash
Conflict. The container name "/frontend" is already in use
```

### Root Cause

The previous frontend container was created but failed to start because of the port allocation conflict.

Docker retained the container in the `Created` state.

Creating another container with the same name caused a conflict.

### Solution

List all containers:

```bash
docker ps -a
```

Remove the failed container:

```bash
docker rm frontend
```

Create a new container:

```bash
docker run -d \
  --name frontend \
  -p 8081:80 \
  frontend:v1
```

### Learning

Understand the difference between:

| Command | Purpose |
|---|---|
| `docker stop` | Stops a running container |
| `docker rm` | Removes a stopped container |
| `docker rm -f` | Forcefully removes a container |
| `docker ps` | Lists running containers |
| `docker ps -a` | Lists all containers |

**Key takeaway:** Docker containers remain in the system even after failed startup attempts. Always inspect container states before creating replacements.

---

## 4. Frontend Container Not Connected to Docker Network

### Problem

The backend container appeared in the `student-network` inspection output, but the frontend container was missing.

### Root Cause

The frontend was initially started without specifying the Docker network.

The backend was connected to:

```bash
student-network
```

But the frontend was not connected to the same network.

Therefore, the containers could not use Docker's internal DNS to discover each other through container names.

### Initial Network Creation

```bash
docker network create student-network
```

### Incorrect Startup Approach

```bash
docker run -d \
  --name frontend \
  -p 8081:80 \
  frontend:v1
```

### Correct Approach

```bash
docker run -d \
  --name frontend \
  --network student-network \
  -p 8081:80 \
  frontend:v1
```

For an already running container, network attachment can also be performed using:

```bash
docker network connect student-network frontend
```

### Verification

```bash
docker network inspect student-network
```

Both frontend and backend should appear under the `Containers` section.

### Learning

- Docker bridge networks enable container-to-container communication.
- User-defined bridge networks provide automatic DNS resolution.
- Containers on the same network can communicate using container names.
- Network attachment should be configured before starting dependent applications.

**Key takeaway:** Attach application containers to the correct Docker network before starting services that depend on container DNS.

---

## 5. Nginx Upstream Host Resolution Failure

### Error

```bash
nginx: [emerg] host not found in upstream "backend"
```

### Root Cause

My Nginx configuration contained:

```nginx
proxy_pass http://backend:5000/api/;
```

Nginx attempted to resolve the hostname `backend` during startup.

However, the frontend container was not initially connected to `student-network`.

Docker DNS could not resolve the backend container name from the frontend container.

Consequently, Nginx failed to start.

### Solution

Recreate the frontend container with the correct network:

```bash
docker rm -f frontend
```

```bash
docker run -d \
  --name frontend \
  --network student-network \
  -p 8081:80 \
  frontend:v2
```

### Nginx Configuration

```nginx
server {
    listen 80;
    server_name localhost;

    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api/ {
        proxy_pass http://backend:5000/api/;

        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### Verification

Check frontend logs:

```bash
docker logs frontend
```

Test backend DNS resolution from the frontend:

```bash
docker exec -it frontend sh
```

```bash
getent hosts backend
```

Test backend connectivity:

```bash
wget -qO- http://backend:5000
```

### Learning

- Nginx acts as a reverse proxy.
- Docker provides internal DNS for user-defined bridge networks.
- `backend:5000` refers to the backend container and its internal listening port.
- `localhost` inside a container refers to that same container, not another container.
- Network connectivity must be established before Nginx starts when its upstream hostname must resolve at startup.

**Key takeaway:** Correct Docker networking is essential for reverse proxy communication between frontend and backend services.

---

# Overall Lessons Learned

| Area | Important Learning |
|---|---|
| Image Management | Image names and tags must match |
| Port Mapping | Host ports must not conflict |
| Container Lifecycle | Understand container states and removal |
| Docker Networking | Use user-defined bridge networks |
| Container DNS | Communicate using container names |
| Nginx | Configure reverse proxy correctly |
| Troubleshooting | Read logs and inspect container/network state |

## Troubleshooting Commands Reference

```bash
# Images
docker images

# Containers
docker ps
docker ps -a

# Container logs
docker logs frontend
docker logs backend

# Container inspection
docker inspect frontend

# Docker networks
docker network ls
docker network inspect student-network

# Connect container to network
docker network connect student-network frontend

# Enter container
docker exec -it frontend sh

# Container port mapping
docker port frontend

# Remove failed container
docker rm frontend

# Build frontend image
docker build -t frontend:v2 .

# Run frontend on custom network
docker run -d \
  --name frontend \
  --network student-network \
  -p 8081:80 \
  frontend:v2
```

---

## Final Reflection

This deployment helped me understand that running containers successfully requires more than writing Dockerfiles and executing `docker run`.

I learned how to troubleshoot real deployment issues involving image tags, port conflicts, container lifecycle management, bridge networking, Docker DNS, and Nginx reverse proxy configuration.

Instead of immediately recreating containers or changing configurations, I learned to investigate errors using:

- `docker ps -a`
- `docker logs`
- `docker inspect`
- `docker network inspect`

**My biggest takeaway:** Effective DevOps engineering is not just about deploying applications. It is about understanding failures, identifying root causes, and implementing reliable solutions.

**Next Learning Objective:** Docker Compose – Managing frontend, backend, and database services using a single YAML configuration.
- Docker volumes
- Docker Compose
- Database connectivity
- Container health monitoring
- Application troubleshooting
