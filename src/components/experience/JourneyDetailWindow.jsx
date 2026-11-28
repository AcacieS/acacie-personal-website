import WindowCorners from '../ornaments/WindowCorners';
import FormattedText from '../ornaments/FormattedText';
import './JourneyDetailWindow.css';

export default function JourneyDetailWindow({ entry, kind, animate, onViewWorks }) {
  const isEdu = kind === 'Education';
  const entryTitle = isEdu ? entry.schoolName : entry.companyName;
  const entryMeta = isEdu ? entry.location : entry.stack;
  const bullets = entry.features || [];

  return (
    <section
      className={`${animate ? 'pane-swap' : ''} ${isEdu ? 'an-window-edu journey-detail--edu' : 'an-window'} cold-press-paper journey-detail`}
    >
      <WindowCorners sage={isEdu} />

      <div>
        <div className="row-between journey-detail__top">
          <span className={isEdu ? 'badge-sage' : 'badge-sienna'}>{kind}</span>
          <span className="font-tech journey-detail__date">{entry.date}</span>
        </div>

        <div className="journey-detail__brand">
          {entry.img && (
            <div className="project-mat journey-detail__logo">
              <img src={entry.img} alt={`${entryTitle} logo`} />
            </div>
          )}
          <div className="journey-detail__titles">
            <h2 className="font-editorial journey-detail__heading">{entryTitle}</h2>
            <div className="journey-detail__role">{entry.title}</div>
          </div>
        </div>

        {entryMeta && <div className="font-tech journey-detail__meta">{entryMeta}</div>}

        {bullets.length > 0 ? (
          <ul className="bullet-list">
            {bullets.map((line, idx) => (
              <li key={idx}>
                <FormattedText text={line} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="journey-detail__empty">Details coming soon.</p>
        )}
      </div>

      <div className="row-between journey-detail__footer">
        <span className="font-tech journey-detail__hint">
          Select Experience or Education on the left.
        </span>
        <button
          type="button"
          onClick={onViewWorks}
          className="btn-an-primary btn-an-primary--compact"
        >
          <span>View Related Projects →</span>
        </button>
      </div>
    </section>
  );
}
