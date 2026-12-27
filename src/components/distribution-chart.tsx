import { RollDistribution } from "@/lib/calc-distribution";
import { simplifyDistribution } from "@/lib/shrink-distribution";
import { colors } from "./die";

const palette = [20, 12, 10, 8, 6, 4] as const;

export function DistributionBarChart({
  distribution,
}: {
  distribution: RollDistribution;
}) {
  const buckets = simplifyDistribution(distribution, 64);
  const peak = Math.max(...buckets.map((bucket) => bucket.probability)) * 100;
  const step = [0.5, 1, 2, 2.5, 5, 10].find((n) => n * 4 >= peak) ?? 10;
  const last = buckets.length - 1;
  const tickStep = Math.ceil(buckets.length / 12);

  return (
    <figure>
      <div className="plot">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="gridline" style={{ bottom: i * 25 + "%" }}>
            <span>{i * step}%</span>
          </div>
        ))}
        {buckets.map(({ low, high, probability }, i) => {
          const percent = probability * 100;
          const color =
            palette[Math.round((10 * Math.min(i, last - i)) / last)];
          const label = low === high ? low : `${low}–${high}`;
          const detail = `${label} · ${percent < 0.01 ? "<0.01" : +percent.toFixed(2)}%`;
          return (
            <div key={i} className="column" tabIndex={0} aria-label={detail}>
              <div
                className="bar"
                style={{
                  height: (percent / (4 * step)) * 100 + "%",
                  background: colors[color][0],
                }}
              >
                <span
                  className="tip"
                  style={{
                    left: (i / last) * 100 + "%",
                    transform: `translateX(-${(i / last) * 100}%)`,
                  }}
                >
                  {detail}
                </span>
              </div>
              {(i === last || (i % tickStep === 0 && last - i >= tickStep)) && (
                <span className="tick">{Math.round((low + high) / 2)}</span>
              )}
            </div>
          );
        })}
      </div>
      <figcaption>Roll total</figcaption>
    </figure>
  );
}
