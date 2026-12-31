
# Docker Compose – Complete Guide (Basic to Advanced)

## 1. Introduction to Docker Compose

Docker Compose is a tool used to define, configure, and manage multi-container Docker applications using a YAML configuration file.

In real-world applications, multiple services work together.

For example:

- Frontend – Nginx or React
- Backend – Python, Java, Node.js
- Database – PostgreSQL or MySQL
- Cache – Redis
- Message Broker – RabbitMQ

Managing each container separately requires multiple Docker commands.

Docker Compose allows us to define all these services in one YAML file.

### Example Application

```text
                  USER
                    |
                    v
                FRONTEND
                 (Nginx)
                    |
                    v
                 BACKEND
                 (Flask)
                    |
                    v
                DATABASE
               (PostgreSQL)
```

Docker Compose manages the configuration and lifecycle of these services.

---

## 2. Docker vs Docker Compose

| Docker | Docker Compose |
|---|---|
| Container platform | Multi-container application management tool |
| Manages individual containers | Manages application services together |
| Uses Docker commands | Uses YAML configuration |
| Can create networks manually | Can define networks in YAML |
| Can create volumes manually | Can define volumes in YAML |
| Useful for individual container operations | Useful for multi-service applications |

Important:

Docker Compose does not replace Docker Engine. It uses Docker Engine to build images and create, start, and manage containers.

---

## 3. Docker Compose Architecture

```text
                DEVELOPER
                    |
                    v
              DOCKER CLI
                    |
                    v
             DOCKER COMPOSE
                    |
                    v
               compose.yaml
                    |
        ---------------------------
        |            |            |
        v            v            v
     FRONTEND     BACKEND      DATABASE
     Container    Container    Container
        |            |            |
        ---------------------------
                    |
              DOCKER ENGINE
                    |
        ---------------------------
        |                         |
     NETWORKS                  VOLUMES
```

Docker Compose reads the YAML file and sends the required operations to Docker Engine.

---

# PART 1: YAML FUNDAMENTALS

## 4. Understanding YAML Syntax

YAML is a human-readable data serialization format.

Docker Compose uses YAML to describe application configuration.

### 4.1 Key-value pairs

```yaml
application: devops-project
environment: development
```

Here:

- application is the key.
- devops-project is its value.
- environment is another key.

### 4.2 Indentation

YAML uses indentation to represent hierarchy.

Correct:

```yaml
services:
  backend:
    image: python:3.13-slim
```

Incorrect:

```yaml
services:
backend:
image: python:3.13-slim
```

Always use consistent spaces. Two spaces per indentation level is a common convention.

Do not use tabs.

### 4.3 Lists

A hyphen represents an item in a list.

```yaml
ports:
  - "8080:80"
  - "8443:443"
```

### 4.4 Nested configuration

```yaml
services:
  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
```

Here:

- services contains backend.
- backend contains build.
- build contains context and dockerfile.

### 4.5 Comments

```yaml
services:

  # Frontend application
  frontend:
    image: nginx:alpine
```

Use `#` for comments.

### 4.6 Environment variables

```yaml
environment:
  APP_ENV: production
  PORT: "5000"
```

### 4.7 Boolean values

```yaml
restart: unless-stopped
privileged: false
init: true
```

---

# PART 2: DOCKER COMPOSE YAML INSTRUCTIONS

## 5. Application and Service Instructions

### 5.1 name

Defines the Compose project name.

```yaml
name: devops-application
```

Compose uses the project name to group and identify application resources.

### 5.2 services

Defines all application services.

```yaml
services:

  frontend:
    image: nginx:alpine

  backend:
    image: python:3.13-slim

  database:
    image: postgres:17
```

Each service describes how its container or containers should run.

### 5.3 image

Specifies an existing Docker image.

```yaml
services:
  frontend:
    image: nginx:alpine
```

If the image is unavailable locally, Compose can pull it from a registry.

### 5.4 build

Builds a custom image using a Dockerfile.

```yaml
services:
  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
```

Explanation:

| Property | Purpose |
|---|---|
| context | Build context directory |
| dockerfile | Dockerfile to use |
| target | Select a build stage |
| args | Build-time arguments |
| labels | Image build labels |

Example:

```yaml
services:
  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
      target: production
      args:
        APP_VERSION: "1.0"
```

