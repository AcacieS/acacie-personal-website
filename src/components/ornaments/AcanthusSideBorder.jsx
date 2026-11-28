import './AcanthusSideBorder.css';

function RosetteTile() {
  return (
    <svg className="acanthus-rail__rosette" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="24" height="24" rx="5" stroke="#963b2a" strokeWidth="1.2" />
      <circle cx="14" cy="14" r="5" stroke="#586857" strokeWidth="1.2" />
      <circle cx="14" cy="14" r="2" fill="#b59a5b" />
      <path d="M14 5V9 M14 19V23 M5 14H9 M19 14H23" stroke="#963b2a" strokeWidth="1.1" />
    </svg>
  );
}

export default function AcanthusSideBorder({ side = 'left' }) {
  const isRight = side === 'right';
  return (
    <div
      className={`acanthus-rail ${isRight ? 'acanthus-rail--right' : 'acanthus-rail--left'}`}
      aria-hidden="true"
    >
      <svg
        className={`acanthus-rail__svg ${isRight ? 'acanthus-rail__svg--mirrored' : ''}`}
        preserveAspectRatio="none"
      >
        <rect width="100%" height="100%" fill="url(#sienna-acanthus-border)" />
      </svg>
      <div className="acanthus-rail__cap acanthus-rail__cap--top cold-press-paper">
        <RosetteTile />
      </div>
      <div className="acanthus-rail__cap acanthus-rail__cap--bottom cold-press-paper">
        <RosetteTile />
      </div>
    </div>
  );
}
