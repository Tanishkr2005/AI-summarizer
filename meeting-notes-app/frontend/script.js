async function generateSummary() {
  const transcript = document.getElementById("transcript").value;
  const instruction = document.getElementById("instruction").value;

  const response = await fetch("http://localhost:5000/summarize", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ transcript, instruction })
  });

  const data = await response.json();
  document.getElementById("result").innerText = data.summary || "Error generating summary.";
}