### 5.5 container_name

Specifies a custom container name.

```yaml
services:
  backend:
    image: python:3.13-slim
    container_name: backend-container
```

Compose normally generates container names automatically.

Avoid custom container names when you want to scale a service to multiple instances.

### 5.6 platform

Specifies the target platform.

```yaml
services:
  backend:
    image: python:3.13-slim
    platform: linux/amd64
```

Useful when working with different CPU architectures.

### 5.7 pull_policy

Controls when Compose pulls an image.

```yaml
services:
  frontend:
    image: nginx:alpine
    pull_policy: always
```

Common options:

- always
- never
- missing
- build

### 5.8 profiles

Profiles allow optional services to be enabled selectively.

```yaml
services:
  adminer:
    image: adminer
    profiles:
      - debug
```

Start the optional service:

```bash
docker compose --profile debug up -d
```

---

## 6. Networking Instructions

### 6.1 ports

Publishes a container port to the host machine.

```yaml
services:
  frontend:
    ports:
      - "8080:80"
```

Explanation:

```text
HOST PORT          CONTAINER PORT
   8080       --->      80
```

Access the application:

```text
http://localhost:8080
```

Bind to localhost only:

```yaml
ports:
  - "127.0.0.1:8080:80"
```

### 6.2 expose

Documents or exposes a container port to connected services without publishing it to the host.

```yaml
services:
  backend:
    expose:
      - "5000"
```

Important:

Containers on the same network can communicate using listening container ports even without an expose declaration.

### 6.3 networks

Defines Docker networks for application services.

```yaml
services:

  frontend:
    networks:
      - frontend-network

  backend:
    networks:
      - frontend-network
      - database-network

  database:
    networks:
      - database-network

networks:

  frontend-network:
    driver: bridge

  database-network:
    driver: bridge
    internal: true
```

Explanation:

- Frontend communicates with backend.
- Backend communicates with database.
- Frontend does not directly join the database network.

This is an example of network segmentation.

### 6.4 network_mode

Uses a specific networking mode.

```yaml
services:
  monitoring:
    image: example-monitor
    network_mode: host
```

Other modes include:

```yaml
network_mode: none
```

Or:

```yaml
network_mode: service:backend
```

Use carefully because network_mode changes normal Compose network behavior.

---

## 7. Storage Instructions

### 7.1 volumes

Mounts persistent storage or host directories.

Named volume:

```yaml
services:
  database:
    volumes:
      - database-data:/var/lib/postgresql/data

volumes:
  database-data:
```

Bind mount:

```yaml
services:
  backend:
    volumes:
      - ./backend:/app
```

Read-only bind mount:

```yaml
volumes:
  - ./config:/app/config:ro
```

Difference:

| Named Volume | Bind Mount |
|---|---|
| Managed by Docker | Uses host filesystem path |
| Suitable for persistent application data | Suitable for source code and configuration |
| Docker manages its location | Developer selects the path |

### 7.2 tmpfs

Creates temporary storage in memory on supported Linux environments.

```yaml
services:
  backend:
    tmpfs:
      - /tmp
```

The contents do not persist after the container stops and is removed.

Useful for temporary files.

---

## 8. Environment Configuration

### 8.1 environment

Passes environment variables into a container.

```yaml
services:
  backend:
    environment:
      APP_ENV: production
      DATABASE_HOST: db
      DATABASE_PORT: "5432"
```

### 8.2 env_file

Loads variables from an external file.

```yaml
services:
  backend:
    env_file:
      - .env
```

Example `.env`:

```env
POSTGRES_DB=appdb
POSTGRES_USER=appuser
POSTGRES_PASSWORD=change-this-password
```

Do not commit real credentials to GitHub.

### 8.3 secrets

Provides sensitive values to services using Compose secrets.

```yaml
services:
  backend:
    secrets:
      - db_password

secrets:
  db_password:
    file: ./secrets/db_password.txt
```

The service can access the secret as a file under:

```text
/run/secrets/db_password
```

For production environments, use an appropriate secrets-management system and secure the source secret files.

### 8.4 configs

Provides configuration files to services.

```yaml
services:
  backend:
    configs:
      - app_config

configs:
  app_config:
    file: ./config/app.conf
```

