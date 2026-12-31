# 04 — Docker Images and Containers

## 1. Introduction

Docker images and containers are the two fundamental building blocks of Docker.

An image provides the packaged application environment, while a container represents an isolated execution instance created from that image.

Understanding the relationship between images and containers is essential for building and deploying applications.

## 2. What Is a Docker Image?

A Docker image is an immutable, layered template containing the filesystem and configuration required to create a container.

An image can contain:

- Base operating system filesystem components.
- Application runtime.
- Application dependencies.
- Application source code.
- Environment configuration.
- Default execution configuration.

Images are commonly built using Dockerfiles or obtained from container registries.

## 3. Characteristics of Docker Images

### Immutable Layers

Image layers are read-only.

Once an image is built, its layers are not modified during normal container execution.

### Reusability

Multiple containers can be created from the same image.

### Portability

Images can be distributed through registries and executed on compatible container environments.

### Layered Structure

Images consist of filesystem layers that can be shared across different images.

### Content Addressability

Image components are identified using cryptographic digests, allowing content integrity and efficient reuse.

## 4. What Is a Docker Container?

A Docker container is an isolated execution environment created from a container image.

When a container is created, Docker uses the image's filesystem and configuration to establish a container environment.

A running container contains:

- An application process.
- An isolated filesystem view.
- Network configuration.
- Process and resource isolation.
- A writable container layer.
- Runtime configuration.

A container may be running, stopped, paused, or in other lifecycle states.

## 5. Docker Image vs Container

| Feature | Docker Image | Docker Container |
|---|---|---|
| Definition | Application template | Execution instance |
| Filesystem | Read-only image layers | Image layers plus writable layer |
| Execution | Not directly running | Can execute processes |
| Modification | Normally immutable | Writable container layer |
| Reusability | Used to create many containers | Individual instance |
| Lifecycle | Stored and distributed | Created, started, stopped and removed |

## 6. Docker Image Layers

Docker images use a layered filesystem architecture.

Each layer represents filesystem changes introduced during image construction.

For example, an application image may consist of:

1. Base filesystem layer.
2. Runtime installation layer.
3. Dependency installation layer.
4. Application source layer.
5. Configuration layer.

The layers are combined to present a unified filesystem.

### Benefits of Layering

- Reuse of common layers.
- Reduced image distribution overhead.
- Efficient storage.
- Build caching.
- Faster image builds when cached layers remain valid.

## 7. Copy-on-Write Mechanism

Docker uses a writable container layer on top of the image's read-only layers.

When a container modifies an existing file from an image layer, the storage driver generally uses a copy-on-write mechanism.

The modified version is placed in the container's writable layer.

The original image layer remains unchanged.

This allows multiple containers to share the same underlying image layers.

## 8. Image and Container Relationship

Consider a Python application image.

The same image can create multiple independent containers.

Each container can have:

- Its own process environment.
- Its own writable layer.
- Its own network configuration.
- Its own runtime state.

However, they can share the same underlying read-only image layers.

## 9. Container Filesystem

A container filesystem consists of:

- Read-only image layers.
- A writable container layer.
- Additional mounted storage when configured.

Changes written only to the container's writable layer are normally lost when that container is removed.

For data that must survive container recreation, Docker volumes or bind mounts should be used.

## 10. Image Tags and Digests

### Image Tags

Tags provide human-readable names for identifying image versions.

Examples:

- nginx:latest
- nginx:1.27
- python:3.12
- postgres:17

Tags are convenient but can be reassigned to different image contents.

### Image Digests

A digest identifies image content using a cryptographic hash.

Digest-based references provide stronger content identity than relying on a mutable tag alone.

For reproducible deployments, digest pinning can be useful.

## 11. Image Optimization Concepts

Efficient image engineering requires attention to:

### Minimal Base Images

Use appropriate base images to reduce unnecessary packages and image size.

### Layer Optimization

Organize Dockerfile instructions to make effective use of build caching.

### Multi-Stage Builds

Separate build-time dependencies from the final runtime image.

### Dependency Management

Install only required dependencies.

### Security

Use trusted images, update dependencies, and scan images for known vulnerabilities.

## 12. Real-World Applications

- Packaging microservices.
- Building application release artifacts.
- CI/CD pipeline execution.
- Consistent development environments.
- Deploying applications to cloud platforms.
- Sharing application environments between teams.

## 13. Common Engineering Mistakes

- Using untrusted base images.
- Embedding secrets inside images.
- Using mutable tags without version control.
- Installing unnecessary packages.
- Ignoring image vulnerabilities.
- Storing persistent application data only in the container layer.
- Creating excessively large images.

## 14. Key Takeaways

A Docker image is a reusable, layered application template.

A container is an isolated execution instance created from an image.

Images provide the foundation for consistent application packaging, while containers provide the environment in which applications execute.
