/**
 * Minimal, cozy capybara SVG illustrations for header and empty states.
 */

export function CapyHeaderIcon() {
  return (
    <svg
      className="header-capy-icon"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Tiny sage leaf on head */}
      <path
        d="M25 8C25 4.5 29.5 3.5 32 6C30 9 26.5 9.5 25 8Z"
        fill="#A3B18A"
        stroke="#594331"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Ears */}
      <ellipse cx="14" cy="14.5" rx="4" ry="4.5" fill="#C9A882" stroke="#594331" strokeWidth="1.8" />
      <ellipse cx="34" cy="14.5" rx="4" ry="4.5" fill="#C9A882" stroke="#594331" strokeWidth="1.8" />
      {/* Head */}
      <rect
        x="9"
        y="12"
        width="30"
        height="26"
        rx="13"
        fill="#D8B994"
        stroke="#594331"
        strokeWidth="1.8"
      />
      {/* Snout */}
      <ellipse cx="24" cy="29.5" rx="9" ry="6.5" fill="#E8D2B5" />
      {/* Calm eyes */}
      <path
        d="M15.5 22.5C16.5 21.3 18.2 21.3 19.2 22.5"
        stroke="#594331"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M28.8 22.5C29.8 21.3 31.5 21.3 32.5 22.5"
        stroke="#594331"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Cheeks */}
      <ellipse cx="14" cy="26.5" rx="2.4" ry="1.4" fill="#E6B2A1" opacity="0.7" />
      <ellipse cx="34" cy="26.5" rx="2.4" ry="1.4" fill="#E6B2A1" opacity="0.7" />
      {/* Nose & mouth */}
      <ellipse cx="24" cy="27.2" rx="2.4" ry="1.6" fill="#594331" />
      <path
        d="M21.8 31.2C22.7 32.2 25.3 32.2 26.2 31.2"
        stroke="#594331"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CapyCozyEmpty() {
  return (
    <svg
      className="empty-capy-svg"
      viewBox="0 0 140 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Soft shadow */}
      <ellipse cx="70" cy="86" rx="46" ry="7" fill="#EDE2D1" />
      {/* Body loaf */}
      <rect
        x="26"
        y="38"
        width="84"
        height="46"
        rx="23"
        fill="#D8B994"
        stroke="#594331"
        strokeWidth="2.2"
      />
      {/* Ears */}
      <ellipse cx="80" cy="29" rx="5" ry="6" fill="#C9A882" stroke="#594331" strokeWidth="2" />
      <ellipse cx="102" cy="30" rx="5" ry="6" fill="#C9A882" stroke="#594331" strokeWidth="2" />
      {/* Head */}
      <rect
        x="72"
        y="26"
        width="42"
        height="34"
        rx="17"
        fill="#DEC09C"
        stroke="#594331"
        strokeWidth="2.2"
      />
      {/* Sage leaf on head */}
      <path
        d="M91 25C91 19 98 17 102 21C99 26 94 27 91 25Z"
        fill="#A3B18A"
        stroke="#594331"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Snout */}
      <ellipse cx="104" cy="48" rx="10" ry="7.5" fill="#EBD7BC" />
      {/* Closed peaceful eyes */}
      <path d="M84 40C85.5 38.5 88 38.5 89.5 40" stroke="#594331" strokeWidth="2" strokeLinecap="round" />
      <path d="M101 40C102.5 38.5 105 38.5 106.5 40" stroke="#594331" strokeWidth="2" strokeLinecap="round" />
      {/* Nose */}
      <ellipse cx="106.5" cy="45.5" rx="2.8" ry="1.9" fill="#594331" />
      {/* Little paws */}
      <ellipse cx="44" cy="82" rx="7" ry="4" fill="#C9A882" stroke="#594331" strokeWidth="2" />
      <ellipse cx="86" cy="82" rx="7" ry="4" fill="#C9A882" stroke="#594331" strokeWidth="2" />
    </svg>
  );
}

export function CapyAllCaughtUp() {
  return (
    <svg
      className="empty-capy-svg"
      viewBox="0 0 140 104"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Cozy sage-tinted bath / pond */}
      <ellipse cx="70" cy="82" rx="52" ry="12" fill="#DCE4D2" stroke="#A3B18A" strokeWidth="1.8" />
      {/* Capybara head & shoulders soaking */}
      <path
        d="M36 78C36 58 50 48 70 48C90 48 104 58 104 78"
        fill="#D8B994"
        stroke="#594331"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Ears */}
      <ellipse cx="50" cy="34" rx="5" ry="6" fill="#C9A882" stroke="#594331" strokeWidth="2" />
      <ellipse cx="90" cy="34" rx="5" ry="6" fill="#C9A882" stroke="#594331" strokeWidth="2" />
      {/* Head */}
      <rect
        x="45"
        y="30"
        width="50"
        height="40"
        rx="20"
        fill="#DEC09C"
        stroke="#594331"
        strokeWidth="2.2"
      />
      {/* Tiny yuzu / leaf on head */}
      <circle cx="70" cy="24" r="6.5" fill="#E9B872" stroke="#594331" strokeWidth="1.8" />
      <path
        d="M70 17.5C71.5 14 76 14 77 16.5C75 18.5 72 19 70 17.5Z"
        fill="#A3B18A"
        stroke="#594331"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Snout */}
      <ellipse cx="70" cy="56" rx="13" ry="9" fill="#EBD7BC" />
      {/* Happy relaxed eyes */}
      <path d="M55 46C56.8 44 59.7 44 61.5 46" stroke="#594331" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M78.5 46C80.3 44 83.2 44 85 46" stroke="#594331" strokeWidth="2.1" strokeLinecap="round" />
      {/* Rosy cheeks */}
      <ellipse cx="52" cy="52" rx="3.4" ry="2" fill="#E6B2A1" opacity="0.75" />
      <ellipse cx="88" cy="52" rx="3.4" ry="2" fill="#E6B2A1" opacity="0.75" />
      {/* Nose & smile */}
      <ellipse cx="70" cy="52.5" rx="3.2" ry="2.1" fill="#594331" />
      <path d="M66.5 58.5C68 60.2 72 60.2 73.5 58.5" stroke="#594331" strokeWidth="1.8" strokeLinecap="round" />
      {/* Gentle water ripple */}
      <path d="M40 78C48 80.5 56 80.5 64 78" stroke="#A3B18A" strokeWidth="2" strokeLinecap="round" />
      <path d="M76 78C84 80.5 92 80.5 100 78" stroke="#A3B18A" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
