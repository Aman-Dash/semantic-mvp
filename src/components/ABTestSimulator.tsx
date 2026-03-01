import { useState } from "react";

export default function ABTestSimulator() {
  const [groupA, setGroupA] = useState(32);
  const [groupB, setGroupB] = useState(47);

  const total = groupA + groupB;

  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        marginTop: "20px",
        borderRadius: "10px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      }}
    >
      <h3>🧪 A/B Test Simulator</h3>
      <p>Simulate acceptance rate difference between models</p>

      <label>Group A Accepts:</label>
      <input
        type="number"
        value={groupA}
        onChange={(e) => setGroupA(Number(e.target.value))}
      />

      <label style={{ marginLeft: "20px" }}>Group B Accepts:</label>
      <input
        type="number"
        value={groupB}
        onChange={(e) => setGroupB(Number(e.target.value))}
      />

      <p style={{ marginTop: "15px" }}>
        📊 A Acceptance Rate: <b>{((groupA / total) * 100).toFixed(1)}%</b>
      </p>
      <p>
        📊 B Acceptance Rate: <b>{((groupB / total) * 100).toFixed(1)}%</b>
      </p>

      <h4>
        Winner:{" "}
        {groupA > groupB ? "Model A (Old Recommendations)" : "Model B (New AI Model)"}
      </h4>
    </div>
  );
}