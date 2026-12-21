// The same frond bends around each crown. Keep the trees decorative and
// render only one copy of the detailed silhouette in the document.
export function Treeline() {
  return (
    <div className="treeline" aria-hidden="true">
      <svg width="0" height="0" className="tree-defs">
        <defs>
          <g id="palm-frond">
            <path d="M0 0 Q79 -94 170 18 Q78 -85 0 6Z" />
            {Array.from({ length: 26 }, (_, i) => {
              const t = (i + 1) / 27;
              const x = 158 * t + 12 * t * t;
              const y = -180 * t + 198 * t * t;
              const length =
                (12 + 37 * Math.sin(Math.PI * t)) * (1 - (i % 4) * 0.043);
              const bend = 5 + t * 22;
              return (
                <path
                  key={i}
                  transform={`translate(${x} ${y})`}
                  d={`M-3 2 Q${bend * 0.8} ${length * 0.35} ${bend * 0.65} ${length} Q${bend + 1} ${length * 0.32} 3 -1 L${6 + t * 2} -2Z`}
                />
              );
            })}
            <path d="M143 -10Q170 8 179 45L166 23 167 36 156 8Z" />
          </g>
          <g id="palm-tree">
            <path d="M-15 6Q-5 -233 97 -451L105 -447Q10 -209 24 6Z" />
            <g transform="translate(100 -446)">
              <use
                href="#palm-frond"
                transform="scale(-1.07 1.22) rotate(-13)"
              />
              <use href="#palm-frond" transform="scale(-.85 1.18) rotate(31)" />
              <use
                href="#palm-frond"
                transform="scale(-.79 1.04) rotate(-57)"
              />
              <use href="#palm-frond" transform="rotate(-61) scale(.75 .94)" />
              <use
                href="#palm-frond"
                transform="rotate(-25) scale(1.08 1.28)"
              />
              <use href="#palm-frond" transform="rotate(5) scale(1.08 1.22)" />
              <use href="#palm-frond" transform="rotate(36) scale(.92 1.13)" />
              <use href="#palm-frond" transform="rotate(71) scale(.67 .89)" />
              <use href="#palm-frond" transform="rotate(115) scale(.63 .81)" />
              <ellipse rx="15" ry="13" />
            </g>
          </g>
          <g id="grove">
            <use
              href="#palm-tree"
              transform="translate(117 685) scale(-.54 .6)"
            />
            <use
              href="#palm-tree"
              transform="translate(124 677) scale(.4 .45)"
            />
            <use
              href="#palm-tree"
              transform="translate(215 679) scale(.39 .36)"
            />
            <use
              href="#palm-tree"
              transform="translate(296 689) scale(-.32 .4)"
            />
            <use
              href="#palm-tree"
              transform="translate(307 671) scale(.31 .26)"
            />
            <use
              href="#palm-tree"
              transform="translate(393 689) scale(-.27 .25)"
            />
            <use
              href="#palm-tree"
              transform="translate(418 690) scale(.19 .21)"
            />
          </g>
        </defs>
      </svg>
      {["west", "east"].map((side) => (
        <svg
          key={side}
          className={side}
          viewBox="0 0 500 670"
          preserveAspectRatio="none"
        >
          <g className="distant-palms">
            <use href="#grove" fill="#6d8061" opacity=".53" />
          </g>
          <g className="tall-palm">
            <use
              href="#palm-tree"
              transform={
                side === "west"
                  ? "translate(-55 686) scale(.91 .88)"
                  : "translate(-33 686) scale(1.05 1.1)"
              }
              fill="#355842"
            />
          </g>
          <g className="young-palm">
            <use
              href="#palm-tree"
              transform="translate(12 690) scale(.73 .56)"
              fill="#496448"
            />
          </g>
          <path
            d="M0 481Q30 478 50 530Q70 519 86 557Q110 548 141 571Q162 552 197 601Q239 581 272 621Q329 612 364 639Q410 634 500 670H0Z"
            fill="#3e5936"
          />
        </svg>
      ))}
    </div>
  );
}
