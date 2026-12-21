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
        <g clipPath="url(#disc)">
          <circle cx="278" cy="302" r="221" fill="var(--orange)" />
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
        <g fill="currentColor">
          <use
            href="#star"
            transform="translate(79 148) rotate(10) scale(1.16)"
          />
          <use href="#star" transform="translate(106 113) scale(.5)" />
          <use href="#star" transform="translate(478 427) rotate(10)" />
          <use href="#star" transform="translate(501 455) scale(.44)" />
        </g>
        <g
          fill="none"
          stroke="var(--orange)"
          strokeWidth="6"
          strokeLinecap="round"
        >
          <path d="M413 100l19 -35M429 117l42 -25M441 135l29 -5" />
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
          <path
            d="M484 267L547 233 524 301 510 277Z"
            fill="white"
            strokeLinejoin="round"
          />
          <path d="M547 233L510 277 499 292 500 273Z" fill="#191919" />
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
