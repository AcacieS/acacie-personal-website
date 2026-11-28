import WindowCorners from '../ornaments/WindowCorners';
import './JourneyListWindow.css';

export default function JourneyListWindow({
  heading,
  countLabel,
  items,
  variant = 'experience',
  activeId,
  getTitle,
  onSelect,
}) {
  const isEdu = variant === 'education';
  const windowClass = isEdu
    ? 'an-window-edu cold-press-paper journey-list journey-list--edu'
    : 'an-window cold-press-paper journey-list';
  const rowVariantClass = isEdu ? 'journey-item-edu' : 'journey-item-exp';

  return (
    <section className={windowClass}>
      <WindowCorners sage={isEdu} />
      <div className="row-between journey-list__header">
        <span className="font-editorial journey-list__heading">{heading}</span>
        <span className="font-tech journey-list__count">{countLabel}</span>
      </div>

      <div className="journey-list__items">
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              className={`journey-item ${rowVariantClass} ${isActive ? 'active' : ''}`}
            >
              <div>
                <div className="journey-list__org">{getTitle(item)}</div>
                <div className="journey-list__role">{item.title}</div>
              </div>
              <span className="font-tech journey-list__date">
                <span>{item.date}</span>
                <span className="journey-list__arrow">→</span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
