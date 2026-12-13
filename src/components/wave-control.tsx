"use client";
import { useState } from "react";
import { Mesh } from "./mesh";
export function WaveControl() {
  const [value, setValue] = useState(78);
  return (
    <div className="mx-auto max-w-md py-6">
      <Mesh height={value} />
      <label className="flex items-center gap-4 mt-4">
        Amplitude{" "}
        <input
          className="grow min-w-0"
          type="range"
          min="0"
          max="100"
          value={value}
          onChange={(e) => setValue(e.target.valueAsNumber)}
        />
        <output>{value}</output>
      </label>
    </div>
  );
}
