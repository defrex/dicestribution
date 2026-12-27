import assert from "node:assert/strict";
import test from "node:test";
import { calcDistribution } from "../src/lib/calc-distribution.ts";
import { simplifyDistribution } from "../src/lib/shrink-distribution.ts";

test("2d6 keeps one bar per total with the expected probabilities", () => {
  const bars = simplifyDistribution(calcDistribution({ 6: 2 }), 64);
  const counts = [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1];
  assert.equal(bars.length, counts.length);
  bars.forEach(({ low, high, probability }, index) => {
    assert.equal(low, index + 2);
    assert.equal(high, low);
    assert.ok(Math.abs(probability - counts[index] / 36) < 1e-12);
  });
});

test("22d20 tooltip ranges cover each total once with the correct mass", () => {
  const distribution = calcDistribution({ 20: 22 });
  const bars = simplifyDistribution(distribution, 64);
  assert.equal(bars.length, 64);
  // 231 falls exactly halfway between the two center bars.
  assert.equal(bars[31].high, 230);
  assert.equal(bars[32].low, 231);

  let next = 22;
  for (const { low, high, probability } of bars) {
    assert.equal(low, next);
    let expected = 0;
    for (; next <= high; next++) expected += distribution[next];
    assert.equal(probability, expected);
  }
  assert.equal(next, 441);
});
