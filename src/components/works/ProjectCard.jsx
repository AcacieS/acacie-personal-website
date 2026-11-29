import ProjectMediaFrame from '../ornaments/ProjectMediaFrame';
import TeamSizeBadge from '../ornaments/TeamSizeBadge';
import './ProjectCard.css';

export default function ProjectCard({ project, onOpen }) {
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
      className="project-card"
    >
      <div>
        <div className="project-card__media">
          <ProjectMediaFrame img={project.img} title={project.title} />
        </div>

        <div className="row-between project-card__meta">
          <span className="badge-sienna">{project.highlight || project.language}</span>
          <span className="font-tech project-card__date">{project.date}</span>
        </div>

        <h3 className="font-editorial project-card__title">{project.title}</h3>

        {project.subtitle && (
          <div className="project-card__subtitle">{project.subtitle}</div>
        )}

        {(project.language || project.teamSize !== 0) && (
          <div className="project-card__language-row">
            {project.language ? (
              <span className="badge-sage project-card__language">{project.language}</span>
            ) : (
              <span />
            )}
            <TeamSizeBadge teamSize={project.teamSize} />
          </div>
        )}
      </div>

      <div className="row-between project-card__footer">
        <span className="project-card__cta">View Details</span>
        <span className="project-card__arrow">→</span>
      </div>
    </div>
  );
}
