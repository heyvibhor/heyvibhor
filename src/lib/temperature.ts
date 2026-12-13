export function probabilities(scores: number[], temperature: number) {
  const peak = Math.max(...scores);
  const weights = scores.map((score) => Math.exp((score - peak) / temperature));
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  return weights.map((weight) => weight / total);
}