Configs are intended for non-sensitive configuration.

---

## 9. Startup and Dependency Instructions

### 9.1 depends_on

Defines startup dependencies.

```yaml
services:
  backend:
    depends_on:
      - database
```

Compose starts the database before the backend.

However, this short form does not guarantee database readiness.

### Health-aware dependency

```yaml
services:
  backend:
    depends_on:
      database:
        condition: service_healthy
```

The database needs a healthcheck.

### 9.2 healthcheck

Monitors application health.

```yaml
services:
  database:
    image: postgres:17

    healthcheck:
      test:
        - CMD-SHELL
        - pg_isready -U "$$POSTGRES_USER" -d "$$POSTGRES_DB"

      interval: 10s
      timeout: 5s
      retries: 5
      start_period: 10s
```

| Property | Purpose |
|---|---|
| test | Health-check command |
| interval | Time between checks |
| timeout | Maximum check duration |
| retries | Number of failures before unhealthy |
| start_period | Initial grace period |

Use `$$` when you want Compose to pass a literal dollar sign into the container rather than interpolate the variable on the host.

### 9.3 restart

Defines restart behavior.

```yaml
restart: unless-stopped
```

Available policies:

| Policy | Meaning |
|---|---|
| no | No automatic restart |
| always | Always restart |
| on-failure | Restart after unsuccessful exit |
| unless-stopped | Restart unless manually stopped |

### 9.4 init

Runs a small init process to help manage child processes and signals.

```yaml
services:
  backend:
    init: true
```

### 9.5 stop_grace_period

Defines how long Compose waits for a service to stop before sending a forced termination signal.

```yaml
stop_grace_period: 30s
```

Useful for applications that need time to finish ongoing requests.

---

## 10. Application Execution Instructions

### 10.1 command

Overrides the image's default CMD.

```yaml
services:
  backend:
    image: python:3.13-slim
    command: python app.py
```

### 10.2 entrypoint

Overrides the image ENTRYPOINT.

```yaml
services:
  backend:
    image: python:3.13-slim
    entrypoint: ["python"]
    command: ["app.py"]
```

### 10.3 working_dir

Sets the working directory inside the container.

```yaml
services:
  backend:
    working_dir: /app
```

### 10.4 user

Sets the user used to run the container process.

```yaml
services:
  backend:
    user: "1000:1000"
```

Avoid running applications as root unless necessary.

### 10.5 read_only

Makes the container root filesystem read-only.

```yaml
services:
  backend:
    read_only: true
    tmpfs:
      - /tmp
```

The application must have writable locations configured separately where necessary.

### 10.6 stdin_open and tty

Useful for interactive containers.

```yaml
services:
  debug:
    image: ubuntu:24.04
    stdin_open: true
    tty: true
```

### 10.7 logging

Configures container logging.

```yaml
services:
  backend:
    logging:
      driver: json-file
      options:
        max-size: "10m"
        max-file: "3"
```

This limits the size and number of rotated JSON log files.

---

## 11. Resource Configuration

Compose supports resource-related configuration.

Example:

```yaml
services:
  backend:
    image: python:3.13-slim

    deploy:
      resources:
        limits:
          cpus: "1.0"
          memory: 512M

        reservations:
          cpus: "0.25"
          memory: 128M
```

Explanation:

| Property | Purpose |
|---|---|
| limits | Maximum requested resource boundary |
| reservations | Resource reservation request |

Check your Compose version and runtime for support and actual enforcement behavior.

Do not assume that every Swarm-oriented deploy feature behaves identically in every Compose environment.

---

## 12. Scaling and Multiple Instances

Compose can run multiple instances of a service.

Example:

```bash
docker compose up -d --scale backend=3
```

This starts three backend containers.

Architecture:

```text
               FRONTEND
                   |
              BACKEND NETWORK
                   |
        -------------------------
        |           |           |
        v           v           v
    BACKEND 1   BACKEND 2   BACKEND 3
```

Important:

- Do not set a fixed `container_name` on a service you want to scale.
- Do not publish the same fixed host port from every replica.
- Use a reverse proxy or load balancer to distribute traffic.
- Application instances should be designed to handle concurrent requests.

Compose scaling is useful for local development and small environments. It is not a replacement for a production orchestration platform such as Kubernetes.

