
# Docker Networking – Complete Guide

## 1. Introduction to Docker Networking

Docker Networking allows containers to communicate with:

- Other containers.
- The Docker host machine.
- External networks.
- Internet services.
- Applications running outside Docker.

Networking is essential when multiple containers work together as a single application.

### Example

Consider an application with three services:

- Frontend
- Backend
- Database

```text
             USER
               |
               v
          FRONTEND
               |
               v
           BACKEND
               |
               v
           DATABASE
```

Each service runs inside its own container.

Docker networking provides communication between these containers.

---

## 2. Docker Networking Architecture

Docker Engine provides networking capabilities through its networking components.

Important components:

| Component | Purpose |
|---|---|
| Docker Network | Provides connectivity between containers |
| Network Driver | Defines networking behavior |
| Bridge Network | Connects containers on a local Docker host |
| Overlay Network | Connects containers across multiple Docker hosts |
| Port Mapping | Exposes container ports through host ports |
| Embedded DNS | Resolves container and service names on user-defined networks |
| IPAM | Manages IP address allocation |

### Architecture

```text
              DOCKER HOST
                   |
          -------------------
          |   Docker Engine  |
          -------------------
                   |
          -------------------
          | Docker Networking|
          -------------------
                   |
          -------------------
          |   Network Driver |
          -------------------
                   |
          -------------------
          |  Docker Network  |
          -------------------
              /         \
             /           \
       Container A    Container B
```

---

## 3. Docker Network Drivers

Docker provides different network drivers for different requirements.

The main network drivers are:

1. Bridge
2. Host
3. None
4. Overlay
5. Macvlan
6. IPvlan

---

## 3.1 Bridge Network

### Definition

Bridge is the default network driver for standalone containers on a typical Linux Docker Engine.

It allows containers on the same bridge network to communicate.

Docker provides:

- Default bridge network.
- User-defined bridge networks.

### Architecture

```text
              DOCKER HOST
                   |
             BRIDGE NETWORK
                   |
           -------------------
           |                 |
       Container A       Container B
           |                 |
        172.18.0.2       172.18.0.3
```

### List Networks

```bash
docker network ls
```

### Create a Bridge Network

```bash
docker network create \
  --driver bridge \
  my-network
```

### Inspect Network

```bash
docker network inspect my-network
```

### Run Container A

```bash
docker run -dit \
  --name app1 \
  --network my-network \
  ubuntu:24.04
```

### Run Container B

```bash
docker run -dit \
  --name app2 \
  --network my-network \
  ubuntu:24.04
```

### Install ping in the containers

```bash
docker exec app1 apt-get update

docker exec app1 apt-get install -y iputils-ping
```

### Test Container Communication

```bash
docker exec app1 ping -c 3 app2
```

The container can resolve the name app2 through Docker's embedded DNS because both containers are connected to the same user-defined bridge.

### Important

The default bridge and user-defined bridge are not identical.

User-defined bridges provide automatic DNS resolution by container name and better network isolation.

---

## 3.2 Host Network

### Definition

Host networking allows a container to use the host's network namespace.

The container does not get its own separate network namespace in the usual bridge-network sense.

### Architecture

```text
          HOST MACHINE
                |
          HOST NETWORK
                |
          --------------
          | Container  |
          | Application|
          --------------
```

### Example

```bash
docker run -d \
  --name nginx-host \
  --network host \
  nginx:alpine
```

In this mode, Nginx listens directly on the host network.

You generally do not use -p port mapping with host networking.

### Use cases

- Certain network-intensive workloads.
- Applications that need direct host network access.
- Specialized monitoring and networking tools.

### Limitation

Port conflicts can occur because the container shares the host's network namespace.

Linux and Docker Desktop may have different host-networking behavior.

---

## 3.3 None Network

### Definition

The none driver disables normal container networking.

The container has no external network connectivity through Docker networking.

### Example

```bash
docker run -dit \
  --name isolated-container \
  --network none \
  ubuntu:24.04
```

Inspect:

```bash
docker inspect isolated-container
```

### Use cases

- Isolated processing.
- Security-sensitive workloads.
- Applications that do not require network connectivity.

---

## 3.4 Overlay Network

### Definition

An overlay network allows containers running on different Docker hosts to communicate through a virtual network.

It is commonly associated with Docker Swarm services.

### Architecture

```text
              OVERLAY NETWORK
                     |
          -----------------------
          |                     |
       HOST 1                 HOST 2
          |                     |
      Container A          Container B
          |                     |
          -----------------------
```

### Create Overlay Network

For Docker Swarm:

```bash
docker swarm init
```

Create:

```bash
docker network create \
  --driver overlay \
  --attachable \
  my-overlay
```

### Use cases

- Multi-host container communication.
- Distributed applications.
- Docker Swarm deployments.

### Important

An overlay network requires a Swarm-enabled setup for normal Docker Engine usage.

Other orchestration systems, such as Kubernetes, provide their own networking models.

---

## 3.5 Macvlan Network

### Definition

Macvlan allows containers to appear as separate devices on the physical network with their own MAC addresses.

### Architecture

```text
          PHYSICAL NETWORK
                  |
             ROUTER / SWITCH
                  |
             DOCKER HOST
                  |
               MACVLAN
              /       \
             /         \
       Container A   Container B
        MAC A          MAC B
```

### Create Macvlan Network

Example for a Linux host with an appropriate parent interface:

```bash
docker network create \
  -d macvlan \
  --subnet=192.168.1.0/24 \
  --gateway=192.168.1.1 \
  -o parent=eth0 \
  macvlan-net
```

