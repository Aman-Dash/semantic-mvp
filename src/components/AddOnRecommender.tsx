import { useState } from "react";
import { menuItems } from "../data/menu";
import { getRecommendationsAPI } from "../api/recommend";

export default function AddOnRecommender() {
  const [selectedItem, setSelectedItem] = useState<number | null>(null);
  const [cartTotal, setCartTotal] = useState(0);
  const [userAvgSpend, setUserAvgSpend] = useState(250);
  const [userSegment, setUserSegment] = useState("balanced");

  const recommendations =
    selectedItem !== null
      ? getRecommendationsAPI({
          selectedItemId: selectedItem,
          cartTotal,
          userAvgSpend,
          userSegment: userSegment as any,
        })
      : [];

  return (
    <div style={{ padding: 20, maxWidth: 600 }}>
      <h2>AI Add-On Recommendation System</h2>

      <div style={{ marginTop: 20 }}>
        <label>Select a dish:</label>
        <select
          onChange={(e) => setSelectedItem(Number(e.target.value))}
          style={{ marginLeft: 10 }}
        >
          <option>Choose item</option>
          {menuItems.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>
      </div>

      <div style={{ marginTop: 20 }}>
        <label>Cart Total: </label>
        <input
          type="number"
          value={cartTotal}
          onChange={(e) => setCartTotal(Number(e.target.value))}
        />
      </div>

      <div style={{ marginTop: 20 }}>
        <label>User Avg Spend: </label>
        <input
          type="number"
          value={userAvgSpend}
          onChange={(e) => setUserAvgSpend(Number(e.target.value))}
        />
      </div>

      <div style={{ marginTop: 20 }}>
        <label>User Segment: </label>
        <select
          value={userSegment}
          onChange={(e) => setUserSegment(e.target.value)}
        >
          <option value="budget">Budget</option>
          <option value="balanced">Balanced</option>
          <option value="premium">Premium</option>
        </select>
      </div>

      <h3 style={{ marginTop: 30 }}>AI Recommendations</h3>

      <ul>
        {recommendations.map((m) => (
          <li key={m.id} style={{ marginBottom: 10 }}>
            <strong>
              {m.name} — ₹{m.price}
            </strong>
            <br />
            <small style={{ color: "gray" }}>
              Reasons: {m.reasons.join(", ")}
            </small>
          </li>
        ))}
      </ul>
    </div>
  );
}