---

## 13. Multiple Compose Files

Different configurations can be maintained for development and production.

Directory:

```text
application/
|
|-- compose.yaml
|-- compose.dev.yaml
|-- compose.prod.yaml
```

Development:

```bash
docker compose -f compose.yaml -f compose.dev.yaml up -d
```

Production:

```bash
docker compose -f compose.yaml -f compose.prod.yaml up -d
```

Compose merges the files in order.

Later files can override or extend configuration from earlier files.

---

# PART 3: DOCKER COMPOSE COMMANDS

## 14. Essential Docker Compose Commands

### Start application

```bash
docker compose up
```

### Start in background

```bash
docker compose up -d
```

### Build images and start

```bash
docker compose up --build -d
```

### List services and containers

```bash
docker compose ps
```

### View logs

```bash
docker compose logs
```

### Follow logs continuously

```bash
docker compose logs -f
```

### View backend logs

```bash
docker compose logs -f backend
```

### Stop services

```bash
docker compose stop
```

### Start stopped services

```bash
docker compose start
```

### Restart services

```bash
docker compose restart
```

### Stop and remove containers and networks

```bash
docker compose down
```

### Remove containers and named volumes

```bash
docker compose down -v
```

Warning: This removes the Compose-managed named volumes as well. Database data stored in those volumes can be lost.

### Rebuild a specific service

```bash
docker compose build backend
```

### Start a specific service

```bash
docker compose up -d backend
```

### Execute a command inside a running service

```bash
docker compose exec backend sh
```

### Execute a one-off command

```bash
docker compose run --rm backend python --version
```

### Pull service images

```bash
docker compose pull
```

### Validate and render Compose configuration

```bash
docker compose config
```

### View all Compose services

```bash
docker compose config --services
```

### View images

```bash
docker compose images
```

### View resource usage

```bash
docker stats
```

---

# PART 4: REAL-WORLD APPLICATION

## 15. Project – Three-Tier Visitor Tracking Application

### Project Objective

Build a multi-container web application using:

- Nginx for frontend and reverse proxy.
- Python Flask for backend.
- PostgreSQL for database.
- Docker Compose for orchestration.
- Docker bridge networks for communication.
- Docker named volumes for persistent database storage.

### Architecture

```text
                    USER
                      |
                      v
              HOST PORT 8080
                      |
                      v
                NGINX FRONTEND
                      |
               FRONTEND NETWORK
                      |
                      v
                PYTHON BACKEND
                      |
               DATABASE NETWORK
                      |
                      v
                  POSTGRESQL
                      |
                      v
               PERSISTENT VOLUME
```

### 15.1 Project Directory Structure

```text
docker-compose-project/
|
|-- compose.yaml
|-- .env
|-- .gitignore
|
|-- backend/
|   |-- Dockerfile
|   |-- requirements.txt
|   |-- app.py
|
|-- frontend/
|   |-- index.html
|
|-- nginx/
|   |-- default.conf
|
|-- screenshots/
```

### 15.2 Backend Requirements

Create `backend/requirements.txt`:

```text
Flask
psycopg2-binary
```

### 15.3 Backend Application

Create `backend/app.py`:

```python
import os
import time

import psycopg2
from flask import Flask, jsonify

app = Flask(__name__)

DATABASE_URL = os.environ["DATABASE_URL"]


def get_connection():
    return psycopg2.connect(DATABASE_URL)


def initialize_database():

    for attempt in range(30):

        try:

            connection = get_connection()

            with connection:
                with connection.cursor() as cursor:

                    cursor.execute("""
                        CREATE TABLE IF NOT EXISTS visits (
                            id SERIAL PRIMARY KEY,
                            total_visits INTEGER NOT NULL
                        )
                    """)

                    cursor.execute("""
                        INSERT INTO visits (total_visits)
                        SELECT 0
                        WHERE NOT EXISTS (
                            SELECT 1 FROM visits
                        )
                    """)

            connection.close()

            print("Database initialized successfully")
            return

        except psycopg2.OperationalError:

            print(f"Database unavailable: retry {attempt + 1}")
            time.sleep(2)

    raise RuntimeError("Database connection failed")


@app.route("/")
def home():

    return jsonify({
        "application": "Docker Compose Visitor Application",
        "status": "running"
    })


@app.route("/health")
def health():

    try:

        connection = get_connection()

        with connection.cursor() as cursor:
            cursor.execute("SELECT 1")

        connection.close()

        return jsonify({"status": "healthy"}), 200

    except psycopg2.Error:

        return jsonify({"status": "unhealthy"}), 503


@app.route("/api/visits")
def visits():

    connection = get_connection()

    with connection:

        with connection.cursor() as cursor:

            cursor.execute("""
                UPDATE visits
                SET total_visits = total_visits + 1
                RETURNING total_visits
            """)

            total = cursor.fetchone()[0]

    connection.close()

    return jsonify({
        "total_visits": total
    })


if __name__ == "__main__":

    initialize_database()

    app.run(
        host="0.0.0.0",
        port=5000
    )
```

