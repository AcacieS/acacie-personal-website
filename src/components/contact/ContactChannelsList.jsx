import './ContactChannelsList.css';

export default function ContactChannelsList({ channels, activeId, onSelect }) {
  return (
    <div className="contact-channels">
      <div className="font-tech contact-channels__eyebrow">Channels</div>

      {channels.map((item) => {
        const isActive = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            className={`journey-item journey-item-exp contact-channels__btn ${isActive ? 'active' : ''}`}
          >
            <span className="contact-channels__lead">
              <span className="contact-channels__logo">
                <img src={item.img} alt={`${item.name} logo`} />
              </span>
              <span className="contact-channels__label">{item.name}</span>
            </span>
            <span className="contact-channels__arrow">→</span>
          </button>
        );
      })}
    </div>
  );
}
