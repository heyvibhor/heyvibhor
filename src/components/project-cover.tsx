export function ProjectCover({ slug }: { slug: string }) {
  return (
    <div className={"cover " + slug} aria-hidden="true">
      <svg viewBox="0 0 540 300">
        {slug === "temperature" ? (
          <g
            transform="translate(270 150) rotate(-6)"
            stroke="#241e1a"
            strokeWidth="3"
          >
            <rect
              x="-138"
              y="-90"
              width="294"
              height="202"
              rx="20"
              fill="#241e1a"
            />
            <rect
              x="-147"
              y="-101"
              width="294"
              height="202"
              rx="20"
              fill="#fff5dd"
            />
            {[165, 96, 61, 21].map((width, i) => (
              <g key={width} transform={`translate(-118 ${i * 32 - 76})`}>
                <circle cx="9" cy="9" r="8" fill="#252522" />
                <rect
                  x="34"
                  width={width}
                  height="18"
                  rx="7"
                  fill={["#ff642f", "#98b0ef", "#e4bd53", "#afc89d"][i]}
                />
              </g>
            ))}
            <path d="M-114 67H114" strokeWidth="6" strokeLinecap="round" />
            <circle cx="30" cy="67" r="14" fill="#ff642f" />
          </g>
        ) : (
          <g transform="translate(270 150)">
            {[-12, 9, -4].map((angle, i) => (
              <g key={angle} transform={`rotate(${angle})`}>
                <rect
                  x="-146"
                  y="-98"
                  width="292"
                  height="196"
                  rx="10"
                  stroke="#202421"
                  strokeWidth="3"
                  fill={["#a3b9ff", "#ff6732", "#fefdf9"][i]}
                />
              </g>
            ))}
            <g transform="rotate(-4)">
              <image
                href="/summit.webp"
                x="-129"
                y="-88"
                width="258"
                height="172"
              />
              <path d="M8-96V96" stroke="#232523" strokeWidth="3" />
              <circle cx="8" r="21" fill="#232523" />
              <path
                d="M3-5l-5 5 5 5m10-10 5 5-5 5"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
              />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
}
