import React, { useState } from "react";
import { callWorker } from "./components/api.js";

export default function Dashboard() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCaptureLead = async () => {
    setLoading(true);
    const res = await callWorker("capture_lead_from_email", {
      id: "demo-id",
      from: "Lead Example <lead@example.com>",
      subject: "Demo Lead Email",
      snippet: "Hi, I’m looking to sell my home."
    });
    setResult(res);
    setLoading(false);
  };

  const handleDailySummary = async () => {
    setLoading(true);
    const res = await callWorker("daily_lead_summary");
    setResult(res);
    setLoading(false);
  };
  
  const handleFindPerson = async () => {
    setLoading(true);
    const res = await callWorker("find_person", {
      email: "bartjanroos@gmail.com"
    });
    setResult(res);
    setLoading(false);
};
  
  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Smart Agent Dashboard</h1>

      <button onClick={handleCaptureLead} disabled={loading}>
        Run: Capture Test Lead from Email
      </button>

      <button onClick={handleDailySummary} disabled={loading} style={{ marginLeft: "1rem" }}>
        Run: Daily Lead Summary
      </button>

      <button onClick={handleFindPerson} disabled={loading} style={{ marginLeft: "1rem" }}>
        Run: Find Person (bartjanroos@gmail.com)
      </button>
      
      {loading && <p>Loading...</p>}

      {result && (
        <pre
          style={{
            marginTop: "2rem",
            padding: "1rem",
            background: "#f0f0f0",
            borderRadius: "6px",
            whiteSpace: "pre-wrap"
          }}
        >
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
