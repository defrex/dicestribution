import type { RollDistribution } from "./calc-distribution";

type Bucket = {
  low: number;
  high: number;
  probability: number;
};

export function simplifyDistribution(
  distribution: RollDistribution,
  maxBuckets: number,
): Bucket[] {
  // Dice totals are nonnegative integer keys, enumerated in ascending order.
  const totals = Object.keys(distribution).map(Number);
  const min = totals[0];
  const span = totals[totals.length - 1] - min;
  const last = Math.min(maxBuckets, totals.length) - 1;
  const buckets: Bucket[] = [];

  for (const total of totals) {
    // Multiply before dividing so exact halfway totals round to the upper bar.
    const index = span ? Math.round(((total - min) * last) / span) : 0;
    const bucket = (buckets[index] ??= {
      low: total,
      high: total,
      probability: 0,
    });
    bucket.high = total;
    bucket.probability += distribution[total];
  }

  return buckets.filter(Boolean);
}
