import { menuItems } from "../data/menu";
import { generateEmbedding, cosineSimilarity } from "../lib/embeddings";
import { computePriceAffinity } from "../lib/priceAffinity";

export interface RecommendInput {
  selectedItemId: number;
  cartTotal: number;
  userAvgSpend: number;
  userSegment: "budget" | "premium" | "balanced";
}

export function getRecommendationsAPI(input: RecommendInput) {
  const { selectedItemId, cartTotal, userAvgSpend, userSegment } = input;

  const base = menuItems.find((m) => m.id === selectedItemId);
  if (!base) return [];

  const baseEmbed = generateEmbedding(base.name);
  const affinity = computePriceAffinity(cartTotal, userAvgSpend);

  return menuItems
    .filter((m) => m.id !== selectedItemId)
    .map((m) => {
      const emb = generateEmbedding(m.name);
      const sim = cosineSimilarity(baseEmbed, emb);

      let boost = 0;
      let reason = [];

      if (sim > 0.3) {
        boost += 0.15;
        reason.push("Similar dish");
      }

      if (userSegment === "budget" && m.price < base.price) {
        boost += 0.2;
        reason.push("Budget-friendly");
      }

      if (userSegment === "premium" && m.price > base.price) {
        boost += 0.2;
        reason.push("Popular premium upgrade");
      }

      if (affinity < 1.0 && m.price < base.price) {
        boost += 0.1;
        reason.push("Price sensitivity detected");
      }

      return {
        ...m,
        score: sim + boost,
        reasons: reason,
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}