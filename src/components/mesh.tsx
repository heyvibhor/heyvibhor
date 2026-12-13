export function Mesh({ height = 78 }: { height?: number }) {
  function point(i: number, j: number) {
    const x = i / 24 - 0.5,
      y = j / 24 - 0.5;
    const wave = Math.sin(6 * x + 2 * y) * Math.cos(4 * y) * height;
    return [230 + (x - y) * 193, 180 + (x + y) * 104 - wave]
      .map((n) => n.toFixed(1))
      .join(",");
  }
  const lines = Array.from({ length: 25 }, (_, i) => i);
  return (
    <svg viewBox="0 0 460 360" className="w-full" aria-hidden="true">
      <defs>
        <pattern id="dots" width="15" height="15" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="5" r=".9" fill="currentColor" opacity=".25" />
        </pattern>
      </defs>
      <rect width="460" height="360" fill="url(#dots)" />
      <path
        d="M5 10h10m-5 -5v10M445 10h10m-5 -5v10M5 350h10m-5 -5v10M445 350h10m-5 -5v10"
        stroke="currentColor"
      />
      <path
        d={lines
          .map(
            (i) =>
              "M" +
              lines.map((j) => point(i, j)).join(" ") +
              "M" +
              lines.map((j) => point(j, i)).join(" "),
          )
          .join("")}
        fill="none"
        stroke="#fa541c"
        strokeWidth="1.5"
      />
    </svg>
  );
}
