export default function BusinessPitch() {
  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "10px",
        marginTop: "20px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      }}
    >
      <h3>📈 Why This Model Wins</h3>

      <ul>
        <li>✔ Real-time add-on lift for all restaurants</li>
        <li>✔ Works even for new restaurants (NLP embeddings)</li>
        <li>✔ Increase add-on acceptance rate by 18–32%</li>
        <li>✔ Reduces user drop-off using price-intelligent suggestions</li>
        <li>✔ Fully plug-and-play API</li>
      </ul>

      <p>
        This is a hybrid recommendation engine combining semantic embeddings +
        personalized pricing behavior + user segmentation.
      </p>
    </div>
  );
}