### 15.4 Backend Dockerfile

Create `backend/Dockerfile`:

```dockerfile
FROM python:3.13-slim

WORKDIR /app

COPY requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt

COPY app.py .

RUN useradd --create-home appuser

USER appuser

EXPOSE 5000

CMD ["python", "app.py"]
```

### 15.5 Frontend HTML

Create `frontend/index.html`:

```html
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">

    <title>Docker Compose Application</title>

    <style>

        body {
            font-family: Arial, sans-serif;
            text-align: center;
            margin-top: 100px;
            background: #f4f7fb;
        }

        .container {
            background: white;
            padding: 40px;
            margin: auto;
            width: 400px;
            border-radius: 12px;
        }

        h1 {
            color: #2563eb;
        }

        button {
            padding: 12px 20px;
            background: #2563eb;
            color: white;
            border: none;
            border-radius: 6px;
            cursor: pointer;
        }

    </style>

</head>

<body>

<div class="container">

    <h1>Docker Compose Application</h1>

    <p>Three-tier application running with Docker.</p>

    <h2 id="visits">Loading...</h2>

    <button onclick="getVisits()">
        Count My Visit
    </button>

</div>

<script>

async function getVisits() {

    const response = await fetch("/api/visits");

    const data = await response.json();

    document.getElementById("visits").innerText =
        "Total Visits: " + data.total_visits;

}

getVisits();

</script>

</body>

</html>
```

### 15.6 Nginx Reverse Proxy Configuration

Create `nginx/default.conf`:

```nginx
server {

    listen 80;

    server_name localhost;

    root /usr/share/nginx/html;

    index index.html;

    location / {

        try_files $uri $uri/ =404;

    }

    location /api/ {

        proxy_pass http://backend:5000;

        proxy_set_header Host $host;

        proxy_set_header X-Real-IP $remote_addr;

    }

}
```

The Nginx container forwards API requests to the backend service.

The hostname `backend` is resolved using Docker Compose networking.

### 15.7 Environment Configuration

Create `.env`:

```env
POSTGRES_DB=visitor_db
POSTGRES_USER=appuser
POSTGRES_PASSWORD=change-this-password
```

Use a unique, strong password and do not commit this file to GitHub.

### 15.8 Git Ignore Configuration

Create `.gitignore`:

```gitignore
.env
secrets/
__pycache__/
*.pyc
```

### 15.9 Main Docker Compose YAML

Create `compose.yaml`:

```yaml
name: visitor-application

services:

  # FRONTEND SERVICE

  frontend:

    image: nginx:alpine

    ports:
      - "8080:80"

    volumes:
      - ./frontend/index.html:/usr/share/nginx/html/index.html:ro
      - ./nginx/default.conf:/etc/nginx/conf.d/default.conf:ro

    depends_on:
      backend:
        condition: service_healthy

    networks:
      - frontend-network

    restart: unless-stopped


  # BACKEND SERVICE

  backend:

    build:
      context: ./backend
      dockerfile: Dockerfile

    environment:
      DATABASE_URL: postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD}@db:5432/${POSTGRES_DB}

    depends_on:
      db:
        condition: service_healthy

    expose:
      - "5000"

    networks:
      - frontend-network
      - database-network

    healthcheck:
      test:
        - CMD
        - python
        - -c
        - "import urllib.request; urllib.request.urlopen('http://127.0.0.1:5000/health')"

      interval: 15s
      timeout: 5s
      retries: 3
      start_period: 15s

    restart: unless-stopped


  # DATABASE SERVICE

  db:

    image: postgres:17-alpine

    environment:
      POSTGRES_DB: ${POSTGRES_DB}
      POSTGRES_USER: ${POSTGRES_USER}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}

    volumes:
      - postgres-data:/var/lib/postgresql/data

    networks:
      - database-network

    healthcheck:
      test:
        - CMD-SHELL
        - pg_isready -U "$$POSTGRES_USER" -d "$$POSTGRES_DB"

      interval: 10s
      timeout: 5s
      retries: 5
      start_period: 10s

    restart: unless-stopped


# NETWORK CONFIGURATION

networks:

  frontend-network:
    driver: bridge

  database-network:
    driver: bridge
    internal: true


# VOLUME CONFIGURATION

volumes:

  postgres-data:
    driver: local
```

