
<h1>Docker Basics - Command Practice</h1>

<h2>1. docker --version</h2>

<strong>Purpose:</strong> Displays the installed Docker CLI version.

<p>This command verifies that Docker CLI is installed and accessible from the terminal. It provides a quick version check but does not confirm whether Docker Engine is running.</p>

<div>
  <img width="608" alt="Docker Version" src="https://github.com/user-attachments/assets/4142bae8-8de3-486b-af40-a8a5eed46e20" />
</div>

<hr>

<h2>2. docker info</h2>

<strong>Purpose:</strong> Displays detailed Docker Engine information.

<p>This command provides information about the Docker environment, including containers, images, storage drivers, plugins, runtime and system resources. It is useful for inspecting and troubleshooting Docker Engine.</p>

<div>
  <img width="899" alt="Docker Engine Information" src="https://github.com/user-attachments/assets/11068047-ccd7-4abd-b6cd-d436318e597a" />
</div>

<hr>

<h2>3. docker help</h2>

<strong>Purpose:</strong> Displays available Docker CLI commands.

<p>This command provides an overview of Docker commands and their usage. It helps users discover available operations and understand how to interact with Docker through the command line.</p>

<div>
  <img width="777" alt="Docker Help Commands" src="https://github.com/user-attachments/assets/daede394-5fed-4467-8d4b-90779107fa50" />
</div>

<hr>

<h2>4. docker image ls</h2>

<strong>Purpose:</strong> Lists locally available Docker images.

<p>This command displays downloaded images along with their repository names, tags, image IDs, creation times and sizes. It helps identify which images are available locally before creating containers.</p>

<div>
  <img width="716" alt="Docker Image List" src="https://github.com/user-attachments/assets/8ec473bb-7df2-429b-85fc-1c8ce6ddd402" />
</div>

<hr>

<h2>5. docker pull nginx</h2>

<strong>Purpose:</strong> Downloads the NGINX image from Docker Hub.

<p>Docker contacts the configured container registry, retrieves the requested image and stores it locally. This image can subsequently be used to create and run NGINX containers.</p>

<div>
  <img width="1127" alt="Docker Pull NGINX" src="https://github.com/user-attachments/assets/275ac8d9-7606-47f0-9266-0854d283df3f" />
</div>

<hr>

<h2>6. docker image rm my-nginx:v1</h2>

<strong>Purpose:</strong> Removes a specified Docker image tag.

<p>This command removes the local image reference identified by <code>my-nginx:v1</code>. Docker may refuse removal if the image is being used by an existing container.</p>

<div>
  <img width="805" alt="Docker Image Removal" src="https://github.com/user-attachments/assets/1a71dc9a-74c8-43c1-b531-b342e9622269" />
</div>

<hr>

<h2>Key Learnings</h2>

<ul>
  <li>Docker CLI provides commands to interact with Docker Engine.</li>
  <li>Docker images act as templates for creating containers.</li>
  <li>Docker registries store and distribute container images.</li>
  <li>Image management is an essential part of the container lifecycle.</li>
  <li>Docker CLI commands help administrators inspect and manage container environments.</li>
</ul>
