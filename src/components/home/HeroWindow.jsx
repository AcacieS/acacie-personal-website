import WindowCorners from '../ornaments/WindowCorners';
import FormattedText from '../ornaments/FormattedText';
import './HeroWindow.css';

export default function HeroWindow({ identity, description, totalProjects, onNavigate }) {
  return (
    <section className="an-window cold-press-paper hero-window">
      <WindowCorners />
      <div className="inner-sienna-wash row-between hero-window__meta">
        <span className="font-tech hero-window__school">{identity.schoolBadge}</span>
        <span className="font-tech hero-window__location">{identity.location}</span>
      </div>

      <h1 className="font-editorial hero-window__name">{identity.name}</h1>
      <div className="hero-window__role">{identity.role}</div>

      <p className="hero-window__description">
        <FormattedText text={description} />
      </p>

      <p className="editorial-quote hero-window__quote">“{identity.quote}”</p>

      <div className="row-wrap">
        <button type="button" onClick={() => onNavigate('works')} className="btn-an-primary">
          <span>View Selected Works ({totalProjects}) →</span>
        </button>
        <button type="button" onClick={() => onNavigate('experience')} className="btn-an-outline">
          Experience &amp; Education
        </button>
        <button type="button" onClick={() => onNavigate('contact')} className="btn-an-outline">
          Contact
        </button>
      </div>
    </section>
  );
}
