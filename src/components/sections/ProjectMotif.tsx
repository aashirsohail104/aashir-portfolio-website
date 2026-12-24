type MotifProps = { index: number };

const stroke = "#ffffff2e";
const soft = "#ffffff1a";
const accent = "#ff2a3b";

/** Original geometric art per project — no third-party imagery. */
export function ProjectMotif({ index }: MotifProps) {
  return (
    <svg
      className="motif"
      viewBox="0 0 420 250"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      {index === 0 && (
        <g>
          {[
            [80, 60, 250, 70],
            [80, 60, 150, 170],
            [250, 70, 300, 160],
            [250, 70, 150, 170],
            [150, 170, 300, 160],
            [150, 170, 210, 55],
            [300, 160, 350, 90],
          ].map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={stroke} />
          ))}
          {[
            [80, 60, 5],
            [250, 70, 7],
            [150, 170, 9],
            [300, 160, 5],
            [210, 55, 4],
            [350, 90, 4],
          ].map(([cx, cy, r], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={r}
              fill={i === 2 ? accent : "#e8e8ee"}
              opacity={i === 2 ? 1 : 0.85}
            />
          ))}
          <circle cx="150" cy="170" r="52" fill="none" stroke="#ff2a3b44" />
        </g>
      )}

      {index === 1 && (
        <g>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const h = [26, 44, 30, 62, 84, 58, 46, 70][i];
            return (
              <rect
                key={i}
                x={120 + i * 24}
                y={200 - h}
                width="11"
                height={h}
                rx="2"
                fill={i % 3 === 1 ? accent : "#ffffff38"}
              />
            );
          })}
          <polyline
            points="120,168 152,150 184,158 216,128 248,110 280,124 312,96"
            fill="none"
            stroke={accent}
            strokeWidth="1.6"
          />
          {[
            [120, 168],
            [152, 150],
            [184, 158],
            [216, 128],
            [248, 110],
            [280, 124],
            [312, 96],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="2.6" fill="#fff" />
          ))}
        </g>
      )}

      {index === 2 && (
        <g>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) =>
            [0, 1, 2].map((j) => (
              <path
                key={`${i}-${j}`}
                d={`M${70 + i * 6},${70 + j * 8} C ${150 + i * 8},${20 + j * 12} ${250 - i * 6},${210 - j * 10} ${360 - i * 4},${110 + j * 6}`}
                fill="none"
                stroke={i === 4 ? accent : soft}
                strokeWidth={i === 4 ? 0.9 : 0.6}
                opacity={i === 4 ? 0.9 : 0.8}
              />
            )),
          )}
          <path
            d="M90,150 C150,120 210,180 330,90"
            fill="none"
            stroke="#ff5b6888"
            strokeWidth="1.2"
          />
        </g>
      )}

      {index === 3 && (
        <g transform="translate(210 128)">
          <g transform="rotate(-14) skewX(-8)">
            <rect x="-62" y="-62" width="124" height="124" fill="none" stroke={accent} />
            <rect x="-74" y="-50" width="124" height="124" fill="none" stroke={soft} />
            <rect x="-50" y="-74" width="124" height="124" fill="none" stroke={soft} />
            <path d="M-62,-62 L-74,-50 M62,-62 L50,-50 M62,62 L50,74 M-62,62 L-74,74" stroke={stroke} />
            <rect x="-46" y="-46" width="92" height="92" fill="none" stroke={stroke} />
          </g>
        </g>
      )}

      {index === 4 && (
        <g>
          {Array.from({ length: 46 }).map((_, i) => {
            const x = 70 + i * 6;
            const y = Math.round((130 + Math.sin(i * 0.42) * 48 + Math.cos(i * 0.17) * 16) * 100) / 100;
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={i % 7 === 0 ? 3 : 1.6}
                fill={i % 5 === 0 ? accent : "#ffffff55"}
              />
            );
          })}
          <path
            d="M70,140 C130,90 190,180 260,120 C300,88 330,100 354,84"
            fill="none"
            stroke="#ffffff40"
            strokeWidth="1.2"
          />
          <path
            d="M70,140 C130,90 190,180 260,120 C300,88 330,100 354,84"
            fill="none"
            stroke={accent}
            strokeWidth="0.6"
            strokeDasharray="3 5"
          />
        </g>
      )}

      {index === 5 && (
        <g>
          <rect
            x="118"
            y="56"
            width="58"
            height="38"
            rx="11"
            fill="#8f95a3"
            opacity="0.9"
          />
          <rect x="126" y="68" width="26" height="4" rx="2" fill="#2b2b33" />
          <rect x="126" y="78" width="16" height="4" rx="2" fill="#2b2b33" />
          <rect x="186" y="84" width="74" height="46" rx="12" fill={accent} />
          <rect x="196" y="98" width="34" height="5" rx="2.5" fill="#ffffffd9" />
          <path d="M186,130 L186,142 L174,130 Z" fill={accent} />
          {[
            [212, 178, 12, 20],
            [232, 168, 12, 30],
            [252, 156, 12, 42],
            [272, 142, 12, 56],
          ].map(([x, y, w, h], i) => (
            <rect key={i} x={x} y={y} width={w} height={h} rx="3" fill={accent} opacity={0.55 + i * 0.15} />
          ))}
        </g>
      )}
    </svg>
  );
}
