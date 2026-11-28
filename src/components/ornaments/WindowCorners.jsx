import './WindowCorners.css';

const POSITIONS = [
  'window-corner--tl',
  'window-corner--tr',
  'window-corner--bl',
  'window-corner--br',
];

export default function WindowCorners({ sage = false }) {
  const variant = sage ? 'window-corner window-corner--sage' : 'window-corner';
  return (
    <>
      {POSITIONS.map((pos) => (
        <svg key={pos} className={`${variant} ${pos}`} viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path
            d="M1.5 16 V1.5 H16 M5 11.5 C5 7 7 5 11.5 5"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <circle cx="5.5" cy="5.5" r="1.2" fill="#b59a5b" />
        </svg>
      ))}
    </>
  );
}
