import { Bar } from "react-chartjs-2";

export default function AnalyticsChart() {
  const data = {
    labels: ["Semantic", "Price Match", "User Segment"],
    datasets: [
      {
        label: "Model Strength",
        data: [85, 70, 60],
      },
    ],
  };

  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        marginTop: "20px",
        borderRadius: "10px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        maxWidth: "600px",
      }}
    >
      <h3>📊 Model Contribution Breakdown</h3>
      <Bar data={data} />
    </div>
  );
}