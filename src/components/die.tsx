import type { DieType } from "@/lib/calc-distribution";

// Main face, light face, shadow, deep shadow.
export const colors = {
  4: ["#ff8286", "#ffb5a7", "#ef5363", "#ca4152"],
  6: ["#ffbb59", "#ffdc86", "#ff9041", "#ed6834"],
  8: ["#ffe163", "#fff399", "#ffbd31", "#f9992b"],
  10: ["#6edfc0", "#adf5cd", "#32c59f", "#17a791"],
  12: ["#79c6ff", "#b5eaff", "#50a0f6", "#427ad9"],
  20: ["#bd98ff", "#e6caff", "#a177ed", "#8558d6"],
};

const shapes = {
  4: ["M44 10 94 78 61 92 6 77Z", "M44 10 61 92 6 77Z", "M44 10 94 78 61 92Z"],
  6: [
    "M10 27 48 9 90 25 90 73 52 93 10 74Z",
    "M10 27 48 9 90 25 52 44Z",
    "M52 44 90 25 90 73 52 93Z",
  ],
  8: [
    "M50 5 93 56 50 95 7 56Z",
    "M50 5 27 65 7 56Z",
    "M50 5 93 56 73 65Z",
    "M7 56 27 65 73 65 93 56 50 95Z",
    "M27 65 50 95 73 65Z",
  ],
  10: [
    "M50 5 94 43 86 64 50 95 14 64 6 43Z",
    "M50 5 24 49 6 43Z",
    "M50 5 94 43 76 49Z",
    "M94 43 86 64 50 95 50 66 76 49Z",
    "M6 43 24 49 50 66 50 95 14 64Z",
  ],
  12: [
    "M50 5 82 17 95 52 76 84 50 95 24 84 5 52 18 17Z",
    "M18 17 50 5 82 17 77 42 50 23 23 42Z",
    "M82 17 95 52 76 84 67 73 77 42Z",
    "M24 84 33 73 67 73 76 84 50 95Z",
    "M18 17 23 42 33 73 24 84 5 52Z",
  ],
  20: [
    "M50 4 89 25 94 72 50 96 6 72 11 25Z",
    "M11 25 50 4 89 25 50 19Z",
    "M50 19 89 25 78 66Z",
    "M89 25 94 72 78 66Z M6 72 22 66 50 96Z M78 66 94 72 50 96Z",
    "M11 25 50 19 22 66Z M22 66 78 66 50 96Z",
  ],
};
const labels = {
  4: [33, 68, 29],
  6: [31, 73, 33],
  8: [50, 58, 27],
  10: [50, 53, 24],
  12: [50, 60, 28],
  20: [50, 61, 23],
};

export function Die({ sides }: { sides: DieType }) {
  const [x, y, size] = labels[sides];
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      stroke="currentColor"
      strokeLinejoin="round"
      strokeWidth="2.6"
    >
      {shapes[sides].map((d, i) => (
        <path key={d} d={d} fill={colors[sides][i === 4 ? 2 : i]} />
      ))}
      <path d={shapes[sides][0]} fill="none" strokeWidth="4" />
      {sides === 6 && (
        <g fill="currentColor" stroke="none">
          <ellipse cx="50" cy="26" rx="7" ry="4" />
          <ellipse cx="64" cy="71" rx="4" ry="5" />
          <ellipse cx="78" cy="47" rx="4" ry="5" />
        </g>
      )}
      <text
        x={x}
        y={y}
        fontSize={size}
        fill="currentColor"
        stroke="none"
        textAnchor="middle"
        transform={sides === 6 ? "translate(0 -11) skewY(20)" : undefined}
      >
        {sides}
      </text>
    </svg>
  );
}
