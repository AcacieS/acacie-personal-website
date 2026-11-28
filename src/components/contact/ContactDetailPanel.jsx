import './ContactDetailPanel.css';

export default function ContactDetailPanel({ channel, copied, animate, onCopy }) {
  const isExternal =
    channel.link &&
    !channel.link.startsWith('mailto:') &&
    !channel.link.startsWith('tel:');

  return (
    <div className={`${animate ? 'pane-swap' : ''} contact-detail`}>
      <div>
        <div className="contact-detail__header">
          <div className="project-mat contact-detail__logo">
            <img src={channel.img} alt={`${channel.name} logo`} />
          </div>
          <div className="contact-detail__info">
            <div className="font-tech contact-detail__eyebrow">{channel.name}</div>
            <div className="font-editorial contact-detail__handle">
              {channel.reference || channel.link}
            </div>
          </div>
        </div>

        {channel.note && <p className="contact-detail__note">{channel.note}</p>}
      </div>

      <div className="row-wrap contact-detail__actions">
        {channel.link && (
          <a
            href={channel.link}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            className="btn-an-primary btn-an-primary--compact"
          >
            <span>Open {channel.name} ↗</span>
          </a>
        )}
        <button
          type="button"
          onClick={() => onCopy(channel.reference || channel.link)}
          className="btn-an-outline btn-an-outline--compact"
        >
          {copied ? '✓ Copied!' : channel.copyLabel || 'Copy'}
        </button>
      </div>
    </div>
  );
}
