import './ExperiencePreviewCard.css';

export default function ExperiencePreviewCard({ experiences, onOpen }) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen();
        }
      }}
      className="an-window-sage exp-preview"
    >
      <div className="row-between font-tech exp-preview__header">
        <span>EXPERIENCE</span>
        <span className="exp-preview__open">Open →</span>
      </div>

      <div className="exp-preview__list">
        {experiences.map((exp) => (
          <div key={exp.id} className="row-between exp-preview__item">
            <div>
              <div className="exp-preview__company">{exp.companyName}</div>
              <div className="exp-preview__role">
                {exp.title}
                {exp.stack ? ` · ${exp.stack}` : ''}
              </div>
            </div>
            <span className="font-tech exp-preview__date">{exp.shortDate || exp.date}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
