

# Dockerfile and Docker Images – Complete Guide

# 1. Introduction to Docker Images

A Docker image is a read-only template used to create Docker containers.

It contains everything required to run an application, including:

- Application source code
- Runtime environment
- System libraries
- Dependencies
- Configuration files
- Startup instructions

### Dockerfile vs Docker Image vs Docker Container

| Component | Explanation |
|---|---|
| Dockerfile | Instructions used to build an image |
| Docker Image | Read-only package containing application and dependencies |
| Docker Container | Running instance of an image |

### Workflow

```text
      Application Source Code
                |
                v
           Dockerfile
                |
                v
          docker build
                |
                v
           Docker Image
                |
                v
           docker run
                |
                v
          Docker Container
                |
                v
        Running Application
```

# 2. What is a Dockerfile?

A Dockerfile is a plain-text file containing instructions that Docker uses to build a Docker image.

Default filename:

```text
Dockerfile
```

Example project structure:

```text
nginx-project/
|
|-- Dockerfile
|-- index.html
|-- styles.css
|-- images/
|
|-- .dockerignore
```

Example Dockerfile:

```dockerfile
FROM nginx:alpine

WORKDIR /usr/share/nginx/html

COPY index.html .

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

When Docker builds this file, it creates a custom image based on Nginx.

# 3. Dockerfile Instructions

Dockerfile instructions define how an image should be constructed and how its container should behave.

Let's understand each instruction.

## 3.1 FROM – Base Image

### Definition

FROM specifies the base image from which we want to build our custom Docker image.

It is normally the first instruction in a Dockerfile.

### Syntax

```dockerfile
FROM image:tag
```

### Examples

```dockerfile
FROM ubuntu:24.04
FROM nginx:alpine
FROM python:3.13-slim
FROM node:22-alpine
FROM almalinux:9
```

### How does it work?

Suppose we write:

```dockerfile
FROM ubuntu:24.04
```

Docker:

1. Looks for the Ubuntu image locally.
2. Pulls it from the configured registry if necessary.
3. Uses its filesystem as the starting point.
4. Processes the remaining Dockerfile instructions on top of it.

### Real-world usage

For a Python application:

```dockerfile
FROM python:3.13-slim
```

For an Nginx web server:

```dockerfile
FROM nginx:alpine
```

For a Java application:

```dockerfile
FROM eclipse-temurin:21-jre
```

### Important points

- FROM establishes the base image.
- A Dockerfile can contain multiple FROM instructions for multi-stage builds.
- Tags identify image versions or variants.
- Prefer trusted, version-pinned base images.

---

## 3.2 RUN – Execute Commands During Image Building

### Definition

RUN executes commands during the Docker image build process.

It is used to install software, create directories, configure the environment and prepare the application.

### Syntax

```dockerfile
RUN command
```

### Example

```dockerfile
FROM ubuntu:24.04

RUN apt-get update

