import { Jungle } from "./Botanical";
export function Portrait() {
  return (
    <div className="portrait">
      <svg
        viewBox="0 0 560 560"
        role="img"
        aria-label="Portrait of Garvit Arora"
      >
        <defs>
          <filter id="grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency=".68"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <clipPath id="disc">
            <circle cx="278" cy="302" r="221" />
          </clipPath>
          <path
            id="outline"
            d="M0 345 L40 283 Q35 257 70 254 L95 249 Q112 242 126 242 L117 201 Q89 192 81 170 C73 134 102 101 145 79 Q163 57 194 55 C229 50 287 102 294 135 Q309 168 275 208 L273 227 263 245 278 264 Q290 263 297 274 Q330 282 351 312 L374 354 400 420 V490 H0Z"
          />
          <clipPath id="silhouette">
            <use href="#outline" />
          </clipPath>
          <clipPath id="frame">
            <path d="M57 0H499V302A221 221 0 0 1 57 302Z" />
          </clipPath>
          <path
            id="star"
            d="M0 -29 Q3 -3 23 0 Q3 3 0 29 Q-3 3 -23 0 Q-3 -3 0 -29"
          />
        </defs>
        <Jungle />
        <g clipPath="url(#disc)">
          <circle cx="278" cy="302" r="221" fill="#fda24c" />
          <rect width="560" height="560" opacity=".32" filter="url(#grain)" />
        </g>
        <g clipPath="url(#frame)">
          <g transform="translate(45 -26) scale(1.21)">
            <use
              href="#outline"
              stroke="white"
              strokeWidth="11"
              strokeLinejoin="round"
            />
            <image
              href="/images/garvit-portrait.jpg"
              width="400"
              height="482"
              preserveAspectRatio="none"
              clipPath="url(#silhouette)"
              style={{ filter: "grayscale(1) contrast(1.09)" }}
            />
          </g>
        </g>
        <Jungle front />
        <g fill="currentColor">
          <use
            href="#star"
            transform="translate(117 103) rotate(10) scale(1.16)"
          />
          <use href="#star" transform="translate(141 73) scale(.5)" />
        </g>
        <g
          fill="none"
          stroke="var(--orange)"
          strokeWidth="6"
          strokeLinecap="round"
        >
          <path d="M391 72l10 -34M406 83l34 -33M420 97l20 -5" />
        </g>
        <g fill="none" stroke="#181815" strokeWidth="2.6" strokeLinecap="round">
          <path
            d="M74 381C-17 435 37 480 150 457S424 374 508 287"
            strokeDasharray="7 8"
            stroke="white"
            transform="translate(0 1)"
          />
          <path
            d="M74 381C-17 435 37 480 150 457S424 374 508 287"
            strokeDasharray="7 8"
          />
          <g transform="translate(512 278) rotate(29)" strokeWidth="2.3">
            <g className="wings">
              {[-1, 1].map((s) => (
                <g key={s} transform={`scale(${s} 1)`}>
                  <path
                    fill="#ff7036"
                    d="M0 4Q-2 -23 24 -35Q39 -44 36 -19Q33 -3 20 -1C45 7 13 41 1 13Z"
                  />
                  <path
                    d="M2 5L24 -25M1 7L23 -5M3 8L16 16M4 6L15 -25"
                    strokeWidth="1.5"
                  />
                  <path
                    fill="#20221c"
                    d="M15 -29Q41 -50 35 -14L30 -7Q33 -29 15 -29"
                  />
                  <circle cx="30" cy="-29" r="2.7" stroke="none" fill="white" />
                  <circle cx="32" cy="-20" r="1.6" stroke="none" fill="white" />
                  <path d="M0 0Q-1 -15 6 -20" />
                </g>
              ))}
            </g>
            <ellipse cy="5" rx="2" ry="12" fill="#26211c" />
          </g>
        </g>
      </svg>
      <div className="note">
        That’s me!
        <svg
          viewBox="0 0 105 68"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        >
          <path d="M95 61Q39 71 15 9M10 34L14 6 39 17" />
        </svg>
      </div>
    </div>
  );
}
