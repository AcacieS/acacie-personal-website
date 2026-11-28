import './NavButtonCorners.css';

const POSITIONS = [
  'nav-btn-corner--tl',
  'nav-btn-corner--tr',
  'nav-btn-corner--bl',
  'nav-btn-corner--br',
];

export default function NavButtonCorners() {
  return (
    <>
      {POSITIONS.map((pos) => (
        <svg key={pos} className={`nav-btn-corner ${pos}`} viewBox="0 0 10 10" fill="none" aria-hidden="true">
          <path d="M1 7.5 V1 H7.5" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
        </svg>
      ))}
    </>
  );
}
