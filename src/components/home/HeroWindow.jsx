import WindowCorners from '../ornaments/WindowCorners';
import FormattedText from '../ornaments/FormattedText';
import './HeroWindow.css';

export default function HeroWindow({
  identity,
  description,
  showQuote = false,
  totalProjects,
  onNavigate,
}) {
  return (
    <section className="an-window cold-press-paper hero-window">
      <WindowCorners />

      <h1 className="font-editorial hero-window__name">{identity.name}</h1>
      <div className="hero-window__role">{identity.role}</div>

      <p className="hero-window__description">
        <FormattedText text={description} />
      </p>

      {showQuote && (
        <p className="editorial-quote hero-window__quote">“{identity.quote}”</p>
      )}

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
