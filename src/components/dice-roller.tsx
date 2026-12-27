"use client";

import { useState } from "react";
import { Dice5, Minus, RotateCcw } from "lucide-react";
import { calcDistribution, DieCount, DieType } from "@/lib/calc-distribution";
import { colors, Die } from "./die";
import { DistributionBarChart } from "./distribution-chart";

const empty: DieCount = { 4: 0, 6: 0, 8: 0, 10: 0, 12: 0, 20: 0 };
const types = Object.keys(empty).map(Number) as DieType[];

export function Dicestribution() {
  const [dice, setDice] = useState({ ...empty, 6: 2 });
  const selected = types.filter((type) => dice[type]);
  function change(type: DieType, by: number) {
    setDice((prev) => ({ ...prev, [type]: Math.max(0, prev[type] + by) }));
  }

  return (
    <main>
      <header>
        <h1>Dicestribution</h1>
        <p>Pick your dice and see the odds!</p>
      </header>
      <section className="tray" aria-label="Pick dice">
        {types.map((type) => (
          <div className="tile" key={type}>
            <button
              className="add"
              onClick={() => change(type, 1)}
              aria-label={`Add d${type}`}
            >
              <Die sides={type} />d{type}
            </button>
            {dice[type] > 0 && (
              <>
                <span className="count" style={{ background: colors[type][0] }}>
                  × {dice[type]}
                </span>
                <button
                  className="remove"
                  aria-label={`Remove one d${type}, ${dice[type]} selected`}
                  onClick={(event) => {
                    if (dice[type] === 1) {
                      event.currentTarget.parentElement
                        ?.querySelector<HTMLButtonElement>(".add")
                        ?.focus({ preventScroll: true });
                    }
                    change(type, -1);
                  }}
                >
                  <span style={{ background: colors[type][0] }}>
                    <Minus size={19} strokeWidth={4} />
                  </span>
                </button>
              </>
            )}
          </div>
        ))}
      </section>
      <section className="board" aria-label="Probability distribution">
        <div className="toolbar">
          <h2>
            <Dice5 strokeWidth={2.6} /> Your roll
          </h2>
          <div className="formula" aria-live="polite">
            {selected.length
              ? selected.map((type, i) => (
                  <span key={type}>
                    {i > 0 && " + "}
                    <b style={{ background: colors[type][1] }}>
                      {dice[type]}d{type}
                    </b>
                  </span>
                ))
              : "No dice yet"}
          </div>
          <button
            className="reset"
            onClick={() => setDice(empty)}
            disabled={!selected.length}
          >
            <RotateCcw size={17} strokeWidth={3} /> Reset
          </button>
        </div>
        {selected.length ? (
          <DistributionBarChart distribution={calcDistribution(dice)} />
        ) : (
          <div className="blank">
            <Die sides={20} />
            Pick a die to see your odds!
          </div>
        )}
      </section>
    </main>
  );
}
