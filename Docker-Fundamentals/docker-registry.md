# 06 — Docker Registry

## 1. Introduction

Docker images need a mechanism for storage, version management, and distribution.

A Docker Registry provides this functionality by allowing developers and organizations to store and distribute container images.

Registries play an important role in application deployment, team collaboration, and CI/CD pipelines.

## 2. What Is a Docker Registry?

A Docker Registry is a service that stores and distributes container images.

Developers can upload images to a registry and retrieve them when required.

Registries support the distribution of application images across development environments, testing systems, and production infrastructure.

## 3. Why Do We Need Docker Registries?

Consider a development team building an application.

The development team creates a Docker image on its workstation.

The production server also needs that image to deploy the application.

Manually transferring image files between machines is inconvenient and difficult to manage at scale.

A registry solves this problem by providing a centralized image distribution mechanism.

The general workflow is:

1. Build an application image.
2. Assign an appropriate image name and tag.
3. Upload the image to a registry.
4. Allow authorized systems to retrieve the image.
5. Deploy containers using the retrieved image.

## 4. Types of Docker Registries

### Public Registries

Public registries allow users to access publicly available container images.

Examples:

- Docker Hub.
- Public repositories on other container registries.

### Private Registries

Private registries restrict access to authorized users and systems.

Organizations use private registries to store internal application images and control distribution.

Examples:

- Private Docker Hub repositories.
- Amazon Elastic Container Registry (ECR).
- Azure Container Registry (ACR).
- Google Artifact Registry.
- Self-hosted OCI-compatible registries.

## 5. Docker Hub

Docker Hub is a popular hosted container registry.

It provides a platform for:

- Hosting public images.
- Hosting private images.
- Sharing container images.
- Maintaining repositories.
- Managing image tags.
- Collaborating with development teams.

Docker Hub contains many official and community-maintained images.

Examples include:

- nginx
- ubuntu
- python
- postgres
- redis
- node

Image publishers and maintainers should be verified before trusting an image.

## 6. Registry, Repository, and Image

These terms are related but represent different concepts.

### Registry

The registry is the service that stores and distributes images.

### Repository

A repository is a collection of related images identified by a name and organized through tags or digests.

### Image

An image is a specific container image artifact.

### Tag

A tag is a human-readable identifier associated with an image version.

For example:

```text
docker.io/library/nginx:latest
```

This reference contains:

- Registry: docker.io
- Namespace: library
- Repository: nginx
- Tag: latest

## 7. Image Naming Convention

A container image reference generally follows this structure:

```text
[registry-host[:port]/][namespace/]repository[:tag]
```

Example:

```text
docker.io/mycompany/payment-service:v1.0
```

Components:

- Registry host: docker.io
- Namespace: mycompany
- Repository: payment-service
- Tag: v1.0

If a registry or tag is omitted, Docker applies default resolution rules.

## 8. Image Distribution Workflow

A typical application image distribution process involves:

### Image Build

The application image is created from a Dockerfile.

### Image Tagging

The image receives a name and version identifier.

### Image Push

The image is uploaded to the target registry.

### Image Pull

Another system downloads the image from the registry.

### Container Deployment

The downloaded image is used to create a container.

## 9. Image Layers and Registry Distribution

Docker images are composed of filesystem layers and image configuration metadata.

During image distribution, registries store and provide the image's components.

When a client already has some required image layers, it may reuse them instead of downloading duplicate content.

This improves distribution efficiency.

Content digests help identify image content and verify integrity.

## 10. Image Versioning Strategies

Version management is important when maintaining application releases.

Common tagging approaches include:

### Semantic Versioning

Examples:

- v1.0.0
- v1.1.0
- v2.0.0

### Environment-Based Tags

Examples:

- development
- staging
- production

### Build-Based Tags

Examples:

- build-101
- build-102
- build-103

For reliable deployments, immutable release tags or digest-pinned references are preferable to relying only on mutable tags such as latest.

## 11. Public vs Private Registries

| Feature | Public Registry | Private Registry |
|---|---|---|
| Accessibility | Public images are accessible to everyone | Restricted access |
| Image visibility | Public | Controlled |
| Typical usage | Open-source images | Internal company images |
| Security controls | Publisher and image verification | Authentication and authorization |
| Examples | Public Docker Hub repositories | ECR, ACR, private registries |

## 12. Registry Authentication and Security

Registries may require authentication before users can access private repositories or upload images.

Important security practices include:

- Use authentication for private images.
- Apply least-privilege access.
- Avoid storing credentials in Dockerfiles.
- Use secure credential storage.
- Scan images for vulnerabilities.
- Verify image publishers.
- Use trusted base images.
- Pin critical image references by digest.
- Implement image signing and verification where supported.

## 13. Docker Registries in CI/CD Pipelines

Registries are important components of automated software delivery.

A typical CI/CD pipeline works as follows:

1. Developer pushes application code.
2. CI/CD system starts a build.
3. Docker image is generated.
4. Automated tests are executed.
5. Image is tagged with a release identifier.
6. Image is pushed to a registry.
7. Deployment infrastructure pulls the image.
8. The application is deployed.

This workflow allows development teams to distribute consistent application artifacts between environments.

## 14. Cloud Container Registries

Organizations commonly use cloud-managed registries.

### Amazon Elastic Container Registry

Amazon ECR is AWS's managed container image registry.

It integrates with AWS infrastructure and supports private image repositories.

### Azure Container Registry

Azure Container Registry is Microsoft's managed container registry service.

It supports storing and distributing container images within Azure environments.

### Google Artifact Registry

Google Artifact Registry supports storing and managing container images and other software artifacts.

## 15. Engineering Considerations

When selecting and operating a registry, consider:

- Storage capacity.
- Image retention policies.
- Authentication and authorization.
- Network connectivity.
- Image vulnerability scanning.
- Image signing and provenance.
- Availability and backup.
- CI/CD integration.
- Image versioning.
- Cost management.

## 16. Real-World Applications

Docker registries are commonly used for:

- Application image distribution.
- Microservice deployment.
- CI/CD pipelines.
- Cloud-native applications.
- Enterprise application releases.
- Development team collaboration.
- Kubernetes image distribution.

## 17. Key Takeaways

A Docker Registry provides a centralized mechanism for storing and distributing container images.

Docker Hub and cloud-managed registries allow developers and DevOps engineers to share application images across different environments.

Understanding registries, repositories, image tags, authentication, and image versioning is essential for building reliable CI/CD and container deployment workflows.
