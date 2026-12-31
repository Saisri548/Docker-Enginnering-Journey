
<h2>1. Docker Container Creation</h2>

<strong>Purpose:</strong> Creates and starts a Docker container using a specified image.

<p>
A Docker container is a runnable instance of a Docker image.
Docker uses the image to create an isolated environment
with its own filesystem, networking and runtime configuration.
</p>

<h3>Command</h3>

<pre>
docker run -d --name web -p 8080:80 nginx
</pre>

<h3>Command Explanation</h3>

<ul>
  <li><strong>docker run:</strong> Creates and starts a container.</li>
  <li><strong>-d:</strong> Runs the container in detached mode.</li>
  <li><strong>--name web:</strong> Assigns a container name.</li>
  <li><strong>-p 8080:80:</strong> Maps host port 8080 to container port 80.</li>
  <li><strong>nginx:</strong> Specifies the Docker image.</li>
</ul>

<h3>Accessing the NGINX HTML File</h3>

<p>
The default NGINX HTML document is available inside
the container at:
</p>

<pre>
/usr/share/nginx/html/index.html
</pre>

<h3>Access the Container</h3>

<pre>
docker exec -it web bash
cd /usr/share/nginx/html
ls -l
cat index.html
</pre>

<h3>Modify the HTML Page</h3>

<pre>
echo '&lt;h1&gt;Welcome to Docker Learning!&lt;/h1&gt;' > index.html
</pre>

<p>
The updated webpage can be accessed through
http://localhost:8080.
</p>

<h3>Execution Screenshots</h3>

<!-- Add your actual terminal screenshots here -->

<div>
 <div>
  
  </div>
</div>

<div>
  
</div>

<div>
 
</div>

<hr>
