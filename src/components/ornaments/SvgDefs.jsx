export default function SvgDefs() {
  return (
    <svg width="0" height="0" className="svg-defs-hidden" aria-hidden="true">
      <defs>
        <filter id="arches-grain" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="5"
            stitchTiles="stitch"
            result="noise"
          />
          <feColorMatrix type="saturate" values="0" in="noise" result="gray" />
          <feComponentTransfer in="gray">
            <feFuncR type="linear" slope="0.46" intercept="0.62" />
            <feFuncG type="linear" slope="0.46" intercept="0.61" />
            <feFuncB type="linear" slope="0.46" intercept="0.58" />
          </feComponentTransfer>
        </filter>

        <pattern
          id="sienna-acanthus-border"
          x="0"
          y="0"
          width="46"
          height="68"
          patternUnits="userSpaceOnUse"
        >
          <rect x="0" y="0" width="46" height="68" fill="#faf6ee" />
          <circle cx="23" cy="34" r="20" fill="#f3ece0" stroke="#c3b49b" strokeWidth="1.35" />
          <path
            d="M23 18 C32 18 37 25 36 34 C35 43 28 49 20 48 C13 47 10 40 12 34 C14 28 20 26 25 29 C29 31 29 37 25 39 C22 40 19 38 19 35"
            fill="none"
            stroke="#b5a489"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M23 18 C17 19 13 24 12 29 M34 26 C37 29 38 34 36 39 M14 43 C18 47 24 49 30 46"
            fill="none"
            stroke="#c7b9a2"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <circle cx="23" cy="34" r="2.2" fill="#b59a5b" opacity="0.7" />
          <line x1="1" y1="0" x2="1" y2="68" stroke="#cbbca4" strokeWidth="1.2" />
          <line x1="45" y1="0" x2="45" y2="68" stroke="#cbbca4" strokeWidth="1.2" />
        </pattern>
      </defs>
    </svg>
  );
}
