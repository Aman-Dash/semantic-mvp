import ModelFusion from "./components/ModelFusion";
import ABTestSimulator from "./components/ABTestSimulator";
import AnalyticsChart from "./components/AnalyticsChart";
import BusinessPitch from "./components/BusinessPitch";
import { useState } from "react";
import { recommendAddOns } from "./recommender";
import type { AddOn } from "./recommender";

export default function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<AddOn[]>([]);
  const [loading, setLoading] = useState(false);

  const handleRecommend = () => {
    setLoading(true);

    setTimeout(() => {
      const found = recommendAddOns(query);
      setResults(found);
      setLoading(false);
    }, 600);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "700px", margin: "auto" }}>
      <h1>Food Add-On Recommender</h1>

      <input
        type="text"
        placeholder="Enter dish name... e.g., Pizza, Burger, Pasta"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginTop: "10px",
          borderRadius: "8px",
          border: "1px solid #ddd",
        }}
      />

      <button
        onClick={handleRecommend}
        style={{
          marginTop: "12px",
          padding: "10px 20px",
          background: "#646cff",
          color: "white",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Recommend Add-ons
      </button>

      {loading && <p style={{ marginTop: "20px" }}>🔍 Finding best add-ons...</p>}

      {results.length > 0 && (
        <ul style={{ marginTop: "20px" }}>
          {results.map((item, i) => (
            <li
              key={i}
              style={{
                padding: "12px",
                background: "white",
                marginBottom: "10px",
                borderRadius: "8px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
              }}
            >
              <strong>{item.name}</strong>
              <br />
              <small>Type: {item.type}</small>
            </li>
          ))}
        </ul>
      )}

      {/* ⭐ Analytics & Model Sections ⭐ */}
      <ModelFusion
        semanticScore={82}
        priceAffinity={67}
        userSegmentWeight={74}
      />
      <ABTestSimulator />
      <AnalyticsChart />
      <BusinessPitch />
    </div>
  );
}