# 05 — Docker Container Lifecycle

## 1. Introduction

Container lifecycle management describes the different states a container passes through from creation to removal.

Understanding the lifecycle is important for operating containerized applications, automating deployments, and troubleshooting application failures.

Docker provides lifecycle operations that allow containers to be created, started, stopped, restarted, paused, and removed.

## 2. What Is a Container Lifecycle?

A container lifecycle represents the sequence of states and transitions associated with a container.

A container is created from an image and can then be started to execute its configured process.

Depending on its execution and management operations, the container may transition between different states.

## 3. Major Container States

### Created

The container has been created but its primary process has not started.

Its configuration and required container resources have been prepared.

### Running

The container's primary process is executing.

The application inside the container is active.

### Paused

The processes inside the container are temporarily suspended.

The container remains allocated but its processes do not continue normal execution.

### Restarting

The container is undergoing a restart operation.

### Exited

The container's primary process has terminated.

The container still exists and its metadata can be inspected.

### Dead

The container has entered a state where Docker cannot successfully manage or recover it through normal lifecycle operations.

## 4. Container Lifecycle Flow

```text
        IMAGE
          |
          v
       CREATED
          |
          v
       RUNNING
       /  |  \
      /   |   \
     v    v    v
  PAUSED EXITED RESTARTING
     |          |
     v          v
  RUNNING     RUNNING
                  |
                  v
                EXITED
                  |
                  v
                REMOVED
```

This is a conceptual diagram rather than a complete state-transition specification. Actual transitions depend on the operation and container condition.

## 5. Container Creation

Container creation establishes the container configuration and filesystem environment from an image.

The process includes:

- Selecting the image.
- Preparing the container filesystem.
- Configuring networking.
- Configuring environment variables.
- Applying resource and security settings.
- Preparing the container process.

A created container does not necessarily execute its application immediately.

## 6. Container Startup

During startup, Docker initiates the configured container process.

The application begins executing inside the container's isolated environment.

A container's running state depends on the execution of its primary process.

## 7. Container Execution

A running container executes its configured application or service.

Examples include:

- Web servers.
- Databases.
- Application APIs.
- Background workers.
- Message brokers.

A container generally remains running while its primary process continues executing.

## 8. Container Stopping

Stopping a container requests the termination of its primary process.

Docker normally sends a termination signal and waits for a configured grace period.

If the process does not terminate within that period, Docker may send a forceful kill signal.

Applications should handle termination signals correctly to support graceful shutdown.

## 9. Container Restarting

Restarting a container stops and starts it again.

Restart behavior may also be controlled using restart policies.

Restart policies are useful for applications that should recover automatically after unexpected termination or Docker daemon restarts, depending on the selected policy.

## 10. Container Removal

Removing a container deletes the container instance and its associated writable container layer.

Important distinction:

Removing a container does not automatically mean that every associated image or persistent volume is deleted.

Persistent storage should be managed separately.

## 11. Container Lifecycle and Application Reliability

Lifecycle management is important for production operations.

### Failure Recovery

Containers can be restarted when application processes fail.

### Deployment Updates

New application versions can be deployed using newly built images and replacement containers.

### Graceful Shutdown

Applications should handle termination signals and complete necessary cleanup operations.

### Health Monitoring

Container health checks can identify whether an application is functioning as expected.

### Operational Automation

CI/CD systems can automate container creation, deployment, replacement, and cleanup.

## 12. Restart Policies

Docker supports different restart policies.

| Policy | Description |
|---|---|
| no | Do not automatically restart |
| on-failure | Restart when the container exits with an error |
| always | Always attempt to restart |
| unless-stopped | Restart unless explicitly stopped |

Restart policies are useful for managing application availability, but they do not replace application health monitoring or orchestration.

## 13. Important Lifecycle Considerations

- A running container depends on its primary process.
- Stopping a container does not delete it.
- Removing a container is different from removing an image.
- Container writable-layer changes do not provide durable storage.
- Persistent data should use appropriate volumes or external storage.
- Restart policies do not fix application-level defects.
- Graceful shutdown is important for databases and stateful applications.

## 14. Real-World Applications

Container lifecycle operations are commonly used in:

- Application deployment.
- Microservice management.
- CI/CD automation.
- Application recovery.
- Development environments.
- Production troubleshooting.
- Container orchestration platforms.

## 15. Key Takeaways

Container lifecycle management describes how containers are created, executed, stopped, restarted, and removed.

Understanding lifecycle states and transitions helps DevOps engineers manage application deployments and troubleshoot container failures.
