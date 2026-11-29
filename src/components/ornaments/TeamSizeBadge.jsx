import './TeamSizeBadge.css';

export default function TeamSizeBadge({ teamSize, verbose = false }) {
  const count = teamSize == null || teamSize === '' ? 1 : Number(teamSize);
  if (!Number.isFinite(count) || count < 1) return null;

  const isSolo = count === 1;
  const tooltip = isSolo ? 'Solo project' : `Team of ${count}`;
  const label = verbose
    ? isSolo
      ? '1 · Solo'
      : `${count} · Team`
    : String(count);

  return (
    <span className="font-tech team-badge" title={tooltip} aria-label={tooltip}>
      <span>{label}</span>
      <svg className="team-badge__icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="5" r="2.7" stroke="currentColor" strokeWidth="1.4" />
        <path
          d="M3 13.5 C3.4 10.6 5.4 9.2 8 9.2 C10.6 9.2 12.6 10.6 13 13.5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