RUN apt-get install -y nginx
```

### What happens?

1. Docker starts with the Ubuntu base image.
2. Executes apt-get update.
3. Installs Nginx.
4. Saves the resulting filesystem changes in image layers.

### Multiple commands

```dockerfile
RUN apt-get update && \
    apt-get install -y nginx curl vim && \
    rm -rf /var/lib/apt/lists/*
```

### Why combine commands?

- Reduces unnecessary filesystem layers.
- Helps keep images smaller.
- Makes package installation and cleanup part of the same build step.

### Real-world usage

Installing Python dependencies:

```dockerfile
RUN pip install --no-cache-dir flask
```

Installing Linux packages:

```dockerfile
RUN apt-get update && apt-get install -y curl
```

### Important

RUN executes during image building, not whenever the container starts.

---

## 3.3 CMD – Default Container Startup Command

### Definition

CMD specifies the default command or arguments to execute when a container starts.

### Syntax

Exec form:

```dockerfile
CMD ["executable", "argument1"]
```

Shell form:

```dockerfile
CMD command argument1
```

### Example

```dockerfile
FROM python:3.13-slim

WORKDIR /app

COPY app.py .

CMD ["python", "app.py"]
```

When we execute:

```bash
docker run my-python-app
```

Docker executes:

```bash
python app.py
```

### Why do we use CMD?

It provides the default application startup behavior.

For example:

- Python application: python app.py
- Node.js application: node server.js
- Nginx application: nginx -g "daemon off;"

### CMD can be overridden

```bash
docker run my-python-app python --version
```

Here, the command supplied to docker run replaces the default CMD.

### Important rules

- Only the last CMD instruction in a stage takes effect.
- CMD does not execute during image building.
- CMD executes when the container starts.
- CMD can work together with ENTRYPOINT.

---

## 3.4 ENTRYPOINT – Main Container Executable

### Definition

ENTRYPOINT specifies the main executable that should run when a container starts.

It is useful when a container is designed to perform a particular task or run a specific application.

### Syntax

```dockerfile
ENTRYPOINT ["executable", "argument"]
```

### Example

```dockerfile
FROM python:3.13-slim

WORKDIR /app

COPY app.py .

ENTRYPOINT ["python", "app.py"]
```

When we run:

```bash
docker run my-python-app
```

It executes:

```bash
python app.py
```

### ENTRYPOINT with CMD

ENTRYPOINT defines the executable, while CMD can supply its default arguments.

Example:

```dockerfile
FROM ubuntu:24.04

ENTRYPOINT ["echo"]

CMD ["Hello Docker"]
```

Run:

```bash
docker run my-image
```

Output:

```text
Hello Docker
```

Override the default argument:

```bash
docker run my-image Hello DevOps
```

Output:

```text
Hello DevOps
```

### CMD vs ENTRYPOINT

| Feature | CMD | ENTRYPOINT |
|---|---|---|
| Purpose | Default command or arguments | Main executable |
| Overriding | Easily overridden | Normally remains the executable |
| Usage | Default application behavior | Fixed application behavior |
| Combination | Can provide arguments to ENTRYPOINT | Can receive arguments from CMD |

### Real-world example

A monitoring container that always runs a monitoring agent can use ENTRYPOINT to define the agent executable.

---

## 3.5 COPY – Copy Files into the Image

### Definition

COPY copies files and directories from the build context into the Docker image.

### Syntax

```dockerfile
COPY source destination
```

### Example

Project structure:

```text
myapp/
|
|-- Dockerfile
|-- app.py
|-- requirements.txt
```

Dockerfile:

```dockerfile
FROM python:3.13-slim

WORKDIR /app

COPY app.py .
COPY requirements.txt .
```

The resulting filesystem:

```text
/app/
|
|-- app.py
|-- requirements.txt
```

### Copy an entire directory

```dockerfile
COPY ./src /app/src
```

### Copy multiple files

```dockerfile
COPY app.py requirements.txt /app/
```

### Important points

- COPY uses files from the build context.
- It does not copy arbitrary files from anywhere on the host.
- It is commonly used to copy application source code and configuration files.

### Real-world usage

```dockerfile
COPY package.json package-lock.json ./
COPY src/ ./src/
```

---

## 3.6 ADD – Copy Files with Additional Features

### Definition

ADD copies files and directories into an image.

It supports additional functionality beyond COPY, including:

- Extracting local tar archives.
- Fetching remote files through supported URL sources.

### Syntax

```dockerfile
ADD source destination
```

### Example

```dockerfile
ADD application.tar.gz /app/
```

If application.tar.gz is a supported local archive, Docker automatically extracts it into /app.

### ADD vs COPY

| COPY | ADD |
|---|---|
| Copies files and directories | Copies files and directories |
| Simple copying functionality | Supports additional source handling |
| Does not automatically extract archives | Automatically extracts supported local tar archives |
| Preferred for normal file copying | Used when additional functionality is needed |

### Best practice

Prefer COPY for ordinary file operations.

Use ADD only when its additional functionality is specifically required.

---

## 3.7 WORKDIR – Set Working Directory

### Definition

WORKDIR sets the working directory for subsequent Dockerfile instructions.

### Syntax

```dockerfile
WORKDIR /directory
```

### Example

```dockerfile
FROM python:3.13-slim

WORKDIR /app

COPY app.py .

RUN mkdir logs
```

The resulting directory structure:

```text
/app/
|
|-- app.py
|
|-- logs/
```

### What happens?

When we write:

```dockerfile
WORKDIR /app
```

Docker:

1. Sets /app as the working directory.
2. Creates the directory if it does not exist.
3. Uses it for subsequent relative paths and commands.

### Multiple WORKDIR instructions

```dockerfile
WORKDIR /app
WORKDIR /app/src
```

The final working directory becomes:

```text
/app/src
```

### Important

WORKDIR affects subsequent instructions such as RUN, CMD, ENTRYPOINT, COPY and ADD where relative paths are used.

---

## 3.8 ENV – Environment Variables

### Definition

ENV defines environment variables that are available to subsequent Dockerfile instructions and containers created from the resulting image.

### Syntax

```dockerfile
ENV KEY=value
```

### Example

```dockerfile
FROM python:3.13-slim

ENV APP_ENV=production
ENV PORT=8000
ENV APP_NAME=DevOpsAssistant
```

Inside the container:

```bash
echo $APP_ENV
echo $PORT
echo $APP_NAME
```

Output:

```text
production
8000
DevOpsAssistant
```

### Why do we use ENV?

Applications need configuration values such as:

- Application environment.
- Application port.
- Log level.
- Runtime settings.

### Real-world example

```dockerfile
ENV APP_ENV=production
ENV PORT=8000

CMD ["python", "app.py"]
```

### Important

ENV values are available in the resulting image and container.

Do not store passwords, API keys or other secrets in ENV instructions because they can be exposed through image metadata and inspection.

---

## 3.9 ARG – Build-Time Variables

### Definition

ARG defines variables that can be passed during Docker image building.

### Syntax

```dockerfile
ARG VARIABLE_NAME=default_value
```

### Example

```dockerfile
FROM ubuntu:24.04

ARG APP_VERSION=1.0

RUN echo "Building application version $APP_VERSION"
```

Build:

```bash
docker build \
  --build-arg APP_VERSION=2.0 \
  -t myapp:v2 .
```

### What happens?

Docker receives the build argument and makes it available to relevant build instructions.

### ARG vs ENV

| ARG | ENV |
|---|---|
| Mainly used during building | Available in resulting container |
| Passed using --build-arg | Defined using ENV |
| Not automatically available at runtime | Available at runtime |
| Useful for build customization | Useful for application configuration |

Important: ARG is not a secure secret-storage mechanism.

---

## 3.10 EXPOSE – Document Application Port

### Definition

EXPOSE documents the port on which an application listens inside the container.

### Syntax

```dockerfile
EXPOSE port
```

### Example

```dockerfile
FROM nginx:alpine

EXPOSE 80
```

Nginx listens on port 80 inside the container by default.

### Important distinction

EXPOSE does not publish the container port to the host machine.

To publish a port, use:

```bash
docker run -d -p 8080:80 nginx
```

Port mapping:

```text
HOST MACHINE          CONTAINER
     
   8080       ------>    80
```

Now access:

```text
http://localhost:8080
```

### Why use EXPOSE?

- Documents application networking requirements.
- Helps developers understand intended container ports.
- Provides metadata about the image.

---

## 3.11 USER – Specify Container User

### Definition

USER specifies the user or group under which subsequent build instructions and the container's main process run.

### Syntax

```dockerfile
USER username
```

### Example

```dockerfile
FROM ubuntu:24.04

RUN useradd -m appuser

WORKDIR /app

COPY app.py .

USER appuser

CMD ["python3", "app.py"]
```

### Why use USER?

By default, many Linux-based containers run processes as root.

Running applications as non-root users:

- Reduces security risks.
- Limits unnecessary privileges.
- Follows production security practices.

### Verify inside container

```bash
whoami
```

Expected output:

```text
appuser
```

---

## 3.12 VOLUME – Persistent Data Storage

### Definition

VOLUME declares a mount point intended for persistent data.

### Syntax

```dockerfile
VOLUME ["/path"]
```

### Example

```dockerfile
FROM ubuntu:24.04

VOLUME ["/app/data"]
```

### Why do we use it?

Container writable filesystem changes are normally lost when the container is removed.

Volumes provide storage that exists independently of the container lifecycle.

### Example

```bash
docker volume create appdata
```

Run:

```bash
docker run -d \
  --name myapp \
  -v appdata:/app/data \
  ubuntu:24.04
```

### Important

VOLUME declares a mount point. It does not itself create a named volume with the name appdata.

Named volumes are created and managed through Docker commands.

---

## 3.13 HEALTHCHECK – Monitor Container Health

### Definition

HEALTHCHECK defines a command that Docker executes periodically to determine whether the container's application is functioning correctly.

### Syntax

```dockerfile
HEALTHCHECK [OPTIONS] CMD command
```

### Example

```dockerfile
FROM nginx:alpine

RUN apk add --no-cache curl

EXPOSE 80

HEALTHCHECK --interval=30s \
  --timeout=5s \
  --retries=3 \
  CMD curl -f http://localhost/ || exit 1
```

### Explanation

| Option | Meaning |
|---|---|
| --interval | Time between health checks |
| --timeout | Maximum time allowed for a check |
| --retries | Consecutive failures required to mark unhealthy |
| CMD | Command used to test application health |

### Possible health states

```text
STARTING
   |
   v
 HEALTHY
   |
   v
UNHEALTHY
```

### Check health

```bash
docker ps
```

Inspect:

```bash
docker inspect --format='{{.State.Health.Status}}' container_name
```

### Why is HEALTHCHECK important?

An application process may still be running even when the application itself is not responding correctly.

Health checks help identify this situation.

---

## 3.14 LABEL – Add Image Metadata

### Definition

LABEL adds metadata to a Docker image.

### Syntax

```dockerfile
LABEL key="value"
```

### Example

```dockerfile
FROM nginx:alpine

LABEL maintainer="devops@example.com"
LABEL version="1.0"
LABEL description="Production Nginx web server"
```

### Inspect labels

```bash
docker image inspect my-nginx
```

### Why use LABEL?

- Identify image ownership.
- Record version information.
- Document application details.
- Organize images in enterprise environments.

---

## 3.15 SHELL – Change Default Shell

### Definition

SHELL specifies the default shell used by shell-form RUN instructions.

### Example

```dockerfile
FROM ubuntu:24.04

SHELL ["/bin/bash", "-c"]

RUN echo "Dockerfile using Bash"
```

### Why use it?

Different Linux distributions may have different default shells.

SHELL allows us to specify which shell should execute shell-form instructions.

### Important

SHELL affects shell-form RUN, CMD and ENTRYPOINT instructions. It does not change the behavior of their exec forms.

---

## 3.16 STOPSIGNAL – Define Container Stop Signal

### Definition

STOPSIGNAL specifies the system signal sent to the container's main process when Docker requests the container to stop.

### Example

```dockerfile
FROM ubuntu:24.04

STOPSIGNAL SIGTERM

CMD ["sleep", "infinity"]
```

### Why use it?

Applications may handle different signals differently.

For example:

- SIGTERM requests graceful termination.
- SIGKILL forcibly terminates a process.

The default stop signal for Linux containers is generally SIGTERM.

---

## 3.17 ONBUILD – Trigger Instructions in Child Images

### Definition

ONBUILD registers an instruction that executes when another Dockerfile uses the current image as its base.

### Example

Parent Dockerfile:

```dockerfile
FROM python:3.13-slim

WORKDIR /app

ONBUILD COPY requirements.txt .

ONBUILD RUN pip install --no-cache-dir -r requirements.txt
```

Build parent image:

```bash
docker build -t python-parent .
```

Child Dockerfile:

```dockerfile
FROM python-parent

COPY . .
```

When the child image is built, the registered ONBUILD instructions execute.

### Why use it?

- Creating reusable base images.
- Standardizing application environments.
- Automating common build steps.

---

# 4. Important Dockerfile Instruction Comparison

| Instruction | Main purpose |
|---|---|
| FROM | Select base image |
| RUN | Execute build-time commands |
| CMD | Define default startup command or arguments |
| ENTRYPOINT | Define main executable |
| COPY | Copy files into image |
| ADD | Copy files with additional features |
| WORKDIR | Set working directory |
| ENV | Define environment variables |
| ARG | Define build-time variables |
| EXPOSE | Document container port |
| USER | Set execution user |
| VOLUME | Declare data mount point |
| HEALTHCHECK | Check application health |
| LABEL | Add image metadata |
| SHELL | Set shell for shell-form instructions |
| STOPSIGNAL | Define stop signal |
| ONBUILD | Register instructions for child builds |

# 5. Docker Image Layers

Docker images use a layered filesystem.

Filesystem-changing instructions such as RUN, COPY and ADD typically produce new filesystem layers.

Other instructions such as CMD, ENV, EXPOSE and LABEL generally contribute image configuration metadata rather than independent filesystem layers.

### Example

```dockerfile
FROM ubuntu:24.04

RUN apt-get update

RUN apt-get install -y nginx

COPY index.html /var/www/html/

CMD ["nginx", "-g", "daemon off;"]
```

Conceptual image structure:

```text
       Final Docker Image
              |
      -------------------
      | Image Config    |
      -------------------
      | COPY Layer      |
      -------------------
      | RUN Nginx Layer |
      -------------------
      | RUN Update      |
      -------------------
      | Ubuntu Base     |
      -------------------
```

### Benefits of image layers

1. Reuse existing layers.
2. Improve build performance through caching.
3. Share common image content.
4. Reduce repeated storage requirements.

### Check image history

```bash
docker history my-image
```

---

# 6. Docker Build Context

### Definition

Build context is the collection of files and directories made available to the Docker build process.

Example:

```bash
docker build -t myapp:v1 .
```

The dot represents the current directory as the build context.

### Project structure

```text
myapp/
|
|-- Dockerfile
|-- app.py
|-- requirements.txt
|-- .dockerignore
|
|-- src/
|-- tests/
```

### .dockerignore

.dockerignore excludes unnecessary files from the build context.

Example:

```text
.git
.venv
__pycache__
*.log
.env
node_modules
```

Benefits:

- Smaller build context.
- Faster builds.
- Avoids including unnecessary files.
- Helps prevent accidental inclusion of sensitive files.

---

# 7. Complete Practical Example – Nginx Web Server

### Step 1: Create project directory

```bash
mkdir nginx-project

cd nginx-project
```

### Step 2: Create HTML file

```bash
nano index.html
```

Content:

```html
<!DOCTYPE html>
<html>
<head>
    <title>Docker Learning</title>
</head>
<body>
    <h1>Welcome to Docker</h1>
    <p>This application is running inside an Nginx container.</p>
</body>
</html>
```

### Step 3: Create Dockerfile

```bash
nano Dockerfile
```

Content:

```dockerfile
FROM nginx:alpine

LABEL maintainer="DevOps Engineer"

WORKDIR /usr/share/nginx/html

COPY index.html .

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

### Step 4: Build image

```bash
docker build -t my-nginx:v1 .
```

### Step 5: Verify image

```bash
docker images
```

### Step 6: Run container

```bash
docker run -d \
  --name nginx-app \
  -p 8080:80 \
  my-nginx:v1
```

### Step 7: Verify container

```bash
docker ps
```

### Step 8: Access application

Open:

```text
http://localhost:8080
```

### Step 9: Inspect container

```bash
docker inspect nginx-app
```

### Step 10: View logs

```bash
docker logs nginx-app
```

### Step 11: Stop container

```bash
docker stop nginx-app
```

### Step 12: Remove container

```bash
docker rm nginx-app
```

---

# 8. Docker Image Management Commands

| Command | Purpose |
|---|---|
| docker images | List images |
| docker image ls | List images |
| docker pull nginx | Download image |
| docker build -t app:v1 . | Build image |
| docker image inspect app:v1 | Inspect image |
| docker history app:v1 | View image layers/history |
| docker tag app:v1 user/app:v1 | Tag image |
| docker push user/app:v1 | Push image |
| docker rmi app:v1 | Remove image |
| docker image prune | Remove unused images |

---

# 9. Multi-Stage Builds

### Definition

Multi-stage builds allow us to use multiple FROM instructions in one Dockerfile.

They separate the build environment from the final runtime environment.

### Example

```dockerfile
# Stage 1: Build application

FROM golang:1.24 AS builder

WORKDIR /app

COPY . .

RUN go build -o server .

# Stage 2: Runtime image

FROM alpine:3.21

WORKDIR /app

COPY --from=builder /app/server .

CMD ["./server"]
```

### Benefits

- Smaller final images.
- Reduced attack surface.
- Separation of build tools and runtime dependencies.
- Better production deployment practices.

---

# 10. Dockerfile Best Practices

1. Use trusted base images.
2. Prefer minimal base images.
3. Pin versions where reproducibility matters.
4. Use .dockerignore.
5. Optimize build cache.
6. Avoid unnecessary packages.
7. Run applications as non-root users.
8. Never hardcode passwords or API keys.
9. Use multi-stage builds when appropriate.
10. Scan images for vulnerabilities.
11. Use meaningful image tags.
12. Keep application configuration outside the image where practical.

---

# 11. Dockerfile Learning Exercises

| No. | Exercise |
|---|---|
| 1 | Create a Dockerfile using Ubuntu |
| 2 | Install Nginx using RUN |
| 3 | Copy an HTML file using COPY |
| 4 | Understand ADD with a tar archive |
| 5 | Set a working directory using WORKDIR |
| 6 | Configure variables using ENV |
| 7 | Pass variables using ARG |
| 8 | Understand CMD and ENTRYPOINT |
| 9 | Run a container using a non-root USER |
| 10 | Publish a port using EXPOSE and -p |
| 11 | Configure VOLUME |
| 12 | Configure HEALTHCHECK |
| 13 | Add LABEL metadata |
| 14 | Implement multi-stage builds |
| 15 | Build, tag and push an image to Docker Hub |

---

# 12. Interview Questions

1. What is a Docker image?
2. What is the difference between a Dockerfile and a Docker image?
3. What is the purpose of FROM?
4. What is the difference between RUN and CMD?
5. What is the difference between CMD and ENTRYPOINT?
6. What is the difference between ADD and COPY?
7. Why do we use WORKDIR?
8. What is the difference between ARG and ENV?
9. Does EXPOSE publish a port?
10. Why should containers run as non-root users?
11. What are Docker image layers?
12. What is Docker build cache?
13. What is a build context?
14. What is the purpose of .dockerignore?
15. What are multi-stage builds?
16. What is the purpose of HEALTHCHECK?
17. What happens when a container's main process exits?
18. Why should we optimize Docker images?

---

# 13. Official Documentation

- Docker Documentation: https://docs.docker.com/
- Dockerfile Reference: https://docs.docker.com/reference/dockerfile/
- Docker Build: https://docs.docker.com/build/
- Docker Image Concepts: https://docs.docker.com/get-started/docker-concepts/building-images/
- Docker Hub: https://hub.docker.com/

---

## Learning Objective

After completing this topic, we should be able to:

- Understand Docker images and Dockerfiles.
- Explain every important Dockerfile instruction.
- Create custom Docker images.
- Understand image layers and build caching.
- Optimize Dockerfiles.
- Build and manage application images.
- Push and pull images from Docker registries.
- Create production-oriented Dockerfiles.
