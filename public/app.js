document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("fetchUsers").addEventListener("click", async () => {
    const resultDiv = document.getElementById("result");
    resultDiv.innerHTML = "Loading users...";

    try {
      const start = performance.now();
      const response = await fetch("/api/users");
      const users = await response.json();
      const end = performance.now();

      let html = `<h3>Users (${(end - start).toFixed(2)}ms)</h3>`;
      html += '<ul class="user-list">';

      users.forEach((user) => {
        html += `<li>${user.name} (${user.email})</li>`;
      });

      html += "</ul>";
      resultDiv.innerHTML = html;
    } catch (error) {
      resultDiv.innerHTML = `<p>Error: ${error.message}</p>`;
    }
  });

  document.getElementById("computeFib").addEventListener("click", async () => {
    const resultDiv = document.getElementById("result");
    const n = document.getElementById("fibNumber").value;

    resultDiv.innerHTML = `Computing Fibonacci(${n})...`;

    try {
      const start = performance.now();
      const response = await fetch(`/api/compute/${n}`);
      const data = await response.json();
      const end = performance.now();

      resultDiv.innerHTML = `<h3>Fibonacci(${n}) = ${data.result}</h3>
                                  <p>Computation time: ${(end - start).toFixed(
                                    2
                                  )}ms</p>`;
    } catch (error) {
      resultDiv.innerHTML = `<p>Error: ${error.message}</p>`;
    }
  });

  document.getElementById("healthCheck").addEventListener("click", async () => {
    const resultDiv = document.getElementById("result");
    resultDiv.innerHTML = "Checking health...";

    try {
      const response = await fetch("/health");
      const data = await response.json();

      resultDiv.innerHTML = `<h3>Health Status: ${data.status}</h3>
                                  <p>Timestamp: ${new Date(
                                    data.timestamp
                                  ).toLocaleString()}</p>`;
    } catch (error) {
      resultDiv.innerHTML = `<p>Error: ${error.message}</p>`;
    }
  });
});