---

## 16. Understand the Application Flow

### Step 1: User opens the application

```text
http://localhost:8080
```

The host port 8080 forwards requests to Nginx container port 80.

### Step 2: Nginx serves the frontend

Nginx reads:

```text
/usr/share/nginx/html/index.html
```

### Step 3: Frontend calls the backend

The JavaScript sends a request to:

```text
/api/visits
```

### Step 4: Nginx forwards the request

```text
http://backend:5000/api/visits
```

### Step 5: Backend accesses PostgreSQL

The database connection uses:

```text
db:5432
```

### Step 6: PostgreSQL updates visitor count

The database stores the updated count in its persistent volume.

### Step 7: Backend returns JSON

Example:

```json
{
    "total_visits": 5
}
```

### Step 8: Frontend displays the result

The browser displays the updated visitor count.

---

# PART 5: RUN AND TEST THE APPLICATION

## 17. Start the Application

Go to the project directory:

```bash
cd docker-compose-project
```

Validate YAML:

```bash
docker compose config
```

Build the backend image:

```bash
docker compose build
```

Start all services:

```bash
docker compose up -d
```

Check containers:

```bash
docker compose ps
```

View logs:

```bash
docker compose logs -f
```

Open:

```text
http://localhost:8080
```

Click the Count My Visit button several times.

The visitor count should increase.

## 18. Test Individual Services

### Test frontend

```bash
curl http://localhost:8080
```

### Test backend through Nginx

```bash
curl http://localhost:8080/api/visits
```

### Test backend from inside its container

```bash
docker compose exec backend python -c "import urllib.request; print(urllib.request.urlopen('http://127.0.0.1:5000/health').read().decode())"
```

### Test PostgreSQL

```bash
docker compose exec db \
  psql -U appuser -d visitor_db \
  -c "SELECT * FROM visits;"
```

### Inspect networks

```bash
docker network ls
```

```bash
docker network inspect visitor-application_frontend-network
```

```bash
docker network inspect visitor-application_database-network
```

### Inspect volumes

```bash
docker volume ls
```

```bash
docker volume inspect visitor-application_postgres-data
```

### Test data persistence

Stop and remove containers:

```bash
docker compose down
```

Start the application again:

```bash
docker compose up -d
```

Open the website again.

The visitor count should continue from its previous value because the PostgreSQL named volume was retained.

Important:

Do not run `docker compose down -v` for this test. That would remove the named volume and its stored data.

---

# PART 6: TROUBLESHOOTING

## 19. Common Docker Compose Errors

| Problem | Possible reason | Solution |
|---|---|---|
| YAML parsing error | Incorrect indentation | Check spaces and nesting |
| Image pull error | Registry or image issue | Check image name and connectivity |
| Port already allocated | Host port is occupied | Select another host port |
| Backend cannot connect to DB | Wrong hostname or credentials | Check database URL and network |
| Database unhealthy | Database configuration issue | Inspect PostgreSQL logs |
| Frontend returns 502 | Backend unavailable | Check backend health and Nginx logs |
| Data disappears | Volume removed | Check volume configuration |
| Service cannot resolve hostname | Services do not share a network | Check network membership |

### Useful troubleshooting commands

```bash
docker compose config
```

```bash
docker compose ps
```

```bash
docker compose logs backend
```

```bash
docker compose logs db
```

```bash
docker compose logs frontend
```

```bash
docker inspect <container-name>
```

