// Simple semantic vector generator using hashing (stand-in for NLP model)
export function generateEmbedding(text: string): number[] {
  const tokens = text.toLowerCase().split(" ");
  const vector = new Array(10).fill(0);

  tokens.forEach((t) => {
    let hash = 0;
    for (let i = 0; i < t.length; i++) {
      hash = (hash * 31 + t.charCodeAt(i)) % 1000;
    }
    vector[hash % 10] += 1;
  });

  return vector;
}

// cosine similarity (0–1)
export function cosineSimilarity(a: number[], b: number[]): number {
  const dot = a.reduce((sum, ai, i) => sum + ai * b[i], 0);
  const magA = Math.sqrt(a.reduce((s, ai) => s + ai * ai, 0));
  const magB = Math.sqrt(b.reduce((s, bi) => s + bi * bi, 0));
  if (magA === 0 || magB === 0) return 0;
  return dot / (magA * magB);
}