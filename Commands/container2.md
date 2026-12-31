
<h2>2. Listing Docker Containers</h2>

<strong>Concept:</strong> Docker provides commands to list and inspect containers based on their current lifecycle state.

<p>
Container listing commands help DevOps engineers identify running,
stopped and previously created containers. They also provide
information about container IDs, images, status, ports and names.
</p>

<hr>

<h3>1. docker ps</h3>

<strong>Purpose:</strong> Lists all currently running containers.

<p>
This command displays active containers along with their
container ID, image, command, creation time, status,
port mappings and container names.
It is commonly used to monitor running containers.
</p>

<div>
  <img width="900" alt="Docker PS"
  src="YOUR_SCREENSHOT_URL" />
</div>

<hr>

<h3>2. docker ps -a</h3>

<strong>Purpose:</strong> Lists all containers, including stopped containers.

<p>
Unlike docker ps, this command displays both running and
stopped containers. It helps administrators understand
the complete container inventory on a Docker host.
</p>

<div>
  <img width="900" alt="Docker PS All"
  src="YOUR_SCREENSHOT_URL" />
</div>

<hr>

<h3>3. docker ps -q</h3>

<strong>Purpose:</strong> Displays only container IDs.

<p>
The -q option provides a quiet output containing only
container IDs instead of detailed container information.
It is useful when passing container IDs to other
Docker commands and automation scripts.
</p>

<div>
  <img width="900" alt="Docker PS Quiet"
  src="YOUR_SCREENSHOT_URL" />
</div>

<hr>

<h3>4. docker ps -s</h3>

<strong>Purpose:</strong> Displays container sizes.

<p>
This command displays container information along with
the size of the writable layer and virtual size.
It helps administrators understand the storage
consumption associated with containers.
</p>

<div>
  <img width="900" alt="Docker PS Size"
  src="YOUR_SCREENSHOT_URL" />
</div>

<hr>

<h3>5. docker ps --no-trunc</h3>

<strong>Purpose:</strong> Displays complete container information without truncation.

<p>
By default, Docker shortens certain output fields,
such as container IDs and commands, to improve readability.
The --no-trunc option displays their complete values,
which is useful for detailed inspection.
</p>

<div>
  <img width="900" alt="Docker PS No Trunc"
  src="YOUR_SCREENSHOT_URL" />
</div>

<hr>

<h3>Key Learnings</h3>

<ul>
  <li><strong>docker ps:</strong> Lists running containers.</li>
  <li><strong>docker ps -a:</strong> Lists all containers.</li>
  <li><strong>docker ps -q:</strong> Displays only container IDs.</li>
  <li><strong>docker ps -s:</strong> Displays container storage sizes.</li>
  <li><strong>docker ps --no-trunc:</strong> Displays complete output.</li>
</ul>

<hr>
