// Painted from the stem at (0,0) towards the tip at (0,-160).
function Palm({ pose, color }: { pose: string; color: string }) {
  return (
    <g transform={pose} fill={color}>
      <g className="breeze">
        {Array.from({ length: 10 }, (_, i) => {
          const y = -7 - i * 14,
            w = 23 + 22 * Math.sin((i + 1) * 0.39);
          return [-1, 1].map((side) => (
            <path
              key={i + ":" + side}
              transform={`translate(0 ${y}) scale(${side} 1) rotate(${i * -3})`}
              d={`M0 0 Q${w * 0.44} -20 ${w} -14 C${w * 0.55} -13 ${w * 0.38} 6 0 2`}
            />
          ));
        })}
        <path d="M0 -123Q-12 -149 0 -178Q10 -148 0 -123" />
        <path d="M0 3V-143" stroke={color} strokeWidth="3" />
        <path d="M0 0V-138" stroke="#f4df89" opacity=".52" strokeWidth="1.4" />
      </g>
    </g>
  );
}
function SplitLeaf({ pose, color }: { pose: string; color: string }) {
  return (
    <g transform={pose} fill={color}>
      <g className="breeze">
        <path
          fillRule="evenodd"
          d="M0 -21 C-40 17 -88 -15 -65 -57 Q-52 -47 -22 -49 Q-66 -56 -66 -71 Q-65 -85 -56 -97 Q-42 -80 -18 -76 Q-52 -96 -47 -111 Q-44 -120 -32 -132 Q-27 -113 -10 -100 Q-31 -133 0 -164 Q23 -146 24 -127 Q23 -115 11 -103 Q30 -116 33 -130 Q49 -117 48 -103 Q46 -90 19 -76 Q41 -79 56 -96 Q76 -64 22 -51 Q50 -52 64 -61 C87 -21 43 15 0 -21Z
M-12 -52Q-35 -73 -23 -73Q-15 -71 -12 -52 M14 -35Q21 -48 32 -45Q37 -39 14 -35 M10 -80Q13 -98 21 -96Q27 -91 10 -80 M-14 -33Q-30 -39 -29 -32Q-26 -25 -14 -33"
        />
        <path
          d="M0 -21Q44 10 63 -18Q72 -34 64 -61Q50 -52 22 -51Q76 -64 56 -96Q41 -79 19 -76Q46 -90 48 -103Q49 -117 33 -130Q30 -116 11 -103Q23 -115 24 -127Q23 -146 0 -164Z"
          fill="#092e24"
          opacity=".14"
        />
        <path
          d="M1 13L0 -145M0 -26Q-43 -9 -59 -35M0 -27Q40 -9 58 -32M0 -47L-53 -69M0 -47L54 -72M0 -73L-38 -108M0 -73L37 -105M0 -95L-15 -133M0 -95L13 -132"
          fill="none"
          stroke="#faf3af"
          strokeWidth="2"
          opacity=".5"
        />
      </g>
    </g>
  );
}
function Sprig({ pose }: { pose: string }) {
  return (
    <g transform={pose}>
      <g className="breeze">
        <path
          d="M0 0 Q8 -60 -7 -111"
          fill="none"
          stroke="#31593a"
          strokeWidth="3"
        />
        {Array.from({ length: 6 }, (_, i) => (
          <g
            key={i}
            transform={`translate(${3 - i * i * 0.32} ${-i * 17}) scale(${i % 2 ? -1 : 1} 1) rotate(${-i * 5})`}
          >
            <path
              fill={i % 2 ? "#628742" : "#849f42"}
              d="M0 0Q10 -39 48 -25Q31 5 0 0"
            />
            <path stroke="#2c5238" fill="none" d="M0 0Q11 -14 38 -22" />
          </g>
        ))}
        <path d="M-7 -102Q-32 -117 -14 -147Q6 -130 -7 -102" fill="#769946" />
      </g>
    </g>
  );
}
function Blossom({ pose }: { pose: string }) {
  return (
    <g transform={pose}>
      <g className="breeze">
        {[0, 72, 144, 216, 288].map((angle) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <path d="M0 1C-16 -6 -8 -23 2 -21Q16 -19 0 1" fill="#fff3c9" />
            <path d="M0 1Q-8 -6 -2 -13Q-3 -8 0 1" fill="#ffb737" />
          </g>
        ))}
        <circle r="4" fill="#ff8c20" />
      </g>
    </g>
  );
}
export function Jungle({ front = false }: { front?: boolean }) {
  return front ? (
    <g>
      <Palm
        pose="translate(165 482) rotate(-54) scale(.85 .99)"
        color="#234f3c"
      />
      <SplitLeaf
        pose="translate(152 485) rotate(-20) scale(.63)"
        color="#427e50"
      />
      <Sprig pose="translate(179 492) rotate(-80) scale(.66)" />
      <Palm
        pose="translate(398 482) rotate(47) scale(.73 1.07)"
        color="#759b50"
      />
      <SplitLeaf
        pose="translate(398 476) rotate(46) scale(.55)"
        color="#21563e"
      />
      <Blossom pose="translate(156 462) rotate(14) scale(.75)" />
      <Blossom pose="translate(132 475) scale(.47)" />
      <Blossom pose="translate(418 463) rotate(-18) scale(.58)" />
    </g>
  ) : (
    <g>
      <Palm
        pose="translate(145 332) rotate(-32) scale(1.1 1.52)"
        color="#648849"
      />
      <SplitLeaf
        pose="translate(137 349) rotate(-51) scale(.91)"
        color="#225640"
      />
      <Sprig pose="translate(93 360) rotate(-29) scale(.84)" />
      <Palm
        pose="translate(398 297) rotate(26) scale(1.1 1.45)"
        color="#245840"
      />
      <SplitLeaf
        pose="translate(424 285) rotate(51) scale(.88)"
        color="#53854b"
      />
      <Sprig pose="translate(470 336) rotate(36) scale(.78)" />
    </g>
  );
}

export function Canopy({ footer = false }: { footer?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 250"
      className={footer ? "forest" : "canopy"}
    >
      <Palm
        pose="translate(-15 -24) rotate(118) scale(1.04 1.47)"
        color="#8ba151"
      />
      <SplitLeaf
        pose="translate(-15 5) rotate(129) scale(.83)"
        color="#356a48"
      />
      <Palm
        pose="translate(-6 -5) rotate(162) scale(.94 1.39)"
        color="#194c38"
      />
      <Sprig pose="translate(12 4) rotate(137) scale(.78)" />
    </svg>
  );
}