The subnet, gateway and interface must match the actual network.

### Use cases

- Legacy applications.
- Network appliances.
- Applications requiring direct LAN identity.

---

## 3.6 IPvlan Network

### Definition

IPvlan provides container network connectivity using IP addresses while sharing the parent's MAC address.

It is an alternative to Macvlan.

### Macvlan vs IPvlan

| Feature | Macvlan | IPvlan |
|---|---|---|
| MAC addresses | Separate MAC per endpoint | Shared parent MAC |
| IP addresses | Separate | Separate |
| Network integration | Physical LAN integration | Physical LAN integration |
| Common use | Legacy network integration | Network-scale deployments |

---

## 4. Docker Port Mapping

### Definition

Port mapping connects a host machine port to a port inside a container.

### Syntax

```bash
docker run -p HOST_PORT:CONTAINER_PORT image
```

### Example

```bash
docker run -d \
  --name nginx-app \
  -p 8080:80 \
  nginx:alpine
```

Explanation:

| Port | Meaning |
|---|---|
| 8080 | Host port |
| 80 | Container port |

Architecture:

```text
          USER
            |
            v
      localhost:8080
            |
            v
       HOST MACHINE
            |
            v
      DOCKER PORT MAP
            |
            v
      CONTAINER PORT 80
            |
            v
          NGINX
```

Access:

```text
http://localhost:8080
```

### Bind to a specific host IP

```bash
docker run -d \
  -p 127.0.0.1:8080:80 \
  nginx:alpine
```

This binds the published port to the host's loopback interface.

---

## 5. Container-to-Container Communication

Containers on the same user-defined bridge network can communicate using container names.

Example:

```text
          USER
            |
            v
         FRONTEND
            |
            v
         BACKEND
            |
            v
         DATABASE
```

Suppose:

- Frontend listens on 3000.
- Backend listens on 5000.
- Database listens on 5432.

The frontend can access the backend using:

```text
http://backend:5000
```

The backend can connect to PostgreSQL using:

```text
postgresql://db:5432
```

Here, backend and db are Docker network DNS names, assuming those service names are available on their shared network.

### Important

Container-to-container communication normally uses container ports, not published host ports.

---

## 6. Docker Embedded DNS

Docker provides embedded DNS for containers attached to user-defined networks.

Example:

```bash
docker network create app-network
```

Run:

```bash
docker run -dit \
  --name app1 \
  --network app-network \
  ubuntu:24.04
```

Run another container:

```bash
docker run -dit \
  --name app2 \
  --network app-network \
  ubuntu:24.04
```

From app1, app2 can be resolved by its name.

```bash
docker exec app1 getent hosts app2
```

This avoids hardcoding container IP addresses.

Container IP addresses can change when containers are recreated, so service-name communication is generally preferable.

---

## 7. Docker Network Management Commands

### List networks

```bash
docker network ls
```

### Create network

```bash
docker network create my-network
```

### Inspect network

```bash
docker network inspect my-network
```

### Connect container

```bash
docker network connect my-network app1
```

### Disconnect container

```bash
docker network disconnect my-network app1
```

### Remove network

```bash
docker network rm my-network
```

### Remove unused networks

```bash
docker network prune
```

### Check container IP address

```bash
docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' app1
```

---

## 8. Docker Network Security

Best practices:

1. Use separate networks for different application tiers.
2. Avoid exposing database ports unnecessarily.
3. Use user-defined bridge networks.
4. Publish only required application ports.
5. Restrict access to sensitive services.
6. Use network segmentation.
7. Avoid unnecessary host networking.
8. Use firewall rules and host security controls.
9. Use encrypted communication where required.
10. Review network membership regularly.

---

## 9. Practical Exercises

| No. | Exercise |
|---|---|
| 1 | List Docker networks |
| 2 | Inspect the default bridge |
| 3 | Create a custom bridge |
| 4 | Connect two containers |
| 5 | Test communication using container names |
| 6 | Understand port mapping |
| 7 | Run Nginx with host port mapping |
| 8 | Create a none network container |
| 9 | Connect an existing container to another network |
| 10 | Disconnect a container |
| 11 | Inspect container IP addresses |
| 12 | Create an overlay network using Swarm |
| 13 | Understand Macvlan |
| 14 | Understand IPvlan |
| 15 | Build a multi-container application network |

---

## 10. Interview Questions

1. What is Docker networking?
2. What is a bridge network?
3. What is the difference between default bridge and user-defined bridge?
4. What is host networking?
5. What is a none network?
6. What is an overlay network?
7. What is Macvlan?
8. What is IPvlan?
9. What is port mapping?
10. How do containers communicate?
11. What is Docker embedded DNS?
12. Why should we avoid hardcoding container IP addresses?
13. How do you inspect Docker network configuration?
14. How do you connect an existing container to a network?
15. How does Docker networking help microservices?

---

## 11. Official Documentation

- Docker Networking: https://docs.docker.com/engine/network/
- Bridge Driver: https://docs.docker.com/engine/network/drivers/bridge/
- Host Driver: https://docs.docker.com/engine/network/drivers/host/
- Overlay Driver: https://docs.docker.com/engine/network/drivers/overlay/
- Macvlan Driver: https://docs.docker.com/engine/network/drivers/macvlan/

---

## Learning Objective

After completing this topic, we should be able to:

- Understand Docker network architecture.
- Explain different Docker network drivers.
- Create and manage Docker networks.
- Configure port mapping.
- Understand container-to-container communication.
- Use Docker embedded DNS.
- Troubleshoot container connectivity.
- Design network segmentation for multi-container applications.
