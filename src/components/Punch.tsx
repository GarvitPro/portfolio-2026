function Face() {
  return (
    <g
      stroke="#2c1912"
      strokeWidth="2.4"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {[-1, 1].map((side) => (
        <g key={side} transform={"scale(" + side + " 1)"}>
          <circle cx="34" cy="3" r="12" fill="#603626" />
          <circle cx="34" cy="3" r="6.8" fill="#e7a16b" strokeWidth="1.4" />
        </g>
      ))}
      <path
        fill="#4b2b21"
        d="M-33 3Q-39 -21 -14 -30L-20 -36Q-8 -37 -2 -32Q-6 -41 7 -40L4 -35Q18 -39 23 -31L16 -29Q38 -22 33 5C36 39 -36 40 -33 3Z"
      />
      <path
        fill="#86472a"
        stroke="none"
        d="M-30 -8Q-22 -28 -5 -26Q14 -32 26 -16Q15 -22 2 -13Q-17 -21 -30 -8"
      />
      <path
        fill="#ffda9b"
        d="M0 -12C15 -28 32 -15 27 2C38 25 9 32 0 30C-12 32 -37 24 -27 2C-32 -15 -15 -28 0 -12Z"
        strokeWidth="1.6"
      />
      <g className="eyes" stroke="none" fill="#241913">
        {[-13, 13].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy="1" rx="5.3" ry="7.2" />
            <circle cx={x - 1.4} cy="-1.8" r="2" fill="white" />
            <circle cx={x + 2} cy="4" r=".95" fill="#d89351" />
          </g>
        ))}
      </g>
      <g fill="#f7966d" stroke="none">
        <ellipse cx="-20" cy="11" rx="5.5" ry="3" />
        <ellipse cx="20" cy="11" rx="5.5" ry="3" />
      </g>
      <path
        fill="#fff0c5"
        stroke="none"
        d="M-15 17C-14 2 14 2 15 17C16 29 -16 29 -15 17"
      />
      <path fill="#352018" d="M-3 9Q0 7 3 9Q0 13 -3 9Z" strokeWidth="1.3" />
      <path
        fill="#562921"
        d="M-9 14Q0 19 9 14Q7 23 0 23Q-7 23 -9 14Z"
        strokeWidth="1.6"
      />
      <path fill="#fb8875" stroke="none" d="M-5 20Q0 16 5 20Q0 25 -5 20" />
    </g>
  );
}

export function Punch({ avatar = false }: { avatar?: boolean }) {
  if (avatar)
    return (
      <svg viewBox="-49 -43 98 80" className="punch" aria-hidden="true">
        <Face />
      </svg>
    );
  return (
    <svg
      className="punch"
      viewBox="0 0 160 199"
      aria-hidden="true"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g fill="none">
        <path
          d="M170 -20Q139 -33 115 -23T72 -22"
          stroke="#352818"
          strokeWidth="9"
        />
        <path
          d="M170 -22Q139 -35 115 -25T72 -24"
          stroke="#866136"
          strokeWidth="4"
        />
      </g>
      <g className="vine">
        <path
          d="M115 -23 Q101 -4 98 39 Q97 53 110 49"
          fill="none"
          stroke="#243e21"
          strokeWidth="8"
        />
        <path
          d="M115 -23 Q101 -4 98 39 Q97 53 110 49"
          fill="none"
          stroke="#758e37"
          strokeWidth="4"
        />
        <g
          stroke="#233f27"
          strokeWidth="2"
          transform="translate(6 -19) scale(.99)"
        >
          <path fill="#729f48" d="M96 41Q77 9 41 22Q67 54 96 41Z" />
          <path fill="#427946" d="M100 25Q146 23 138 60Q109 53 100 25Z" />
          <path fill="#afbd50" d="M118 25Q86 30 77 4Q103 -2 118 25Z" />
          <path
            fill="none"
            d="M96 41L55 28M100 25L129 50M120 27L90 10"
            strokeWidth="1.5"
          />
        </g>
        <g className="speech" transform="translate(0 -10)">
          <path
            d="M2 8Q-4 8 -4 15V28Q-4 35 4 35H12L22 42 21 35H28Q36 35 36 27V16Q36 8 28 8Z"
            fill="#194d39"
            stroke="#fff8e8"
            strokeWidth="2.5"
          />
          {[6, 16, 26].map((x) => (
            <circle key={x} cx={x} cy="22" r="2.8" fill="#fff8e8" />
          ))}
        </g>
        <g className="swing">
          <g fill="none" stroke="#2c1912">
            {[
              "M82 133C109 150 145 145 143 114C141 92 116 98 121 113Q124 122 133 115",
              "M85 104Q110 82 98 42",
              "M71 109Q36 107 18 83",
              "M80 135Q103 137 99 169",
              "M71 132Q48 131 43 157",
            ].map((d, i) => (
              <g key={i}>
                <path d={d} strokeWidth={i ? 15 : 11} />
                <path d={d} stroke="#69402c" strokeWidth={i ? 10 : 6} />
              </g>
            ))}
          </g>
          <g stroke="#2c1912" strokeWidth="2.6" fill="#633827">
            <ellipse
              cx="74"
              cy="123"
              rx="20"
              ry="24"
              transform="rotate(-17 74 123)"
            />
            <ellipse
              cx="72"
              cy="125"
              rx="13"
              ry="16"
              fill="#efbc7d"
              stroke="none"
            />
            <path d="M38 152Q30 146 27 154Q28 165 43 164Q53 163 47 154Z M94 166Q89 183 107 178Q119 171 104 169Q102 164 94 166Z" />
            <path d="M91 46Q83 37 90 34Q89 26 96 29Q100 23 104 30Q113 29 109 39Q107 46 99 48Z" />
            <path
              fill="none"
              d="M92 34l3 5M97 31l3 5M104 31l2 4"
              stroke="#d18e56"
              strokeWidth="2"
            />
            <path d="M23 87Q11 91 7 81L4 73Q5 68 11 73L10 65Q13 60 17 68Q22 59 23 70L23 75Q31 69 29 79Z" />
            <path
              fill="#ff6e30"
              d="M54 105L100 107 68 121Z M88 109Q105 94 118 103L111 110 117 116Z"
            />
          </g>
          <g transform="translate(64 83) rotate(-11)">
            <Face />
          </g>
        </g>
      </g>
    </svg>
  );
}
