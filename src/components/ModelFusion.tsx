interface FusionProps {
  semanticScore: number;
  priceAffinity: number;
  userSegmentWeight: number;
}

export default function ModelFusion({
  semanticScore,
  priceAffinity,
  userSegmentWeight,
}: FusionProps) {
  return (
    <div
      style={{
        background: "white",
        padding: "16px",
        borderRadius: "10px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.12)",
        marginTop: "20px",
      }}
    >
      <h3>🔗 3-Model Fusion Engine</h3>

      <p>How the system decides recommendations:</p>
      <ul>
        <li>📌 Semantic Similarity Score: <b>{semanticScore}</b></li>
        <li>💰 Price Affinity (Budget Match): <b>{priceAffinity}</b></li>
        <li>🧍 Segment Weight (User Type): <b>{userSegmentWeight}</b></li>
      </ul>

      <p>
        <b>Final Weighted Score =</b>  
        {`(${semanticScore} * 0.5) + (${priceAffinity} * 0.3) + (${userSegmentWeight} * 0.2)`}  
      </p>
    </div>
  );
}