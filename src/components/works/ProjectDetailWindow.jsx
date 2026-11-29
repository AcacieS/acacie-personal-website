import WindowCorners from '../ornaments/WindowCorners';
import FormattedText from '../ornaments/FormattedText';
import ProjectMediaFrame from '../ornaments/ProjectMediaFrame';
import TeamSizeBadge from '../ornaments/TeamSizeBadge';
import './ProjectDetailWindow.css';

function getLinkLabel(url) {
  const lower = String(url || '').toLowerCase();
  if (lower.includes('github')) return 'GitHub';
  if (lower.includes('itch')) return 'Itch.io';
  if (lower.includes('devpost')) return 'Devpost';
  if (lower.includes('linkedin')) return 'LinkedIn';
  return 'Project Link';
}

export default function ProjectDetailWindow({ project, category, onBack }) {
  const bullets =
    project['complete-features'] && project['complete-features'].length > 0
      ? project['complete-features']
      : project.features || [];

  return (
    <div className="an-window cold-press-paper project-detail">
      <WindowCorners />
      <div className="row-between project-detail__bar">
        <button
          type="button"
          onClick={onBack}
          className="btn-an-outline btn-an-outline--compact"
        >
          ← Back to {category}
        </button>
        <div className="project-detail__bar-meta">
          <span className="font-tech project-detail__stack">
            {project.language}
            {project.date ? ` · ${project.date}` : ''}
          </span>
          <TeamSizeBadge teamSize={project.teamSize} verbose />
        </div>
      </div>

      <div className="project-detail__grid">
        <div className="project-detail__media-col">
          <ProjectMediaFrame img={project.img} title={project.title} tall />
          <div className="row-between project-detail__media-meta">
            <span className="badge-sienna">{project.highlight || project.language}</span>
            <span className="font-tech project-detail__date">{project.date}</span>
          </div>
        </div>

        <div>
          {project.subtitle && (
            <div className="font-tech project-detail__subtitle">{project.subtitle}</div>
          )}
          <h3 className="font-editorial project-detail__title">{project.title}</h3>

          <ul className="bullet-list">
            {bullets.map((line, idx) => (
              <li key={idx}>
                <FormattedText text={line} />
              </li>
            ))}
          </ul>

          {project.links && project.links.length > 0 && (
            <div className="row-wrap">
              {project.links.map((url, idx) => (
                <a
                  key={idx}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-an-primary btn-an-primary--compact"
                >
                  <span>Open {getLinkLabel(url)} ↗</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
