import { useState } from "react";
import "./App.css";

function App() {
  const [status, setStatus] = useState("");

  const handleDownload = async () => {
    setStatus("Processing...");
    try {
      const res = await fetch("http://localhost:3000/api/xmlToJson", {
        method: "POST",
      });
      if (!res.ok) throw new Error("Failed to fetch JSON");

      const data = await res.json();

      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
      a.download = "output.json";
      a.click();

      setStatus("Downloaded ✅");
    } catch (err) {
      setStatus("Error: " + err.message);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: 50 }}>
      <h1>XML → JSON Parser</h1>
      <button onClick={handleDownload} style={{ padding: "10px 20px", fontSize: 16 }}>
        Convert & Download
      </button>
      <p>{status}</p>
    </div>
  );
}

export default App;
