import React from "react";
import { createRoot } from "react-dom/client";

function App() {
  const [msg, setMsg] = React.useState("Loading...");
  React.useEffect(() => {
    fetch("http://localhost:5000/api/health")
      .then(r => r.json())
      .then(d => setMsg(d.status))
      .catch(() => setMsg("Backend not reachable"));
  }, []);
  
  return (
    <div style={{ fontFamily: "sans-serif", padding: 24 }}>
      <h1>React + Node + Postgres (Docker)</h1>
      <p>Backend status: {msg}</p>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);