```bash
docker network inspect <network-name>
```

```bash
docker volume inspect <volume-name>
```

---

# PART 7: BEST PRACTICES

## 20. Professional Docker Compose Best Practices

1. Use meaningful service names.
2. Use environment variables instead of hardcoding configuration.
3. Never commit passwords or API keys.
4. Use named volumes for persistent database storage.
5. Separate frontend and database networks when appropriate.
6. Avoid publishing database ports unless required.
7. Configure health checks for critical services.
8. Use health-aware dependencies when startup readiness matters.
9. Use non-root users in application containers.
10. Use lightweight and trusted base images.
11. Configure log rotation.
12. Avoid unnecessary container privileges.
13. Use resource limits where supported.
14. Use read-only mounts for configuration files where appropriate.
15. Pin image versions for reproducible deployments.
16. Use multi-stage Docker builds for production images.
17. Maintain separate development and production configurations.
18. Test the Compose configuration before deployment.

---

# PART 8: PRACTICAL EXERCISES

## 21. Docker Compose Hands-on Exercises

| No. | Exercise | Objective |
|---|---|---|
| 1 | Create a Compose file with Nginx | Understand services |
| 2 | Run Nginx on port 8080 | Understand port mapping |
| 3 | Create a Python backend | Understand build |
| 4 | Add PostgreSQL | Understand multiple services |
| 5 | Configure environment variables | Understand configuration |
| 6 | Create a named volume | Understand persistence |
| 7 | Create separate networks | Understand network isolation |
| 8 | Add health checks | Understand service health |
| 9 | Configure depends_on | Understand startup dependencies |
| 10 | Configure restart policies | Understand recovery |
| 11 | Configure logging | Understand log management |
| 12 | Scale backend to three instances | Understand replicas |
| 13 | Create development Compose file | Understand overrides |
| 14 | Add Redis cache | Understand additional services |
| 15 | Test database persistence | Understand storage lifecycle |

---

# PART 9: INTERVIEW QUESTIONS

## 22. Docker Compose Interview Questions

### Basic Questions

1. What is Docker Compose?
2. Why do we use Docker Compose?
3. What is a Compose YAML file?
4. What is the difference between Dockerfile and Compose YAML?
5. What is a service in Docker Compose?
6. What is the difference between image and build?
7. What is port mapping?
8. What is a named volume?
9. What is a bind mount?
10. What is a Compose network?

### Intermediate Questions

11. What is depends_on?
12. Does depends_on guarantee application readiness?
13. What is a healthcheck?
14. What is the difference between ports and expose?
15. What is the purpose of environment?
16. What is env_file?
17. What is the purpose of restart policies?
18. How do containers communicate in Compose?
19. How does Compose DNS work?
20. What happens when docker compose down is executed?

### Advanced Questions

21. How do you scale a backend service?
22. How do you configure multiple Compose files?
23. How do you isolate the database network?
24. How do you preserve database data?
25. How do you troubleshoot an unhealthy service?
26. How do you configure logging?
27. How do you handle secrets?
28. What are Compose profiles?
29. How do you reduce the attack surface of containers?
30. Is Docker Compose a replacement for Kubernetes?

---

# PART 10: OFFICIAL DOCUMENTATION

## 23. Learning Resources

- Docker Compose Overview:
  https://docs.docker.com/compose/

- Compose File Reference:
  https://docs.docker.com/reference/compose-file/

- Compose Networking:
  https://docs.docker.com/compose/how-tos/networking/

- Compose Volumes:
  https://docs.docker.com/engine/storage/volumes/

- Compose Environment Variables:
  https://docs.docker.com/compose/how-tos/environment-variables/

- Compose Health Checks:
  https://docs.docker.com/reference/compose-file/services/#healthcheck

---

# 24. Learning Outcomes

After completing Docker Compose, we should be able to:

- Understand YAML syntax and hierarchy.
- Write Compose files independently.
- Configure multiple services.
- Build custom images through Compose.
- Configure ports and networking.
- Configure persistent volumes.
- Manage environment variables and secrets.
- Configure health checks and dependencies.
- Start, stop and troubleshoot applications.
- Scale application services.
- Understand multi-container application architecture.

**Final Objective:**

Build and document multi-container applications independently using Docker Compose before moving to Kubernetes.
