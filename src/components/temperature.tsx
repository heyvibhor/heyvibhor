"use client";
import { useState } from "react";
import { probabilities } from "@/lib/temperature";

const words = ["faster", "simpler", "better", "stranger"];
export function Temperature() {
  const [value, setValue] = useState(1);
  const odds = probabilities([3, 2.4, 2, 0.6], value);
  return (
    <div className="my-8 border rounded-xl p-5">
      <strong>The next release will be…</strong>
      <div className="grid gap-2 my-6">
        {words.map((word, i) => (
          <div
            key={word}
            className="grid grid-cols-[5rem_1fr_4rem] gap-2 items-center text-sm"
          >
            {word}
            <div className="h-3 bg-neutral-500/15 rounded">
              <div
                className="h-full bg-orange-600 rounded"
                style={{ width: odds[i] * 100 + "%" }}
              />
            </div>
            <span className="text-right tabular-nums">
              {(odds[i] * 100).toFixed(1)}%
            </span>
          </div>
        ))}
      </div>
      <label className="text-base flex justify-between" htmlFor="temperature">
        Temperature <output>{value.toFixed(1)}</output>
      </label>
      <input
        id="temperature"
        className="w-full"
        type="range"
        min=".1"
        max="2"
        step=".1"
        value={value}
        onChange={(e) => setValue(e.target.valueAsNumber)}
      />
    </div>
  );
}
